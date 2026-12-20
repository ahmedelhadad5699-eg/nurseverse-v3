// Jest mock: render vector icons as plain Text so expo-font is never touched.
const React = require('react');
const { Text } = require('react-native');

function makeIcon(family) {
  const Icon = ({ name, size: _size, color: _color, ...rest }) =>
    React.createElement(Text, { ...rest, accessibilityLabel: family + ' icon ' + name }, '');
  Icon.displayName = family;
  return Icon;
}

module.exports = new Proxy(
  {},
  { get: (target, prop) => (typeof prop === 'string' ? makeIcon(prop) : undefined) },
);
