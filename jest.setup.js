// The app persists its profile and the Supabase session in AsyncStorage, which
// has no native module under jest. The official in-memory mock keeps those
// code paths testable.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// react-native-svg ships native Fabric components that cannot load under
// jest (codegenNativeComponent). Render its primitives as plain host
// elements so screens using SVG rings/gradients stay testable.
jest.mock('react-native-svg', () => {
  const React = require('react');
  const host = (name) =>
    function SvgMock(props) {
      return React.createElement(name, props, props && props.children);
    };
  const Svg = host('Svg');
  return {
    __esModule: true,
    default: Svg,
    Svg,
    Circle: host('Circle'),
    Defs: host('Defs'),
    G: host('G'),
    LinearGradient: host('LinearGradient'),
    Path: host('Path'),
    Rect: host('Rect'),
    Stop: host('Stop'),
    Text: host('SvgText'),
  };
});
