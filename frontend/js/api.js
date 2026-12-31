// All communication with the backend lives here.
'use strict';

// Filled from the backend before the app starts.
let Dl, Us, Zu, Os, Ju; // accounts, transactions, evidence, devices, sessions

async function getJSON(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`${url} failed with status ${res.status}`);
  return res.json();
}

function requestAnalysis(corroborations) {
  return getJSON('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ corroborations }),
  });
}
