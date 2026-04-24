import React, { useState, useEffect } from 'react';
import ResultCard from './ResultCard.jsx';
import { getType, getWeakness, getQuip, formatBalance, getReviveHooks, SA_CHECK_WEBSITE } from '../data/content.js';
import { generateCard } from '../utils/generateCard.js';
import { playClick } from '../utils/sound.js';
import { logEvent } from '../utils/analytics.js';

export default function ResultScreen({ state, t, onPlayAgain }) {
  const { balance, wrongScenarios, playerName, lang } = state;
  const [shareStatus, setShareStatus]   = useState(null);
  const [cardDataUrl, setCardDataUrl]   = useState(null);
  const [hoveredRevive, setHoveredRevive] = useState(null);

  const type      = getType(wrongScenarios, balance);
  const weakness  = getWeakness(wrongScenarios, balance);
  const typeData  = t.types[type];
  const weakData  = t.weaknesses[weakness];
  const quip      = getQuip(t, balance);
  const balStr    = formatBalance(balance);
  const reviveHooks = getReviveHooks(wrongScenarios, lang);

  const shareMsg = lang === 'en'
    ? `I got "${typeData.label}" on Scam IQ Test 2.0. My final balance: ${balStr}. Can you beat me? scamadviser.com`
    : `我在 Scam IQ Test 2.0 測出「${typeData.label}」，最終損益 ${balStr}。你能比我強嗎？scamadviser.com`;

  // Scroll to top and fire game_complete on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    logEvent('game_complete', {
      type,
      balance,
      wrong_count: wrongScenarios.length,
      job: state.playerJob,
    });
  }, []);

  // Auto-generate card on mount (deferred one frame so the page renders first)
  useEffect(() => {
    requestAnimationFrame(() => {
      try {
        const url = generateCard({ playerName, balance, wrongScenarios, lang });
        setCardDataUrl(url);
      } catch (e) {
        console.error('Card generation failed:', e);
      }
    });
  }, []);

  // ── Share ─────────────────────────────────────────────────────────────────

  async function handleShare() {
    playClick();
    logEvent('share_clicked');

    if (cardDataUrl && navigator.share) {
      try {
        const res  = await fetch(cardDataUrl);
        const blob = await res.blob();
        const file = new File([blob], 'scam-iq-result.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ title: 'Scam IQ Test 2.0', text: shareMsg, files: [file] });
          setShareStatus('shared');
          return;
        }
      } catch (_) {}
    }
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Scam IQ Test 2.0', text: shareMsg });
        setShareStatus('shared');
        return;
      } catch (_) {}
    }
    await copyText(shareMsg);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setShareStatus('copied');
      setTimeout(() => setShareStatus(null), 2500);
    } catch (_) {
      setShareStatus('error');
      setTimeout(() => setShareStatus(null), 2500);
    }
  }

  const shareLabel = shareStatus === 'copied'
    ? (lang === 'en' ? '✓ Copied to clipboard' : '✓ 已複製')
    : shareStatus === 'shared'
    ? (lang === 'en' ? '✓ Shared!' : '✓ 已分享！')
    : shareStatus === 'error'
    ? t.copyFailed
    : t.shareText;

  return (
    <div className="anim-in">
      {/* Personality card */}
      <ResultCard
        playerName={playerName}
        typeData={typeData}
        balance={balance}
        quip={quip}
        lang={lang}
      />

      {/* Weakness */}
      <div style={weaknessBox}>
        <div style={weaknessTitle}>{weakData.title}</div>
        <div style={weaknessBody}>{weakData.body}</div>
      </div>

      {/* ── Share + ScamAdviser (canvas PNG still generated in background for Web Share) ── */}
      <button
        style={{ ...pillBtn, ...(shareStatus ? pillBtnActive : {}) }}
        onClick={handleShare}
      >
        {shareLabel}
      </button>

      <a
        href={SA_CHECK_WEBSITE}
        target="_blank"
        rel="noopener noreferrer"
        referrerPolicy="no-referrer"
        style={scamAdviserLink}
        onClick={() => logEvent('sa_link_clicked', { source: 'result-page' })}
      >
        {t.scamAdviser}
      </a>

      {/* ── Revival debrief ── */}
      {reviveHooks.length > 0 && (
        <>
          <hr style={divider} />
          <div style={reviveSection}>
            <div style={reviveHeader}>
              {lang === 'en' ? 'See how they did it' : '看看他們怎麼騙你的'}
            </div>
            {reviveHooks.map(({ id, hook, url }) => (
              <a
                key={id}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                style={hoveredRevive === id ? reviveCardHover : reviveCardBase}
                onMouseEnter={() => setHoveredRevive(id)}
                onMouseLeave={() => setHoveredRevive(null)}
                onClick={() => logEvent('sa_link_clicked', { source: `revive-${id}` })}
              >
                <p style={reviveHookText}>{hook}</p>
                <span style={reviveCta}>{t.reviveCta}</span>
              </a>
            ))}
          </div>
        </>
      )}

      <hr style={divider} />

      {/* Play again */}
      <button
        style={playAgainBtn}
        onClick={() => { playClick(); onPlayAgain(); }}
      >
        {t.playAgain}
      </button>
    </div>
  );
}

const weaknessBox = {
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '8px',
  padding: '1rem 1.25rem',
  marginBottom: '1rem',
  background: 'rgba(255,255,255,0.03)',
};

const weaknessTitle = {
  fontSize: '10px',
  color: 'rgba(255,255,255,0.55)',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  marginBottom: '6px',
  fontWeight: 600,
};

const weaknessBody = {
  fontSize: '14px',
  color: 'rgba(255,255,255,0.75)',
  lineHeight: 1.65,
};

const pillBtn = {
  display: 'block',
  width: '100%',
  background: 'rgba(255,255,255,0.07)',
  border: '1px solid rgba(255,255,255,0.2)',
  borderRadius: '99px',
  padding: '12px',
  fontSize: '14px',
  cursor: 'pointer',
  color: '#ffffff',
  marginBottom: '8px',
  textAlign: 'center',
  transition: 'background 0.15s, opacity 0.15s',
  fontWeight: 500,
};

const pillBtnActive = {
  background: 'rgba(255,255,255,0.12)',
  color: 'rgba(255,255,255,0.6)',
};

const scamAdviserLink = {
  display: 'block',
  textAlign: 'center',
  fontSize: '14px',
  color: '#60a5fa',
  padding: '12px',
  border: '1px solid rgba(96,165,250,0.28)',
  borderRadius: '99px',
  textDecoration: 'none',
  marginBottom: '8px',
  fontWeight: 500,
  background: 'rgba(96,165,250,0.06)',
  transition: 'background 0.15s',
};

const divider = {
  border: 'none',
  borderTop: '1px solid rgba(255,255,255,0.08)',
  margin: '1rem 0',
};

const reviveSection = { marginBottom: '1rem' };

const reviveHeader = {
  fontSize: '10px',
  color: 'rgba(251,146,60,0.75)',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  fontWeight: 700,
  marginBottom: '8px',
};

const reviveCardBase = {
  display: 'block',
  background: 'rgba(251,146,60,0.05)',
  border: '1px solid rgba(251,146,60,0.25)',
  borderRadius: '8px',
  padding: '0.85rem 1rem',
  marginBottom: '6px',
  textDecoration: 'none',
  cursor: 'pointer',
};

const reviveCardHover = {
  ...reviveCardBase,
  background: 'rgba(251,146,60,0.1)',
  borderColor: 'rgba(251,146,60,0.45)',
};

const reviveHookText = {
  fontSize: '13px',
  color: 'rgba(255,255,255,0.82)',
  lineHeight: 1.6,
  margin: '0 0 6px 0',
};

const reviveCta = {
  fontSize: '12px',
  color: 'rgba(251,146,60,0.85)',
  fontWeight: 600,
  letterSpacing: '0.02em',
};

const playAgainBtn = {
  background: 'none',
  border: 'none',
  textAlign: 'center',
  fontSize: '13px',
  color: 'rgba(255,255,255,0.55)',
  marginTop: '0.5rem',
  cursor: 'pointer',
  width: '100%',
  padding: '8px',
};
