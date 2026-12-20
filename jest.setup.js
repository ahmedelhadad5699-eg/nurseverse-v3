// Safe-area insets have no native module / CSS env() under jest. The
// library's official mock provides a provider + zero insets, so shells
// render their design padding exactly (identity at zero inset).
jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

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

// lucide-react-native ships ESM (.mjs) that jest-expo does not transform,
// so importing it crashes every suite touching a Lucide screen. Render
// each icon as a host element carrying its props (name via displayName)
// so screens stay testable; real glyphs render on device/web via Metro.
jest.mock('lucide-react-native', () => {
  const React = require('react');
  const cache = {};
  const iconFor = (name) => {
    if (!cache[name]) {
      function LucideMock(props) {
        return React.createElement('LucideIcon', { ...props, iconName: name });
      }
      LucideMock.displayName = name;
      cache[name] = LucideMock;
    }
    return cache[name];
  };
  return new Proxy(
    { __esModule: true },
    {
      get: (target, prop) =>
        typeof prop === 'string' && prop !== '__esModule' ? iconFor(prop) : target[prop],
    },
  );
});

// Animated loops (Nura, ECG pulse) are decorative. Under jest their
// timers outlive suite teardown and crash the runInBand process
// ("_bezier is not a function" after the environment is torn down).
// Make animation drivers inert in tests; rendering/layout stay real.
jest.mock('react-native', () => {
  const actual = jest.requireActual('react-native');
  const makeInert = () =>
    jest.fn(() => ({ start: () => {}, stop: () => {}, reset: () => {} }));
  const drivers = {};
  for (const name of ['timing', 'spring', 'decay', 'delay']) {
    drivers[name] = makeInert();
  }
  const animated = new Proxy(actual.Animated, {
    get: (target, prop) => (prop in drivers ? drivers[prop] : target[prop]),
    set: (target, prop, value) => {
      if (prop in drivers) drivers[prop] = value ?? makeInert();
      else target[prop] = value;
      return true;
    },
    getOwnPropertyDescriptor: (target, prop) =>
      prop in drivers
        ? { value: drivers[prop], writable: true, enumerable: true, configurable: true }
        : Reflect.getOwnPropertyDescriptor(target, prop),
    defineProperty: (target, prop, descriptor) => {
      if (prop in drivers) {
        drivers[prop] = descriptor.value ?? makeInert();
        return true;
      }
      return Reflect.defineProperty(target, prop, descriptor);
    },
  });
  return new Proxy(actual, {
    get: (target, prop) => (prop === 'Animated' ? animated : target[prop]),
  });
});
