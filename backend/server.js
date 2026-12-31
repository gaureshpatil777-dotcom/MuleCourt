// MuleCourt backend. Uses only built-in Node.js modules: run `node server.js`.
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const data = require('./src/data');
const { analyzeAccount, planFreeze, computeMetrics } = require('./src/engine');

const PORT = process.env.PORT || 3000;
const FRONTEND = path.join(__dirname, '..', 'frontend');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };

function analyze(corroborations) {
  const { accounts, transactions, devices, sessions } = data;
  const analyses = accounts.map((a) =>
    analyzeAccount(a, accounts, transactions, corroborations, devices, sessions),
  );
  return { analyses, freezePlan: planFreeze(analyses), metrics: computeMetrics(analyses) };
}

function send(res, status, body, type = 'application/json') {
  res.writeHead(status, { 'Content-Type': `${type}; charset=utf-8` });
  res.end(type === 'application/json' ? JSON.stringify(body) : body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let text = '';
    req.on('data', (chunk) => {
      text += chunk;
      if (text.length > 1e6) req.destroy();
    });
    req.on('end', () => resolve(text));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');

  if (req.method === 'GET' && pathname === '/api/data') return send(res, 200, data);

  if (req.method === 'POST' && pathname === '/api/analyze') {
    try {
      const { corroborations = data.corroborations } = JSON.parse((await readBody(req)) || '{}');
      return send(res, 200, analyze(corroborations));
    } catch (err) {
      return send(res, 400, { error: 'Invalid request' });
    }
  }

  // Everything else: serve the frontend files.
  const file = path.join(FRONTEND, pathname === '/' ? 'index.html' : pathname);
  if (!file.startsWith(FRONTEND + path.sep)) return send(res, 403, { error: 'Forbidden' });
  fs.readFile(file, (err, content) => {
    if (err) return send(res, 404, { error: 'Not found' });
    send(res, 200, content, TYPES[path.extname(file)] || 'application/octet-stream');
  });
});

server.listen(PORT, '127.0.0.1', () => console.log(`MuleCourt running at http://localhost:${PORT}`));
