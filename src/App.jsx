import React, { useEffect, useRef, useState } from 'react';
import { useGame } from './hooks/useGame.js';
import LanguageToggle from './components/LanguageToggle.jsx';
import StartScreen from './components/StartScreen.jsx';
import GameScreen from './components/GameScreen.jsx';
import OutcomeScreen from './components/OutcomeScreen.jsx';
import ResultScreen from './components/ResultScreen.jsx';

export default function App() {
  const game = useGame();
  const { state, t, scenarios, setLang, startGame, pickChoice, pickFollowUp, nextScenario, playAgain } = game;
  const { phase, lang } = state;

  // Screen key for triggering re-animation on phase change
  const [screenKey, setScreenKey] = useState(0);
  const prevPhase = useRef(phase);

  useEffect(() => {
    if (phase !== prevPhase.current) {
      setScreenKey((k) => k + 1);
      prevPhase.current = phase;
    }
  }, [phase]);

  function renderScreen() {
    switch (phase) {
      case 'start':
        return <StartScreen t={t} onStart={startGame} />;
      case 'play':
        return (
          <GameScreen
            state={state}
            t={t}
            scenarios={scenarios}
            playerName={state.playerName}
            onPickChoice={pickChoice}
            onPickFollowUp={pickFollowUp}
          />
        );
      case 'outcome':
        return (
          <OutcomeScreen
            state={state}
            t={t}
            scenarios={scenarios}
            onNext={nextScenario}
          />
        );
      case 'result':
        return (
          <ResultScreen
            state={state}
            t={t}
            onPlayAgain={playAgain}
          />
        );
      default:
        return null;
    }
  }

  return (
    <div style={wrapStyle}>
      {phase === 'start' && <LanguageToggle lang={lang} setLang={setLang} />}
      <div key={screenKey}>
        {renderScreen()}
      </div>
    </div>
  );
}

const wrapStyle = {
  maxWidth: '640px',
  width: '100%',
  margin: '0 auto',
  padding: '2rem 1rem 4rem',
};
