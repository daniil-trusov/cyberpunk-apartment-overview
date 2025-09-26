import { AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Intro } from './components/Intro';
import { MainApp } from './MainApp';

export const App = () => {
  const [started, setStarted] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!started ? (
        <Intro key="intro" onStart={() => setStarted(true)} />
      ) : (
        <MainApp key="main" />
      )}
    </AnimatePresence>
  );
};

export default App;
