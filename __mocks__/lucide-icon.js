// Jest stand-in for `lucide-react-native/icons/<name>` deep imports
// (Phase 22 bundle split). The real subpath ships ESM (.mjs) that
// jest-expo does not transform; render a host element carrying props,
// matching the barrel mock in jest.setup.js.
const React = require('react');

function LucideIconMock(props) {
  return React.createElement('LucideIcon', props);
}

module.exports = { __esModule: true, default: LucideIconMock };
