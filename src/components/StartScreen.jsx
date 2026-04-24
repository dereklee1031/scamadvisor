import React, { useState, useRef, useEffect } from 'react';
import { playClick } from '../utils/sound.js';
import { logEvent } from '../utils/analytics.js';
import Icon from './Icon.jsx';

export default function StartScreen({ t, onStart }) {
  const [name, setName] = useState('');
  const [job, setJob] = useState(null);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const canStart = job !== null && name.trim().length > 0;

  function handleStart() {
    if (!canStart) return;
    playClick();
    logEvent('game_start', { job });
    onStart(name.trim(), job);
  }

  function handleJobSelect(key) {
    playClick();
    setJob(key);
  }

  return (
    <div className="anim-in">
      <div style={cardStyle}>
        <div style={topAccent} />
        <div style={{ padding: '1.75rem' }}>
          <div style={brandLabel}>SCAM IQ TEST 2.0 · ScamAdviser</div>
          <h1 style={headingStyle}>{t.tagline}</h1>
          <p style={subStyle}>{t.sub}</p>

          <hr style={dividerStyle} />

          {/* Name */}
          <label style={labelStyle}>{t.nameLabel}</label>
          <input
            ref={inputRef}
            style={{ ...inputStyle, borderColor: focused ? 'rgba(96,165,250,0.6)' : 'rgba(255,255,255,0.15)' }}
            placeholder={t.namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={(e) => e.key === 'Enter' && canStart && handleStart()}
          />

          {/* Job picker */}
          <label style={{ ...labelStyle, marginTop: '0.25rem' }}>{t.jobLabel}</label>
          <div style={jobGrid}>
            {Object.entries(t.jobs).map(([key, info]) => (
              <button
                key={key}
                style={{ ...jobBtn, ...(job === key ? jobBtnActive : {}) }}
                onClick={() => handleJobSelect(key)}
              >
                <span style={jobEmoji}><Icon name={info.icon} size={26} color="#ffffff" strokeWidth={1.5} /></span>
                <span style={jobBtnLabel}>{info.label}</span>
                <span style={jobBtnDesc}>{info.desc}</span>
              </button>
            ))}
          </div>

          {job && (
            <div key={job} style={hookBox}>
              <p style={hookText}>{t.jobs[job].hook}</p>
            </div>
          )}

          <button
            style={{ ...startBtnStyle, opacity: canStart ? 1 : 0.4, cursor: canStart ? 'pointer' : 'default' }}
            onClick={handleStart}
            disabled={!canStart}
          >
            {t.startBtn}
          </button>
        </div>
      </div>
      <p style={{ textAlign: 'center', fontSize: '13px', color: '#ffffff', marginTop: '1rem' }}>
        {t.footerNote}
      </p>
    </div>
  );
}

const cardStyle = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 'var(--radius)',
  marginBottom: '1rem',
  overflow: 'hidden',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
};

const topAccent = {
  height: '3px',
  background: 'linear-gradient(90deg, #1e3a8a 0%, #3b6fd4 50%, #1e3a8a 100%)',
};

const brandLabel = {
  fontSize: '10px',
  fontWeight: 600,
  letterSpacing: '0.1em',
  color: '#ffffff',
  textTransform: 'uppercase',
  marginBottom: '1.25rem',
};

const headingStyle = {
  fontSize: '26px',
  fontWeight: 600,
  marginBottom: '8px',
  lineHeight: 1.25,
  letterSpacing: '-0.02em',
  color: '#fff',
};

const subStyle = {
  color: '#ffffff',
  fontSize: '15px',
  marginBottom: '1.75rem',
};

const dividerStyle = {
  border: 'none',
  borderTop: '1px solid rgba(255,255,255,0.1)',
  margin: '0 0 1.5rem',
};

const labelStyle = {
  fontSize: '11px',
  color: '#ffffff',
  letterSpacing: '0.06em',
  display: 'block',
  marginBottom: '8px',
  textTransform: 'uppercase',
  fontWeight: 600,
};

const inputStyle = {
  width: '100%',
  borderWidth: '1px',
  borderStyle: 'solid',
  borderColor: 'rgba(255,255,255,0.15)',
  borderRadius: 'var(--radius-sm)',
  padding: '11px 14px',
  fontSize: '15px',
  background: 'rgba(255,255,255,0.06)',
  color: '#ffffff',
  marginBottom: '1.25rem',
  outline: 'none',
  transition: 'border-color 0.2s',
};

const jobGrid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '8px',
  marginBottom: '1.5rem',
};

const jobBtn = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '4px',
  padding: '12px 8px',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '10px',
  cursor: 'pointer',
  transition: 'background 0.15s, border-color 0.15s',
  textAlign: 'center',
};

const jobBtnActive = {
  background: 'rgba(77,142,255,0.18)',
  borderColor: 'rgba(77,142,255,0.55)',
};

const jobEmoji = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '28px',
};

const jobBtnLabel = {
  fontSize: '13px',
  fontWeight: 600,
  color: '#ffffff',
  lineHeight: 1.2,
};

const jobBtnDesc = {
  fontSize: '10px',
  color: '#ffffff',
  lineHeight: 1.3,
};

const hookBox = {
  borderLeft: '2px solid rgba(77,142,255,0.5)',
  paddingLeft: '14px',
  marginBottom: '1.5rem',
  animation: 'fadeIn 0.25s ease',
};

const hookText = {
  fontSize: '14px',
  color: 'rgba(255,255,255,0.82)',
  lineHeight: 1.7,
  fontStyle: 'italic',
  margin: 0,
};

const startBtnStyle = {
  background: 'rgba(255,255,255,0.1)',
  border: '1px solid rgba(255,255,255,0.3)',
  borderRadius: '99px',
  padding: '11px 28px',
  fontSize: '15px',
  cursor: 'pointer',
  color: '#ffffff',
  fontWeight: 500,
  transition: 'background 0.15s, opacity 0.2s',
  width: '100%',
};
