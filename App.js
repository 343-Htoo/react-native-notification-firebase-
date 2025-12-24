import React from 'react';
import AppNavigation from './src/navigation/AppNavigation';
import { useNotification } from './src/hooks/useNotification';

const App = () => {

  // Hook to handle notifications
  useNotification();

  return <AppNavigation />;
};

export default App;