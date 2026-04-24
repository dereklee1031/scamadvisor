import React, { useEffect } from 'react';
import ProgressBar from './ProgressBar.jsx';
import { playCorrect, playWrong, playNeutral, triggerHaptic } from '../utils/sound.js';

export default function OutcomeScreen({ state, t, scenarios, onNext }) {
  const { currentScenario, balance, lastOutcome, isLast } = state;
  const s = scenarios[currentScenario];
  const outcome = lastOutcome?.outcome;
  const nextLabel = isLast ? t.seeResults : t.nextBtn;

  useEffect(() => {
    if (!lastOutcome) return;
    if (outcome === 'good') { playCorrect(); triggerHaptic('light'); }
    else if (outcome === 'bad') { playWrong(); triggerHaptic('heavy'); }
    else { playNeutral(); triggerHaptic('light'); }
  }, []);

  const outcomeStyle = outcome === 'good'
    ? { borderLeft: '3px solid var(--color-green)', background: 'var(--color-green-bg)', color: 'var(--color-green-text)' }
    : outcome === 'bad'
    ? { borderLeft: '3px solid var(--color-red)', background: 'var(--color-red-bg)', color: 'var(--color-red-text)' }
    : { borderLeft: '3px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.8)' };

  return (
    <div className="anim-in">
      <ProgressBar current={currentScenario + 1} total={scenarios.length} balance={balance} t={t} />
      <div style={cardStyle}>
        <div style={titleStyle}>{s.title}</div>
        <div style={{ ...outcomeBoxBase, ...outcomeStyle }}>{lastOutcome?.detail}</div>
        {lastOutcome?.consequence && (
          <p style={consequenceStyle}>{lastOutcome.consequence}</p>
        )}
        <button style={nextBtnStyle} onClick={onNext}>{nextLabel}</button>
      </div>
    </div>
  );
}

const cardStyle = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 'var(--radius)',
  padding: '1.5rem',
  marginBottom: '1rem',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
};

const titleStyle = {
  fontSize: '11px',
  color: 'rgba(255,255,255,0.55)',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  marginBottom: '12px',
  fontWeight: 600,
};

const outcomeBoxBase = {
  borderRadius: '8px',
  padding: '13px 16px',
  fontSize: '14px',
  marginBottom: '1.25rem',
  lineHeight: 1.65,
};

const consequenceStyle = {
  fontSize: '14px',
  color: 'rgba(255,255,255,0.72)',
  fontStyle: 'italic',
  lineHeight: 1.6,
  marginBottom: '1.25rem',
  borderLeft: '2px solid rgba(255,255,255,0.15)',
  paddingLeft: '12px',
};

const nextBtnStyle = {
  background: 'rgba(255,255,255,0.08)',
  border: '1px solid rgba(255,255,255,0.22)',
  borderRadius: '99px',
  padding: '10px 24px',
  fontSize: '14px',
  cursor: 'pointer',
  color: '#ffffff',
  fontWeight: 500,
  transition: 'background 0.15s',
};
