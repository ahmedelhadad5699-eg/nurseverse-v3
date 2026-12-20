import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS, RADIUS, SPACING, cyanAlpha, whiteAlpha, FONT_SIZE } from '../../theme';
import { UI } from '../../ui/kit2';
import { Nura } from '../../ui/Nura';
import { fetchWithTimeout } from '../../reliability/fetchWithRetry';

/**
 * Lesson narration player (owner-approved 2026-12-07).
 *
 * Audio files are published next to the site as
 * `audio/<lessonId>-en.mp3` / `audio/<lessonId>-ar.mp3`, with an index at
 * `audio/index.json` mapping lessonId -> { en?, ar?, durationEn?,
 * durationAr? } (en/ar hold the file name or an audio/-relative path).
 * The index is fetched lazily, once per session, the first time a lesson
 * screen mounts this player. Play buttons render ONLY for tracks present
 * in the index — never a dead button; a lesson without audio yet gets an
 * honest "audio coming soon / الصوت قريباً" note instead. Playback uses
 * the web Audio element; where it does not exist (native), the player
 * says narration lives in the web app rather than showing dead controls.
 */

export type NarrationLang = 'en' | 'ar';

export interface NarrationEntry {
  en?: string;
  ar?: string;
  durationEn?: number;
  durationAr?: number;
}

export type NarrationIndex = Record<string, NarrationEntry>;

/** Minimal shape of the web Audio element this player relies on. */
interface AudioLike {
  src: string;
  currentTime: number;
  duration: number;
  paused: boolean;
  preload?: string;
  play: () => Promise<void> | void;
  pause: () => void;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
}

type AudioCtor = new (src?: string) => AudioLike;

function audioCtor(): AudioCtor | undefined {
  const ctor = (globalThis as { Audio?: unknown }).Audio;
  return typeof ctor === 'function' ? (ctor as AudioCtor) : undefined;
}

/**
 * Site base the audio/ folder hangs off. Same derivation as the web
 * content repository: from the bundle's own script URL, so it works on
 * the gh-pages project path (/nurseverse-v3/), a dev server, and deep
 * links served by 404.html.
 */
function siteBase(): string {
  if (typeof document !== 'undefined') {
    const script = document.querySelector('script[src*="_expo/"]');
    const src = (script as { src?: string } | null)?.src;
    if (src && src.includes('_expo/')) return src.split('_expo/')[0];
    if (typeof window !== 'undefined' && window.location?.href) {
      return new URL('./', window.location.href).toString();
    }
  }
  return './';
}

function resolveAsset(path: string): string {
  if (/^https?:\/\//i.test(path) || path.startsWith('/')) return path;
  try {
    return new URL(path, siteBase()).toString();
  } catch {
    return path;
  }
}

function trackUrl(file: string): string {
  return resolveAsset(file.startsWith('audio/') ? file : `audio/${file}`);
}

// The index is fetched once per session and shared by every lesson.
let indexPromise: Promise<NarrationIndex> | null = null;

export function loadNarrationIndex(): Promise<NarrationIndex> {
  if (!indexPromise) {
    indexPromise = (async () => {
      try {
        // Deadline (v92): a stalled index fetch left every lesson's
        // narration state unresolved for the whole session.
        const res = await fetchWithTimeout(resolveAsset('audio/index.json'), undefined, {
          timeoutMs: 10_000,
        });
        // 404 simply means no audio has been published yet.
        if (!res.ok) return {};
        const data = (await res.json()) as unknown;
        return data && typeof data === 'object' ? (data as NarrationIndex) : {};
      } catch {
        return {};
      }
    })();
  }
  return indexPromise;
}

/** Test-only: drop the cached index so each test controls its own fetch. */
export function resetNarrationIndexCache(): void {
  indexPromise = null;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

const LANG_LABEL: Record<NarrationLang, { en: string; ar: string; name: string }> = {
  en: { en: 'Listen in English', ar: 'استمع بالإنجليزية', name: 'English' },
  ar: { en: 'Listen in Arabic', ar: 'استمع بالعربية', name: 'Arabic' },
};

export interface NarrationPlayerProps {
  lessonId: string;
  style?: StyleProp<ViewStyle>;
}

export function NarrationPlayer({ lessonId, style }: NarrationPlayerProps) {
  const [entry, setEntry] = useState<NarrationEntry | null>(null);
  const [indexReady, setIndexReady] = useState(false);
  const [activeLang, setActiveLang] = useState<NarrationLang | null>(null);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playError, setPlayError] = useState(false);
  const [loadingLang, setLoadingLang] = useState<NarrationLang | null>(null);
  const audioRef = useRef<AudioLike | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  // Generation token: bumped whenever playback is stopped, so a slow
  // .b64 download that finishes after unmount / lesson change / a newer
  // tap is discarded instead of starting audio nobody asked for.
  const pendingTokenRef = useRef(0);
  const listenersRef = useRef<{ audio: AudioLike; handlers: Record<string, () => void> } | null>(
    null,
  );

  const stopAudio = useCallback(() => {
    pendingTokenRef.current += 1;
    setLoadingLang(null);
    if (blobUrlRef.current) {
      try {
        URL.revokeObjectURL(blobUrlRef.current);
      } catch {
        /* already gone */
      }
      blobUrlRef.current = null;
    }
    const attached = listenersRef.current;
    if (attached) {
      Object.entries(attached.handlers).forEach(([type, handler]) =>
        attached.audio.removeEventListener?.(type, handler),
      );
      listenersRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
  }, []);

  // Lazy, once-per-session index fetch; re-runs only when the lesson changes.
  useEffect(() => {
    let cancelled = false;
    setIndexReady(false);
    setEntry(null);
    setActiveLang(null);
    setPlaying(false);
    setPosition(0);
    setDuration(0);
    setPlayError(false);
    stopAudio();
    loadNarrationIndex().then((index) => {
      if (cancelled) return;
      setEntry(index[lessonId] ?? null);
      setIndexReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [lessonId, stopAudio]);

  // Never leave narration playing behind a closed lesson.
  useEffect(() => stopAudio, [stopAudio]);

  const toggle = useCallback(
    (lang: NarrationLang) => {
      const file = entry?.[lang];
      const Ctor = audioCtor();
      if (!file || !Ctor) return;
      if (loadingLang === lang) return; // already downloading this track
      setPlayError(false);

      // Same track: pause / resume in place.
      if (activeLang === lang && audioRef.current) {
        if (playing) {
          audioRef.current.pause();
          setPlaying(false);
        } else {
          const result = audioRef.current.play();
          if (result && typeof result.catch === 'function') {
            result.catch(() => {
              setPlaying(false);
              setPlayError(true);
            });
          }
          setPlaying(true);
        }
        return;
      }

      // New track: stop whatever was playing and start this one.
      // Tracks publish as base64 text (.mp3.b64) because the snapshot
      // pipeline is UTF-8 only; decode lazily on first play.
      stopAudio();
      const startWith = (src: string) => {
        const audio = new Ctor(src);
        audio.preload = 'metadata';
        const knownDuration = lang === 'en' ? entry?.durationEn : entry?.durationAr;
        const handlers: Record<string, () => void> = {
          timeupdate: () => setPosition(audio.currentTime || 0),
          loadedmetadata: () => {
            if (Number.isFinite(audio.duration) && audio.duration > 0) setDuration(audio.duration);
          },
          durationchange: () => {
            if (Number.isFinite(audio.duration) && audio.duration > 0) setDuration(audio.duration);
          },
          ended: () => {
            setPlaying(false);
            setPosition(Number.isFinite(audio.duration) ? audio.duration : 0);
          },
          error: () => {
            setPlaying(false);
            setPlayError(true);
          },
        };
        Object.entries(handlers).forEach(([type, handler]) =>
          audio.addEventListener?.(type, handler),
        );
        listenersRef.current = { audio, handlers };
        audioRef.current = audio;
        setActiveLang(lang);
        setPosition(0);
        setDuration(knownDuration && knownDuration > 0 ? knownDuration : 0);
        const result = audio.play();
        if (result && typeof result.catch === 'function') {
          result.catch(() => {
            setPlaying(false);
            setPlayError(true);
          });
        }
        setPlaying(true);
      };
      if (file.endsWith('.b64')) {
        const token = pendingTokenRef.current;
        setLoadingLang(lang);
        setActiveLang(lang);
        fetchWithTimeout(trackUrl(file), undefined, { timeoutMs: 60_000 })
          .then((r) => {
            if (!r.ok) throw new Error(`audio ${r.status}`);
            return r.text();
          })
          .then((b64) => {
            if (token !== pendingTokenRef.current) return; // superseded / unmounted
            const bin = atob(b64.trim());
            const bytes = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
            const url = URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }));
            blobUrlRef.current = url;
            setLoadingLang(null);
            startWith(url);
          })
          .catch(() => {
            if (token !== pendingTokenRef.current) return;
            setLoadingLang(null);
            setPlaying(false);
            setPlayError(true);
          });
      } else {
        startWith(trackUrl(file));
      }
    },
    [activeLang, entry, loadingLang, playing, stopAudio],
  );

  const hasEn = !!entry?.en;
  const hasAr = !!entry?.ar;
  const hasAudio = hasEn || hasAr;
  const canPlay = !!audioCtor();
  const progressPct = duration > 0 ? Math.max(0, Math.min(100, (position / duration) * 100)) : 0;

  const renderTrackButton = (lang: NarrationLang) => {
    const isActive = activeLang === lang;
    const isLoading = loadingLang === lang;
    const isPlaying = isActive && playing;
    const knownDuration = lang === 'en' ? entry?.durationEn : entry?.durationAr;
    const label = LANG_LABEL[lang];
    return (
      <Pressable
        key={lang}
        testID={`narration-play-${lang}`}
        onPress={() => toggle(lang)}
        accessibilityRole="button"
        accessibilityLabel={
          isLoading
            ? `Loading ${label.name} narration`
            : `${isPlaying ? 'Pause' : 'Play'} ${label.name} narration`
        }
        accessibilityState={{ selected: isActive }}
        style={({ pressed }) => ({
          flex: 1,
          minHeight: 52,
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.sm,
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.sm,
          borderRadius: RADIUS.md,
          borderWidth: 1,
          borderColor: isActive ? COLORS.cyan : UI.line,
          backgroundColor: isActive ? cyanAlpha(0.16) : whiteAlpha(0.05),
          opacity: pressed ? 0.85 : 1,
        })}
      >
        <Ionicons
          name={isLoading ? 'hourglass-outline' : isPlaying ? 'pause-circle' : 'play-circle'}
          size={30}
          color={COLORS.cyan}
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        />
        <View style={{ flex: 1 }}>
          <Text style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
            {label.en}
            {knownDuration && knownDuration > 0 ? ` · ${formatTime(knownDuration)}` : ''}
          </Text>
          <Text
            style={{
              color: UI.muted,
              fontSize: FONT_SIZE.sm,
              textAlign: 'right',
              writingDirection: 'rtl',
            }}
          >
            {label.ar}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <View
      testID="narration-player"
      style={[
        {
          marginTop: SPACING.md,
          padding: SPACING.md,
          borderRadius: 18,
          borderWidth: 1,
          borderColor: COLORS.border,
          backgroundColor: COLORS.surface,
        },
        style,
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.md }}>
        <Nura
          testID="narration-nura"
          size={56}
          state={playing ? 'teaching' : 'reading'}
          accessibilityLabel={
            playing ? 'Nura is teaching you' : 'Nura is ready to read this lesson with you'
          }
        />
        <View style={{ flex: 1 }}>
          <Text
            style={{ color: UI.text, fontSize: FONT_SIZE.md, fontWeight: '800' }}
            accessibilityRole="header"
          >
            Listen to this lesson
          </Text>
          <Text
            style={{
              color: UI.muted,
              fontSize: FONT_SIZE.sm,
              textAlign: 'right',
              marginTop: SPACING.xxs,
            }}
          >
            استمع إلى هذا الدرس
          </Text>
        </View>
      </View>

      {!indexReady ? (
        <Text
          style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm }}
          accessibilityLiveRegion="polite"
        >
          Checking for lesson audio…{'\n'}
          <Text style={{ textAlign: 'right', writingDirection: 'rtl' }}>
            جارٍ التحقق من صوت الدرس…
          </Text>
        </Text>
      ) : !hasAudio ? (
        <View style={{ marginTop: SPACING.sm }}>
          <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 20 }}>
            Audio coming soon for this lesson — narration is being recorded.
          </Text>
          <Text
            style={{
              color: UI.muted,
              fontSize: FONT_SIZE.sm,
              lineHeight: 20,
              textAlign: 'right',
              marginTop: SPACING.xxs,
            }}
          >
            الصوت قريباً لهذا الدرس — جارٍ تسجيل الشرح الصوتي.
          </Text>
        </View>
      ) : !canPlay ? (
        <View style={{ marginTop: SPACING.sm }}>
          <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 20 }}>
            Narration for this lesson is available in the NurseVerse web app.
          </Text>
          <Text
            style={{
              color: UI.muted,
              fontSize: FONT_SIZE.sm,
              lineHeight: 20,
              textAlign: 'right',
              marginTop: SPACING.xxs,
            }}
          >
            الشرح الصوتي لهذا الدرس متاح في نسخة الويب من NurseVerse.
          </Text>
        </View>
      ) : (
        <>
          <View style={{ flexDirection: 'row', gap: SPACING.sm, marginTop: SPACING.md }}>
            {hasEn ? renderTrackButton('en') : null}
            {hasAr ? renderTrackButton('ar') : null}
          </View>
          {!hasEn || !hasAr ? (
            <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm }}>
              {!hasAr
                ? 'Arabic audio coming soon. · الصوت بالعربية قريباً.'
                : 'English audio coming soon. · الصوت بالإنجليزية قريباً.'}
            </Text>
          ) : null}
          {activeLang ? (
            <View style={{ marginTop: SPACING.md }}>
              <View
                testID="narration-progress"
                accessible
                accessibilityRole="progressbar"
                accessibilityLabel={`${LANG_LABEL[activeLang].name} narration progress`}
                accessibilityValue={{ min: 0, max: 100, now: Math.round(progressPct) }}
                style={{
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: COLORS.track,
                  overflow: 'hidden',
                }}
              >
                <View
                  style={{ width: `${progressPct}%`, height: '100%', backgroundColor: COLORS.cyan }}
                />
              </View>
              <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm }}>
                {`${formatTime(position)} / ${formatTime(duration)}`}
              </Text>
            </View>
          ) : null}
          {playError ? (
            <View style={{ marginTop: SPACING.sm }} accessibilityLiveRegion="polite">
              <Text style={{ color: COLORS.dangerText, fontSize: FONT_SIZE.sm, lineHeight: 19 }}>
                Couldn’t play the audio. Check your connection and tap play again.
              </Text>
              <Text
                style={{
                  color: COLORS.dangerText,
                  fontSize: FONT_SIZE.sm,
                  lineHeight: 19,
                  textAlign: 'right',
                  marginTop: SPACING.xxs,
                }}
              >
                تعذر تشغيل الصوت. تحقق من الاتصال واضغط تشغيل مجدداً.
              </Text>
            </View>
          ) : null}
        </>
      )}
    </View>
  );
}

export default NarrationPlayer;
