import React, { useState } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { Home } from './pages/Home';

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <Home />
      )}
    </>
  );
};

export default App;
