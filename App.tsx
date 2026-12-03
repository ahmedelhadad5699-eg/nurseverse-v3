import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { ProgressProvider } from './src/state/ProgressContext';
import { StoreProvider } from './src/state/StoreContext';
import { ForumProvider } from './src/state/ForumContext';

export default function App() {
  return (
    <ProgressProvider>
      <StoreProvider>
        <ForumProvider>
          <AppNavigator />
        </ForumProvider>
      </StoreProvider>
    </ProgressProvider>
  );
}
