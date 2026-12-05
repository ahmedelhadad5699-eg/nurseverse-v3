import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadStudentSession, saveStudentSession } from './account';

beforeEach(async () => {
  await AsyncStorage.clear();
});

test('a signed-in learner is remembered, so the rest of the app knows the account', async () => {
  await saveStudentSession({ accessToken: 'tok', userId: 'u-1', email: 'learner@example.com' });
  expect(await loadStudentSession()).toEqual({ accessToken: 'tok', userId: 'u-1', email: 'learner@example.com' });
});

test('signing out forgets it', async () => {
  await saveStudentSession({ accessToken: 'tok', userId: 'u-1', email: 'learner@example.com' });
  await saveStudentSession(null);
  expect(await loadStudentSession()).toBeNull();
});

test('a corrupt or partial record is treated as no account, not as a broken one', async () => {
  await AsyncStorage.setItem('@nurseverse/student-session/v1', '{"accessToken":"tok"}');
  expect(await loadStudentSession()).toBeNull();
  await AsyncStorage.setItem('@nurseverse/student-session/v1', 'not json');
  expect(await loadStudentSession()).toBeNull();
});
