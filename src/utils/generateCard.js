import { CONTENT, getType, getQuip, getInsightScore, formatBalance } from '../data/content.js';

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const W = 960;
const H = 540;
const X = 84; // left text margin

/**
 * Draws a 960×540 result card using Canvas API.
 * Returns a PNG data URL. No external dependencies.
 */
export function generateCard({ playerName, balance, wrongScenarios, lang }) {
  const t = CONTENT[lang];
  const type        = getType(wrongScenarios, balance);
  const typeData    = t.types[type];
  const quip        = getQuip(t, balance);
  const insight     = getInsightScore(wrongScenarios);
  const balStr      = formatBalance(balance);
  const isPositive  = balance >= 0;
  const accentColor = isPositive ? '#1D9E75' : '#D85A30';
  const balColor    = isPositive ? '#1D9E75' : '#D85A30';

  const name = (playerName || 'You').slice(0, 20);
  const insightLabel = lang === 'en'
    ? `Insight: ${insight} / 6`
    : `洞察力：${insight} / 6`;

  const canvas = document.createElement('canvas');
  canvas.width  = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  ctx.textBaseline = 'alphabetic';

  // ── Background ────────────────────────────────────────────────────────────
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(0, 0, W, H);

  // ── Accent bar ────────────────────────────────────────────────────────────
  ctx.fillStyle = accentColor;
  ctx.fillRect(60, 0, 4, H);

  // ── Text ──────────────────────────────────────────────────────────────────

  // "SCAM IQ TEST 2.0"
  ctx.font      = `24px ${FONT}`;
  ctx.fillStyle = '#666666';
  ctx.fillText('SCAM IQ TEST 2.0', X, 100);

  // Player name
  ctx.font      = `500 52px ${FONT}`;
  ctx.fillStyle = '#ffffff';
  ctx.fillText(name, X, 170);

  // Type label
  ctx.font      = `28px ${FONT}`;
  ctx.fillStyle = '#aaaaaa';
  ctx.fillText(typeData.label, X, 230);

  // Balance
  ctx.font      = `500 72px ${FONT}`;
  ctx.fillStyle = balColor;
  ctx.fillText(balStr, X, 330);

  // Insight score
  ctx.font      = `24px ${FONT}`;
  ctx.fillStyle = '#666666';
  ctx.fillText(insightLabel, X, 400);

  // Quip (italic)
  ctx.font      = `italic 22px ${FONT}`;
  ctx.fillStyle = '#888888';
  ctx.fillText(`"${quip}"`, X, 460);

  // Domain
  ctx.font      = `20px ${FONT}`;
  ctx.fillStyle = '#444444';
  ctx.fillText('scamadviser.com', X, 510);

  return canvas.toDataURL('image/png');
}
