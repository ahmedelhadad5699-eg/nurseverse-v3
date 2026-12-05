// Screens load on demand.
//
// The whole curriculum used to arrive in the first download, which meant a
// student on mobile data waited for every lesson and quiz set before seeing the
// home screen. Each screen now has its own bundle: the shell paints first, and a
// screen arrives the first time it is opened.
import React, { Suspense } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { COLORS } from '../theme';

function Loading() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background }}>
      <ActivityIndicator color={COLORS.cyan} />
    </View>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyScreen = React.ComponentType<any>;

export function lazyScreen(loader: () => Promise<{ default: AnyScreen }>): AnyScreen {
  const Loaded = React.lazy(loader);
  function LazyScreen(props: Record<string, unknown>) {
    return (
      <Suspense fallback={<Loading />}>
        <Loaded {...props} />
      </Suspense>
    );
  }
  LazyScreen.displayName = 'LazyScreen';
  return LazyScreen;
}
