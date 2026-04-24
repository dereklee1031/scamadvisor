import React from 'react';
import { formatBalance } from '../data/content.js';

export default function ProgressBar({ current, total, balance, t }) {
  const pct = (current / total) * 100;
  const balStr = formatBalance(balance);

  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          {t.netWorth}
        </span>
        <span style={{
          fontSize: '18px',
          fontWeight: 600,
          letterSpacing: '-0.02em',
          color: balance > 0 ? '#34d399' : balance < 0 ? '#f87171' : '#ffffff',
          transition: 'color 0.3s',
        }}>
          {balStr}
        </span>
      </div>
      {/* Track */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          flex: 1,
          height: '3px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '99px',
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #1d3a8a, #4d8eff)',
            borderRadius: '99px',
            transition: 'width 450ms cubic-bezier(0.4,0,0.2,1)',
          }} />
        </div>
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.58)', whiteSpace: 'nowrap', letterSpacing: '0.04em' }}>
          {current} / {total}
        </span>
      </div>
    </div>
  );
}
