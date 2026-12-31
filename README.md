# MuleCourt — FZ-2 MuleTrace India Prototype

> **“Detectors accuse. MuleCourt also defends — and holds only what the evidence can trace.”**

**Built for Incursion 2027 · Firewall Zero · FZ-2 (MuleTrace India)**

MuleCourt is an evidence-driven investigative prototype designed to identify suspicious money-mule activity while protecting legitimate account holders from unjustified suspicion and excessive account freezes.

Instead of relying on risk scores alone, MuleCourt combines suspicious-activity detection, transaction-level defence, fund-flow accounting, and human-review recommendations into a unified investigation pipeline.

## Key Features & Innovations

### 1. Four-Stage Adversarial Trial Pipeline

**Prosecutor × Money-Level Defence × Money Accountant × Bench**

MuleCourt evaluates suspicious transaction activity through four distinct stages:

- **Prosecutor — Suspicious Activity Detection:** Examines transaction velocity, rapid pass-through patterns, fan-in/fan-out activity, dormancy wake-ups, shared device fingerprints, and NCRP complaint associations. It also provides directional, SHAP-style feature attributions to explain the factors contributing to suspicion.

- **Money-Level Defence — Unexplained Share (`U`):** Evaluates whether flagged money can be supported by legitimate activity. It calculates the Money-Level Unexplained Share:

  \[
  U = 1 - \frac{\text{Supported Flagged Value}}{\text{Total Flagged Value}}
  \]

  The evaluation covers six legitimate activity profiles:
  - Small Merchant
  - Chit-Fund Organiser
  - Rent/PG Collector
  - Salary/Vendor Payout
  - Family/Hostel Pooling
  - Marketplace/Freelancer

  Each profile is assessed across three dimensions: **Behaviour, Relationships, and Independent Corroboration**. Anti-Spoof Camouflage Guards help prevent superficial or manipulated evidence from being treated as genuine corroboration.

- **Money Accountant — Tri-Accounting Certain Range:** Uses three transaction-allocation methods — **FIFO, Pro-Rata, and LIFO** — to calculate a range of possible fund attribution. This helps distinguish victim funds that may have moved onward from funds that may still remain in the account. It also generates a policy-capped proportional lien recommendation, designed around the proportionality principles referenced in the project.

- **Bench — Evidence-Based Verdict:** Combines the findings from all three analytical stages and produces one of four outcomes: **Clear, Watch, Review, or Urgent Review**. Each outcome identifies missing evidence and highlights what requires further investigation.

### 2. Counterfactual "One Question" Optimizer

Identifies the most valuable next verification step for an investigator.

MuleCourt simulates changing each missing corroboration record from **Unverified** to **Verified**, then evaluates its impact on the Money-Level Unexplained Share (`ΔU`) and the overall verdict.

It highlights the single verification check with the greatest potential to influence the investigation, helping analysts prioritize evidence collection instead of performing unnecessary checks.

### 3. Live Appeal & Corroboration Replay

Enables analysts and account holders to submit, verify, or revoke independent corroboration records during an investigation.

Every change triggers an immediate recalculation of:
- Money-Level Unexplained Share (`U`)
- Legitimate profile compatibility
- Bench verdict
- Evidence supporting the updated assessment

A timestamped audit log records the sequence of changes, providing visibility into how the investigation evolves as new evidence becomes available.

### 4. Bounded Evidence-Triggered Recursive Tracer

Investigates upstream and downstream money movement from flagged transactions.

The tracer expands the transaction network only when one of six defined candidate triggers is activated. Its expansion is controlled by configurable depth and branch budgets to keep investigations bounded.

Importantly, MuleCourt explicitly displays **Cross-Bank Data Gaps** when transaction visibility ends at the available dataset boundary. It does not invent destinations or assume that an unseen transaction path exists.

### 5. Collateral-Minimizing Precision Lien Planner

Compares two approaches to account restrictions:

- **Legacy Approach:** Freezing the entire account balance.
- **MuleCourt Approach:** Recommending a proportional lien based on the traceable amount and applicable policy constraints.

The comparison quantifies **Innocent Citizen Funds Protected**, demonstrating how evidence-based fund attribution can help reduce unnecessary restrictions on legitimate money.

### 6. Investigation Replay, Multilingual Summaries & Graph Export

Provides interactive tools to examine and communicate investigation findings:

- **Interactive Transaction Network:** Visualizes fund movement and relationships between accounts.
- **Shared-Device Overlay:** Highlights connections involving shared device fingerprints.
- **Time-Slider Replay:** Reconstructs transaction activity over time.
- **Multilingual Case Summaries:** Generates fact-focused summaries in English, Hindi, and Marathi.
- **Graph Export:** Supports one-click export in GraphML, GEXF, and JSON formats.

## Synthetic Dataset, Assumptions & Limitations

### Synthetic Data Disclaimer

The prototype uses a **100% synthetic dataset**. All accounts, handles, devices, IP/session logs, NCRP complaint IDs, and transactions in `src/data/syntheticDataset.ts` are simulated specifically for the FZ-2 demonstration.

No real personal information or banking records are used.

### Benchmark References

PaySim, IEEE-CIS, and Elliptic are referenced exclusively as methodological benchmarks. They are not actual Indian UPI transaction records and should not be interpreted as such.

### Safeguards & Responsible Use

- Risk scores and verdicts are investigative indicators intended to support human review.
- A suspicious pattern or model-generated verdict is not proof of wrongdoing.
- Legitimate activity must not be treated as criminal solely because it resembles a detected pattern.
- Findings should be evaluated alongside independently verifiable evidence.
- Lien recommendations are decision-support outputs, not automatic legal orders or legal advice.

### Known Limitations

- Legitimate-profile assessments cover only the six archetypes currently modelled.
- Unusual but legitimate account behaviour may require additional corroboration and human judgment.
- Cross-bank tracing is limited by the transactions available in the synthetic dataset.
- The prototype is a demonstration system, not a production banking or law-enforcement deployment.

## Running Locally

**Prerequisites:** Node.js and npm.

Run the following commands from the project directory:

```powershell
npm.cmd install
npm.cmd test
npm.cmd run dev
```

The development server will start after the dependencies are installed and the tests complete.

---

**MuleCourt — Evidence before accusation. Proportionality before restriction.**
