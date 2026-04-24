import React from 'react';

const base = {
  background: 'transparent',
  border: '1px solid rgba(255,255,255,0.2)',
  borderRadius: '99px',
  padding: '5px 16px',
  fontSize: '13px',
  cursor: 'pointer',
  color: 'rgba(255,255,255,0.5)',
  transition: 'background 0.15s, color 0.15s, border-color 0.15s',
};

const active = {
  background: 'rgba(255,255,255,0.12)',
  color: '#ffffff',
  borderColor: 'rgba(255,255,255,0.4)',
};

export default function LanguageToggle({ lang, setLang }) {
  return (
    <div style={{ display: 'flex', gap: '6px', marginBottom: '1.75rem' }}>
      <button style={{ ...base, ...(lang === 'en' ? active : {}) }} onClick={() => setLang('en')}>
        English
      </button>
      <button style={{ ...base, ...(lang === 'zh' ? active : {}) }} onClick={() => setLang('zh')}>
        繁體中文
      </button>
    </div>
  );
}
