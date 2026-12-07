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
    ClipPath: host('ClipPath'),
    Ellipse: host('Ellipse'),
    Defs: host('Defs'),
    G: host('G'),
    LinearGradient: host('LinearGradient'),
    Path: host('Path'),
    Rect: host('Rect'),
    Stop: host('Stop'),
    Text: host('SvgText'),
  };
});

// Phase 8 imports Ionicons directly (@expo/vector-icons/Ionicons) so
// Metro no longer bundles 18 unused icon fonts. Under jest the real
// component loads expo-font native code and crashes; render a host
// element carrying the icon name so screens stay testable.
jest.mock('@expo/vector-icons/Ionicons', () => {
  const React = require('react');
  function IoniconsMock(props) {
    return React.createElement('Ionicons', props);
  }
  IoniconsMock.glyphMap = {};
  return { __esModule: true, default: IoniconsMock };
});
