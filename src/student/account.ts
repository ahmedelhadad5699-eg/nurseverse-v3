/**
 * The learner's server account, remembered on the device.
 *
 * A learner creates an account in the Welcome flow, confirms the email, and then
 * expects the rest of the app to know who they are. Without this the same learner
 * has to type the email and password again in Competency intelligence before
 * anything syncs, which is how a real account ends up looking like it was never
 * created.
 *
 * What is stored: the account id, the email, and the access token the server
 * issued. The token is the same credential the app already holds in memory while
 * signed in; it expires on its own, and signing out clears it here. The password
 * is never stored by this module.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { StudentSession } from './remote';

const KEY = '@nurseverse/student-session/v1';

export async function saveStudentSession(session: StudentSession | null): Promise<void> {
  try {
    if (!session) {
      await AsyncStorage.removeItem(KEY);
      return;
    }
    await AsyncStorage.setItem(KEY, JSON.stringify(session));
  } catch {
    // A device that refuses storage still works; the learner signs in again.
  }
}

export async function loadStudentSession(): Promise<StudentSession | null> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const p = parsed as Partial<StudentSession>;
    if (typeof p.accessToken !== 'string' || typeof p.userId !== 'string' || typeof p.email !== 'string') return null;
    if (!p.accessToken || !p.userId || !p.email) return null;
    return { accessToken: p.accessToken, userId: p.userId, email: p.email };
  } catch {
    return null;
  }
}
