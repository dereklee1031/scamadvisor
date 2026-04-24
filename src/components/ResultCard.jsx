import React, { forwardRef } from 'react';
import { formatBalance } from '../data/content.js';
import Icon from './Icon.jsx';

/**
 * Shareable result card — rendered in-page and exported via html2canvas.
 * Uses solid (opaque) dark colors so the PNG export looks correct.
 */
const ResultCard = forwardRef(function ResultCard({ playerName, typeData, balance, quip, lang }, ref) {
  const balStr = formatBalance(balance);
  const isPositive = balance > 0;
  const isNegative = balance < 0;

  const balColor = isPositive ? '#34d399' : isNegative ? '#f87171' : '#ffffff';

  return (
    <div ref={ref} style={cardWrap}>
      {/* Blue gradient top bar */}
      <div style={accentBar} />

      <div style={{ padding: '1.25rem 1.5rem 0' }}>
        {/* Header */}
        <div style={headerRow}>
          <span style={brandBadge}>SCAM IQ TEST 2.0</span>
          <span style={brandRight}>ScamAdviser</span>
        </div>

        {/* Player name */}
        <div style={nameRow}>
          <span style={nameText}>{playerName}</span>
        </div>
      </div>

      {/* Type block */}
      <div style={typeBlock}>
        <div style={emojiRow}>
          <Icon name={typeData.icon} size={38} color="#6ea8fe" strokeWidth={1.5} />
        </div>
        <div style={typeLabel}>{typeData.label}</div>
        <div style={typeDesc}>{typeData.desc}</div>
      </div>

      {/* Divider */}
      <div style={dividerLine} />

      {/* Balance */}
      <div style={balanceRow}>
        <span style={balanceLabel}>{lang === 'en' ? 'Net balance' : '最終損益'}</span>
        <span style={{ ...balanceValue, color: balColor }}>{balStr}</span>
      </div>

      {/* Quip */}
      <div style={quipText}>{quip}</div>
    </div>
  );
});

export default ResultCard;

const cardWrap = {
  background: '#0a1535',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 'var(--radius)',
  overflow: 'hidden',
  marginBottom: '1rem',
};

const accentBar = {
  height: '3px',
  background: 'linear-gradient(90deg, #1e3a8a 0%, #4d8eff 50%, #1e3a8a 100%)',
};

const headerRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '0.5rem',
};

const brandBadge = {
  fontSize: '10px',
  fontWeight: 700,
  letterSpacing: '0.1em',
  color: 'rgba(255,255,255,0.52)',
  textTransform: 'uppercase',
};

const brandRight = {
  fontSize: '11px',
  color: 'rgba(255,255,255,0.52)',
};

const nameRow = {
  paddingBottom: '1rem',
};

const nameText = {
  fontSize: '13px',
  color: 'rgba(255,255,255,0.68)',
};

const typeBlock = {
  padding: '0.5rem 1.5rem 1.25rem',
  textAlign: 'center',
};

const emojiRow = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '46px',
  marginBottom: '0.5rem',
};

const typeLabel = {
  fontSize: '22px',
  fontWeight: 700,
  color: '#ffffff',
  letterSpacing: '-0.02em',
  marginBottom: '6px',
};

const typeDesc = {
  fontSize: '13px',
  color: 'rgba(255,255,255,0.68)',
  lineHeight: 1.6,
};

const dividerLine = {
  borderTop: '1px solid rgba(255,255,255,0.09)',
  margin: '0 1.5rem',
};

const balanceRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 1.5rem 0',
};

const balanceLabel = {
  fontSize: '12px',
  color: 'rgba(255,255,255,0.62)',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
};

const balanceValue = {
  fontSize: '28px',
  fontWeight: 700,
  letterSpacing: '-0.03em',
};

const quipText = {
  textAlign: 'center',
  fontSize: '13px',
  color: 'rgba(255,255,255,0.58)',
  padding: '0.5rem 1.5rem 1.5rem',
  fontStyle: 'italic',
};
