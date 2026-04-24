// Analytics event logger.
// Swap the logEvent body to wire up Plausible, Mixpanel, or any other provider:
//   Plausible: window.plausible?.(name, { props })
//   Mixpanel:  window.mixpanel?.track(name, props)

export function logEvent(name, props = {}) {
  console.log('[analytics]', name, props);
}

// Key events fired across the app:
//   game_start      { job }
//   game_complete   { type, balance, wrong_count, job }
//   share_clicked   {}
//   sa_link_clicked { source }   — 'result-page' | 'revive-{scenario_id}'
