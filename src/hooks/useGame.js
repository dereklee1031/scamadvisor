import { useState, useCallback } from 'react';
import { CONTENT } from '../data/content.js';

const INITIAL_STATE = {
  phase: 'start',       // 'start' | 'play' | 'outcome' | 'result'
  lang: 'en',
  playerName: '',
  playerJob: null,      // 'student' | 'professional' | 'retiree'
  currentScenario: 0,
  balance: 0,
  wrongScenarios: [],
  awaitingFollowUp: false,
  currentChoiceIndex: -1,
  lastOutcome: null,
  isLast: false,
};

export function useGame() {
  const [state, setState] = useState(INITIAL_STATE);

  const setLang = useCallback((l) => {
    setState((s) => ({ ...s, lang: l }));
  }, []);

  // Derived data
  const t = CONTENT[state.lang];
  const scenarios = state.playerJob ? t.scenarios[state.playerJob] : [];

  const startGame = useCallback((name, job) => {
    setState((prev) => ({
      ...INITIAL_STATE,
      lang: prev.lang,
      playerName: name || 'You',
      playerJob: job,
      phase: 'play',
    }));
  }, []);

  const pickChoice = useCallback((idx) => {
    setState((prev) => {
      const localT = CONTENT[prev.lang];
      const localScenarios = localT.scenarios[prev.playerJob];
      const s = localScenarios[prev.currentScenario];
      const choice = s.choices[idx];
      if (choice.followUp) {
        return {
          ...prev,
          awaitingFollowUp: true,
          currentChoiceIndex: idx,
          lastOutcome: { detail: choice.detail, outcome: 'bad', delta: 0 },
        };
      }
      return applyChoiceToState(prev, choice, s.id, localScenarios.length);
    });
  }, []);

  const pickFollowUp = useCallback((fi) => {
    setState((prev) => {
      const localT = CONTENT[prev.lang];
      const localScenarios = localT.scenarios[prev.playerJob];
      const s = localScenarios[prev.currentScenario];
      const fc = s.choices[prev.currentChoiceIndex].followUpChoices[fi];
      return {
        ...applyChoiceToState(prev, fc, s.id, localScenarios.length),
        awaitingFollowUp: false,
        currentChoiceIndex: -1,
      };
    });
  }, []);

  const nextScenario = useCallback(() => {
    setState((prev) => {
      if (prev.isLast) {
        return { ...prev, phase: 'result' };
      }
      return {
        ...prev,
        currentScenario: prev.currentScenario + 1,
        awaitingFollowUp: false,
        currentChoiceIndex: -1,
        lastOutcome: null,
        phase: 'play',
      };
    });
  }, []);

  const playAgain = useCallback(() => {
    setState((prev) => ({ ...INITIAL_STATE, lang: prev.lang }));
  }, []);

  return { state, t, scenarios, setLang, startGame, pickChoice, pickFollowUp, nextScenario, playAgain };
}

// Pure helper — applies a choice outcome to prev state
function applyChoiceToState(prev, choice, scenarioId, totalScenarios) {
  const newBalance = prev.balance + choice.delta;
  const newWrong = choice.outcome === 'bad' && choice.delta < 0
    ? [...prev.wrongScenarios, scenarioId]
    : prev.wrongScenarios;
  const isLast = prev.currentScenario >= totalScenarios - 1;
  return {
    ...prev,
    balance: newBalance,
    wrongScenarios: newWrong,
    phase: 'outcome',
    lastOutcome: { detail: choice.detail, outcome: choice.outcome, delta: choice.delta, consequence: choice.consequence || null },
    isLast,
  };
}
