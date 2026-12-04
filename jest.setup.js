// The app persists its profile and the Supabase session in AsyncStorage, which
// has no native module under jest. The official in-memory mock keeps those
// code paths testable.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
