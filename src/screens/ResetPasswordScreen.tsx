/**
 * Set a new password from a recovery link — Gate 0.
 *
 * The link in the email carries a one-time token; this screen is the only place
 * it is used, and the token is never stored. After the change the learner signs
 * in with the new password, which also proves the change took effect.
 */
import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { setNewPassword } from '../student/remote';
import { CTA, Glass, Input, Logo, Screen, UI } from '../ui/kit2';
import Button from '../components/Button';
import { COLORS, CONTENT_WIDTH, FONT_SIZE, SPACING } from '../theme';

type ScreenProps = NativeStackScreenProps<RootStackParamList, 'ResetPassword'>;
type Props = { navigation?: ScreenProps['navigation']; route?: ScreenProps['route'] };

export default function ResetPasswordScreen({ navigation, route }: Props) {
  const accessToken = (route?.params as { accessToken?: string } | undefined)?.accessToken ?? '';
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const submit = async () => {
    if (busy) return;
    if (password !== confirm) {
      setError('The two passwords do not match.');
      return;
    }
    setBusy(true);
    setError(null);
    const result = await setNewPassword(accessToken, password);
    setBusy(false);
    if (!result.ok) {
      setError(result.reason);
      return;
    }
    setDone(true);
  };

  return (
    <Screen contentWidth={CONTENT_WIDTH.narrow}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          padding: SPACING.xl,
          gap: SPACING.lg,
        }}
        style={{ flex: 1 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.lg }}>
          <Logo h={54} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: UI.text, fontSize: FONT_SIZE.lg, fontWeight: '700' }}>
              Set a <Text style={{ color: UI.cyan }}>new password</Text>
            </Text>
            <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, marginTop: SPACING.xxs }}>
              This link works once. Choose a password of 8 characters or more.
            </Text>
          </View>
        </View>

        <Glass style={{ gap: SPACING.md }}>
          {done ? (
            <>
              <Text style={{ color: UI.cyan, fontSize: FONT_SIZE.md, fontWeight: '800' }}>
                Password changed
              </Text>
              <Text style={{ color: UI.text, fontSize: FONT_SIZE.sm, lineHeight: 19 }}>
                Sign in with the new password. If you were signed in on another device, that session
                stays until it expires.
              </Text>
              <CTA
                label="Go to Sign In"
                trailing="arrow-forward"
                onPress={() => navigation?.navigate('SignIn')}
              />
            </>
          ) : (
            <>
              {error ? (
                <Text
                  style={{ color: COLORS.dangerText, fontSize: FONT_SIZE.sm, fontWeight: '700' }}
                >
                  {error}
                </Text>
              ) : null}
              <Input
                icon="lock-closed-outline"
                value={password}
                onChangeText={(v) => {
                  setPassword(v);
                  setError(null);
                }}
                placeholder="New password (8+ characters)"
                secure
              />
              <Input
                icon="lock-closed-outline"
                value={confirm}
                onChangeText={(v) => {
                  setConfirm(v);
                  setError(null);
                }}
                placeholder="Confirm new password"
                secure
                onSubmitEditing={() => void submit()}
              />
              <CTA
                label={busy ? 'Saving…' : 'Save new password'}
                trailing="arrow-forward"
                onPress={() => void submit()}
              />
              <Button
                variant="ghost"
                size="sm"
                label="Back to sign in"
                accessibilityLabel="Back to sign in"
                fullWidth
                textStyle={{ color: UI.muted }}
                onPress={() => navigation?.navigate('SignIn')}
              />
            </>
          )}
        </Glass>
      </ScrollView>
    </Screen>
  );
}
