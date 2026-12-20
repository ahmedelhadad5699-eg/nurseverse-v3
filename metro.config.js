// Metro config (Phase 22 bundle split).
//
// `unstable_enablePackageExports` lets Metro resolve package "exports"
// subpaths — required for the per-glyph Lucide deep imports
// (`lucide-react-native/icons/<name>`) that keep ~2,130 unused icons
// (~1.12 MB) out of the web entry bundle.
//
// `ascii_only: false` overrides Metro's Terser default
// (`transformer.minifierConfig.output.ascii_only: true`). The default
// escapes every non-ASCII character as a 6-byte `\uXXXX` sequence, so
// each Arabic character in the bilingual content cost 6 bytes instead
// of its 2-byte UTF-8 encoding. Emitting literal UTF-8 is safe: the
// exported HTML declares `<meta charset="utf-8" />`, so browsers decode
// the bundles as UTF-8 and Arabic renders identically. All other
// minifier defaults (quote_style, wrap_iife, mangle, compress) are
// preserved untouched.
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
config.resolver.unstable_enablePackageExports = true;
config.transformer.minifierConfig = {
  ...config.transformer.minifierConfig,
  output: {
    ...config.transformer.minifierConfig?.output,
    ascii_only: false,
  },
};

module.exports = config;
