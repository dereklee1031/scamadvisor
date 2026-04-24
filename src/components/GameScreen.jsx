import React, { useState, useEffect } from 'react';
import ProgressBar from './ProgressBar.jsx';
import { playClick } from '../utils/sound.js';

export default function GameScreen({ state, t, scenarios, playerName, onPickChoice, onPickFollowUp }) {
  const fillName = (str) => str.replace(/\{name\}/g, playerName || 'You');
  const { currentScenario, balance, awaitingFollowUp, currentChoiceIndex, lastOutcome } = state;
  const s = scenarios[currentScenario];

  const [pending, setPending] = useState(null); // index of selected-but-not-confirmed choice

  // Reset pending selection whenever scenario or followUp phase changes
  useEffect(() => {
    setPending(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentScenario, awaitingFollowUp]);

  function handleSelect(i) {
    playClick();
    setPending(i);
  }

  function handleConfirm() {
    playClick();
    if (awaitingFollowUp) {
      onPickFollowUp(pending);
    } else {
      onPickChoice(pending);
    }
    setPending(null);
  }

  const confirmLabel = t.confirmBtn || 'Confirm';

  // ── Follow-up layer ────────────────────────────────────────────────────────
  if (awaitingFollowUp && currentChoiceIndex >= 0) {
    const choice = s.choices[currentChoiceIndex];
    return (
      <div className="anim-in">
        <ProgressBar current={currentScenario + 1} total={scenarios.length} balance={balance} t={t} />
        <div style={cardStyle}>
          <div style={titleStyle}>{s.title}</div>
          <div style={outcomeRedStyle}>{lastOutcome?.detail || choice.detail}</div>
          <div style={{ marginTop: '1rem' }}>
            {choice.followUpChoices.map((fc, fi) => (
              <button
                key={fi}
                style={pending === fi ? selectedStyle : choiceStyle}
                onClick={() => handleSelect(fi)}
              >
                {fc.text}
              </button>
            ))}
          </div>
          {pending !== null && (
            <button style={confirmBtnStyle} onClick={handleConfirm}>
              {confirmLabel}
            </button>
          )}
        </div>
      </div>
    );
  }

  // ── Main choice layer ──────────────────────────────────────────────────────
  return (
    <div className="anim-in">
      <ProgressBar current={currentScenario + 1} total={scenarios.length} balance={balance} t={t} />
      <div style={cardStyle}>
        <div style={titleStyle}>{s.title}</div>
        <p style={s.scene ? sceneStyle : bodyStyle}>{s.scene || s.setup}</p>
        <div style={bubbleStyle}>{fillName(s.message)}</div>
        <div>
          {s.choices.map((c, i) => (
            <button
              key={i}
              style={pending === i ? selectedStyle : choiceStyle}
              onClick={() => handleSelect(i)}
            >
              {c.text}
            </button>
          ))}
        </div>
        {pending !== null && (
          <button style={confirmBtnStyle} onClick={handleConfirm}>
            {confirmLabel}
          </button>
        )}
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

const sceneStyle = {
  fontSize: '13px',
  color: 'rgba(255,255,255,0.62)',
  fontStyle: 'italic',
  lineHeight: 1.6,
  marginBottom: '14px',
  letterSpacing: '0.01em',
};

const titleStyle = {
  fontSize: '11px',
  color: 'rgba(255,255,255,0.55)',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  marginBottom: '12px',
  fontWeight: 600,
};

const bodyStyle = {
  fontSize: '15px',
  lineHeight: 1.7,
  color: 'rgba(255,255,255,0.85)',
  marginBottom: '1.25rem',
};

const bubbleStyle = {
  background: 'rgba(255,255,255,0.06)',
  borderRadius: '8px',
  padding: '13px 16px',
  fontSize: '14px',
  lineHeight: 1.65,
  color: 'rgba(255,255,255,0.88)',
  marginBottom: '1.5rem',
  borderLeft: '3px solid rgba(255,255,255,0.2)',
  fontStyle: 'italic',
};

const choiceStyle = {
  display: 'block',
  width: '100%',
  textAlign: 'left',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '8px',
  padding: '12px 16px',
  fontSize: '14px',
  color: 'rgba(255,255,255,0.92)',
  cursor: 'pointer',
  marginBottom: '8px',
  lineHeight: 1.5,
  transition: 'background 0.15s, border-color 0.15s',
};

const selectedStyle = {
  ...choiceStyle,
  background: 'rgba(78,130,255,0.15)',
  border: '1px solid rgba(78,130,255,0.55)',
  color: '#ffffff',
};

const confirmBtnStyle = {
  display: 'block',
  width: '100%',
  marginTop: '12px',
  padding: '13px 16px',
  background: 'linear-gradient(135deg, #1e3a8a 0%, #4d8eff 100%)',
  border: 'none',
  borderRadius: '8px',
  color: '#ffffff',
  fontSize: '15px',
  fontWeight: 600,
  letterSpacing: '0.02em',
  cursor: 'pointer',
};

const outcomeRedStyle = {
  borderLeft: '3px solid var(--color-red)',
  background: 'var(--color-red-bg)',
  color: 'var(--color-red-text)',
  borderRadius: '8px',
  padding: '12px 16px',
  fontSize: '14px',
  lineHeight: 1.6,
};
