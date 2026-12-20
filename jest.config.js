module.exports = { preset: 'jest-expo', testMatch: ['**/__tests__/**/*.test.ts?(x)', '**/*.test.ts?(x)'],
  setupFiles: ['<rootDir>/jest.setup.js'],
  // Lucide icons are deep-imported per glyph for the web bundle split;
  // jest cannot transform the package's ESM subpaths, so map them to a
  // host-element mock (the barrel mock lives in jest.setup.js).
  moduleNameMapper: {
    '^lucide-react-native/icons/.*$': '<rootDir>/__mocks__/lucide-icon.js',
  } };
