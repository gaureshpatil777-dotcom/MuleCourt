# MuleCourt

Fair-trial money tracing demo (FZ-2 MuleTrace India). All data is synthetic.

## Run
1. Install Node.js 18 or newer.
2. In this folder: `node backend/server.js`
3. Open http://localhost:3000

No `npm install` is needed. Opening `index.html` directly will not work; the backend must be running.

## Structure
    frontend/
      index.html      page shell
      css/styles.css  styling
      js/api.js       calls to the backend
      js/app.js       screens (React)
      js/main.js      start-up
      js/vendor.js    React and icon libraries
    backend/
      server.js       web server and API
      src/engine.js   Prosecutor, Money Defence, freeze planner, metrics
      src/data.js     synthetic dataset

## API
| Method | Path | Returns |
|---|---|---|
| GET | /api/data | accounts, transactions, evidence, devices, sessions |
| POST | /api/analyze | body `{ "corroborations": [...] }` -> analyses, freezePlan, metrics |

## Note on the code
This was separated from a single built HTML file, so variable and function names inside
`app.js`, `engine.js` and `data.js` are short, machine-shortened names. If you have the original
source project, use that for further development.
