import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadStudentSession, loadValidStudentSession, saveStudentSession } from './account';

beforeEach(async () => {
  await AsyncStorage.clear();
});

test('a signed-in learner is remembered, so the rest of the app knows the account', async () => {
  await saveStudentSession({ accessToken: 'tok', userId: 'u-1', email: 'learner@gmail.com' });
  expect(await loadStudentSession()).toMatchObject({
    accessToken: 'tok',
    userId: 'u-1',
    email: 'learner@gmail.com',
    provider: 'email',
  });
});

test('signing out forgets it', async () => {
  await saveStudentSession({ accessToken: 'tok', userId: 'u-1', email: 'learner@gmail.com' });
  await saveStudentSession(null);
  expect(await loadStudentSession()).toBeNull();
});

test('a corrupt or partial record is treated as no account, not as a broken one', async () => {
  await AsyncStorage.setItem('@nurseverse/student-session/v1', '{"accessToken":"tok"}');
  expect(await loadStudentSession()).toBeNull();
  await AsyncStorage.setItem('@nurseverse/student-session/v1', 'not json');
  expect(await loadStudentSession()).toBeNull();
});

test('forgetting the session also erases the supabase-js token copy', async () => {
  await AsyncStorage.setItem('sb-bddrzagtzuhrhytthfwp-auth-token', '{"access_token":"x"}');
  await saveStudentSession({ accessToken: 'tok', userId: 'u-1', email: 'learner@gmail.com' });
  await saveStudentSession(null);
  await expect(AsyncStorage.getItem('sb-bddrzagtzuhrhytthfwp-auth-token')).resolves.toBeNull();
  await expect(loadStudentSession()).resolves.toBeNull();
});

test('a session whose token already expired is not treated as valid forever', async () => {
  const payload = Buffer.from(JSON.stringify({ exp: 1000000000 })).toString('base64url');
  await saveStudentSession({
    accessToken: `h.${payload}.s`,
    userId: 'u-1',
    email: 'learner@gmail.com',
  });
  await expect(loadValidStudentSession()).resolves.toBeNull();
  await expect(loadStudentSession()).resolves.toBeNull();
});
