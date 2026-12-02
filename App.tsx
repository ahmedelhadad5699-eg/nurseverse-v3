import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { ProgressProvider } from './src/state/ProgressContext';

export default function App() {
  return (
    <ProgressProvider>
      <AppNavigator />
    </ProgressProvider>
  );
}
