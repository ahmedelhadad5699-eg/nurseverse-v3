import React, { createContext, useCallback, useContext, useLayoutEffect, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';

/**
 * Pixel-faithful layout helper. Screens are laid out in the coordinate
 * space of the owner's design image (designW x designH) and scaled to the
 * phone width, so positions, sizes and spacing match the design 1:1.
 * The background is the owner's own artwork with the live UI erased.
 */
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import SideDrawer from './SideDrawer';
import { contentAreaWidth, useDesktopSidebar } from './shellLayout';
import { safeEdgePadding, sanitizeInset } from '../ui/safeArea';
import { SHELL, COLORS, FONT_SIZE, SPACING, RADIUS, TOUCH, focusBorder } from '../theme';
import { canvasGeometry, hitSlopFor } from './designCanvasMath';

interface Ctx {
  k: number;
  u: (n: number) => number;
  /** Effective rendered pt per design px, incl. sidebar-crop zoom. */
  scale: number;
}
const DesignCtx = createContext<Ctx>({ k: 1, u: (n) => n, scale: 1 });
export const useDesign = () => useContext(DesignCtx);

/**
 * The owner's designs draw a permanent sidebar into the artwork. On a phone it
 * eats a third of the width, so the canvas crops it away (edge = its right
 * edge in design px) and a menu button opens a real drawer instead.
 */
export interface ShellRegistration {
  edge: number;
  /** Design px of dead artwork to cut from the top (e.g. a baked phone status bar). */
  cropTop?: number;
  cropBottom?: number;
  navigation?: { navigate: (name: string, params?: object) => void };
  current?: string;
}
const OpenMenuCtx = createContext<() => void>(() => undefined);
/** Opens the drawer (for the art's own menu icons). */
export const useOpenMenu = () => useContext(OpenMenuCtx);
const ShellRegCtx = createContext<(r: ShellRegistration | null) => void>(() => undefined);

/** Screens call this (via AppShell / DesignShell / their own canvas) to turn the drawer on. */
export function useRegisterShell(reg: ShellRegistration | null) {
  const register = useContext(ShellRegCtx);
  const edge = reg?.edge;
  const cropTop = reg?.cropTop;
  const cropBottom = reg?.cropBottom;
  const nav = reg?.navigation;
  const current = reg?.current;
  useLayoutEffect(() => {
    register(edge ? { edge, cropTop, cropBottom, navigation: nav, current } : null);
    return () => register(null);
  }, [register, edge, cropTop, cropBottom, nav, current]);
}

/** Sidebar right edge (design px) for each screen's artwork, measured from the images. */
export const SIDEBAR_EDGE: Record<string, number> = {
  Home: 232,
  Learn: 229,
  Specialties: 213,
  Quizzes: 230,
  Library: 180,
  Store: 215,
  Notifications: 181,
  Profile: 177,
  Settings: 183,
  Challenges: 212,
  Messages: 180,
  DoctorChannels: 215,
  ClinicalCases: 230,
  SimulationLab: 229,
  Community: 181,
  Forum: 216,
  StudyPlan: 233,
  StudyPlanPhone: 183,
  StudyPlanSchedule: 231,
};

interface CanvasProps {
  bg: ImageSourcePropType;
  designW: number;
  designH: number;
  children: React.ReactNode;
  /** Extra background color behind the image (matches its edges). */
  backgroundColor?: string;
  /** Multiplier for UI coordinates measured on a down-scaled view of the design. */
  coordScale?: number;
}

export default function DesignCanvas({
  bg,
  designW,
  designH,
  children,
  backgroundColor,
  coordScale = 1,
}: CanvasProps) {
  const { width } = useWindowDimensions();
  // Artwork bleeds edge to edge; only the absolute shell header and the
  // scroll end move clear of notch / home indicator.
  const insets = useSafeAreaInsets();
  const headerHeight = safeEdgePadding(SHELL.headerHeight, insets.top);
  const [shell, setShell] = useState<ShellRegistration | null>(null);
  const [open, setOpen] = useState(false);
  // Desktop web: persistent sidebar replaces drawer + hamburger; the
  // canvas centres in the content area right of it, not the full window.
  const desktop = useDesktopSidebar();
  const areaWidth = contentAreaWidth(width);
  const [menuFocused, setMenuFocused] = useState(false);
  const openMenu = useCallback(() => setOpen(true), []);
  const register = useCallback((r: ShellRegistration | null) => setShell(r), []);
  // Crop the sidebar and zoom the rest so it fills the phone width.
  // Geometry (incl. degenerate-input guards) lives in designCanvasMath.
  const { W, k, crop, zoom, scale, pageH, cutTop, visibleH } = canvasGeometry({
    viewportWidth: areaWidth,
    designW,
    designH,
    coordScale,
    edge: shell?.edge,
    cropTop: shell?.cropTop,
    cropBottom: shell?.cropBottom,
  });
  const u = (n: number) => n * k * coordScale;
  return (
    <ShellRegCtx.Provider value={register}>
      <OpenMenuCtx.Provider value={openMenu}>
        <DesignCtx.Provider value={{ k: k * coordScale, u, scale }}>
          <View
            style={{
              flex: 1,
              backgroundColor: backgroundColor ?? COLORS.background,
              paddingTop: shell ? headerHeight : 0,
            }}
          >
            <ScrollView
              style={{ flex: 1 }}
              contentContainerStyle={{
                alignItems: 'center',
                paddingBottom: sanitizeInset(insets.bottom),
              }}
              showsVerticalScrollIndicator={false}
            >
              <View style={{ width: W, height: visibleH, overflow: 'hidden' }}>
                <View
                  style={{
                    width: W,
                    height: pageH,
                    transformOrigin: 'left top',
                    transform: [{ scale: zoom }, { translateX: -crop }, { translateY: -cutTop }],
                  }}
                >
                  <Image
                    source={bg}
                    style={{ position: 'absolute', left: 0, top: 0, width: W, height: pageH }}
                    resizeMode="stretch"
                    accessibilityIgnoresInvertColors
                    accessible={false}
                    importantForAccessibility="no-hide-descendants"
                  />
                  {children}
                </View>
              </View>
            </ScrollView>
            {shell ? (
              <>
                <View
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: headerHeight,
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: SHELL.headerBg,
                    borderBottomWidth: 1,
                    borderBottomColor: SHELL.headerBorder,
                    paddingTop: sanitizeInset(insets.top),
                    paddingLeft: safeEdgePadding(
                      SPACING.sm + Math.max(0, (areaWidth - W) / 2),
                      insets.left,
                    ),
                    paddingRight: sanitizeInset(insets.right),
                  }}
                >
                  {desktop ? null : (
                    <TouchableOpacity
                      onPress={() => setOpen(true)}
                      onFocus={() => setMenuFocused(true)}
                      onBlur={() => setMenuFocused(false)}
                      accessibilityRole="button"
                      accessibilityLabel="Open menu"
                      style={{
                        width: TOUCH.min,
                        height: TOUCH.min,
                        borderRadius: RADIUS.card,
                        alignItems: 'center',
                        justifyContent: 'center',
                        ...focusBorder(menuFocused),
                      }}
                    >
                      <Text style={{ color: COLORS.text, fontSize: FONT_SIZE.xl, lineHeight: 26 }}>
                        ☰
                      </Text>
                    </TouchableOpacity>
                  )}
                  <Image
                    source={BRAND_LOGO}
                    style={{ height: 38, width: 38 * BRAND_ASPECT, marginLeft: SPACING.xs }}
                    resizeMode="contain"
                    accessibilityLabel="NurseVerse V3"
                    accessibilityRole="image"
                  />
                </View>
                <SideDrawer
                  open={open}
                  onClose={() => setOpen(false)}
                  navigation={shell.navigation}
                  current={shell.current}
                />
              </>
            ) : null}
          </View>
        </DesignCtx.Provider>
      </OpenMenuCtx.Provider>
    </ShellRegCtx.Provider>
  );
}

interface BoxProps {
  x: number;
  y: number;
  w?: number;
  h?: number;
  style?: ViewStyle | ViewStyle[];
  children?: React.ReactNode;
}

/** Absolutely positioned box in design pixels. */
export function Box({ x, y, w, h, style, children }: BoxProps) {
  const { u } = useDesign();
  return (
    <View
      style={[
        {
          position: 'absolute',
          left: u(x),
          top: u(y),
          width: w === undefined ? undefined : u(w),
          height: h === undefined ? undefined : u(h),
        },
        style as ViewStyle,
      ]}
    >
      {children}
    </View>
  );
}

interface DTextProps {
  x: number;
  y: number;
  w?: number;
  size: number;
  color?: string;
  weight?: '400' | '500' | '600' | '700' | '800';
  align?: 'left' | 'center' | 'right';
  lh?: number;
  ls?: number;
  children: React.ReactNode;
}

/** Text placed at design coordinates; size, line height and spacing are design px. */
export function DText({
  x,
  y,
  w,
  size,
  color = COLORS.white,
  weight = '400',
  align = 'left',
  lh,
  ls,
  children,
}: DTextProps) {
  const { u } = useDesign();
  return (
    <Box x={x} y={y} w={w}>
      <Text
        style={{
          color,
          fontSize: u(size),
          fontWeight: weight,
          textAlign: align,
          lineHeight: lh ? u(lh) : undefined,
          letterSpacing: ls ? u(ls) : undefined,
        }}
      >
        {children}
      </Text>
    </Box>
  );
}

interface DInputProps {
  x: number;
  y: number;
  w: number;
  h: number;
  size: number;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  secure?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  autoCapitalize?: 'none' | 'words' | 'sentences';
  onSubmitEditing?: () => void;
  placeholderColor?: string;
}

/** Transparent text field over the artwork. */
export function DInput({
  x,
  y,
  w,
  h,
  size,
  value,
  onChangeText,
  placeholder,
  secure,
  keyboardType,
  autoCapitalize = 'none',
  onSubmitEditing,
  placeholderColor = COLORS.mutedDark,
}: DInputProps) {
  const { u } = useDesign();
  const [focused, setFocused] = useState(false);
  return (
    <Box x={x} y={y} w={w} h={h}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={placeholderColor}
        secureTextEntry={secure}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        onSubmitEditing={onSubmitEditing}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityLabel={placeholder}
        style={
          {
            flex: 1,
            color: COLORS.text,
            fontSize: u(size),
            paddingVertical: 0,
            paddingHorizontal: 0,
            // outline is suppressed, so focus must show another way:
            // reserved 2dp underline, identity cyan when focused.
            borderBottomWidth: 2,
            borderBottomColor: focused ? COLORS.cyan : 'transparent',
            outlineStyle: 'none',
          } as never
        }
      />
    </Box>
  );
}

interface HitProps {
  x: number;
  y: number;
  w: number;
  h: number;
  onPress: () => void;
  label: string;
  selected?: boolean;
  disabled?: boolean;
}

/** Invisible touch target over artwork. Design-px rects render far
 * smaller than 44pt on phones (see designCanvasMath), so the hit area
 * is expanded with hitSlop to at least TOUCH.min rendered pt per side
 * without moving or resizing anything visible. */
export function Hit({ x, y, w, h, onPress, label, selected, disabled }: HitProps) {
  const { scale } = useDesign();
  const [focused, setFocused] = useState(false);
  return (
    <Box x={x} y={y} w={w} h={h}>
      <TouchableOpacity
        style={{ flex: 1, borderRadius: RADIUS.md, ...focusBorder(focused && !disabled) }}
        hitSlop={hitSlopFor(w, h, scale, TOUCH.min)}
        onPress={onPress}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ selected: !!selected, disabled: !!disabled }}
      />
    </Box>
  );
}

const BRAND_LOGO = require('../../assets/brand/logo.png');
const BRAND_ASPECT = 1625 / 1220;

/** The owner's approved logo, untouched, placed at design coordinates (h in design px). */
export function BrandLogo({
  x,
  y,
  h,
  centerW,
}: {
  x: number;
  y: number;
  h: number;
  centerW?: number;
}) {
  const w = h * BRAND_ASPECT;
  const left = centerW ? x + (centerW - w) / 2 : x;
  return (
    <Box x={left} y={y} w={w} h={h}>
      <Image
        source={BRAND_LOGO}
        style={{ width: '100%', height: '100%' }}
        resizeMode="contain"
        accessibilityLabel="NurseVerse V3"
        accessibilityRole="image"
      />
    </Box>
  );
}

/** Touch target over the artwork's own menu icon: opens the drawer. */
export function MenuHit({
  x,
  y,
  w,
  h,
  label,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}) {
  const open = useOpenMenu();
  return <Hit x={x} y={y} w={w} h={h} onPress={open} label={label} />;
}

/** Initials sized from their circle's diameter (design px), so they always fit inside it. */
export function InitialsText({ d, children }: { d: number; children: React.ReactNode }) {
  const { u } = useDesign();
  return (
    <Text
      numberOfLines={1}
      style={{ color: COLORS.white, fontSize: u(d * 0.34), fontWeight: '700' }}
    >
      {children}
    </Text>
  );
}
