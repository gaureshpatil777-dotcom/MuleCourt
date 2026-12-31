// Loads data from the backend, then draws the app.
'use strict';
(async () => {
  try {
    const data = await getJSON('/api/data');
    ({ accounts: Dl, transactions: Us, corroborations: Zu, devices: Os, sessions: Ju } = data);
    window.INITIAL_RESULTS = await requestAnalysis(Zu);
    ff.createRoot(document.getElementById('root')).render(
      s.jsx(ke.StrictMode, { children: s.jsx(np, {}) }),
    );
  } catch (err) {
    document.getElementById('root').textContent = 'Could not reach the backend: ' + err.message;
  }
})();
