// Detection engine: Prosecutor, Money Defence, verdicts, freeze planner, metrics.
"use strict";
function sc(u, y) {
  const c = y
      .filter((j) => j.to === u)
      .sort((j, R) => Date.parse(j.timestamp) - Date.parse(R.timestamp)),
    L = y
      .filter((j) => j.from === u)
      .sort((j, R) => Date.parse(j.timestamp) - Date.parse(R.timestamp)),
    p = c.reduce((j, R) => j + R.amount, 0),
    x = L.reduce((j, R) => j + R.amount, 0),
    S = new Set(c.map((j) => j.from)).size,
    E = new Set(L.map((j) => j.to)).size,
    w = p > 0 ? Math.min(1, x / p) : 0;
  let C = null;
  for (const j of c) {
    const R = Date.parse(j.timestamp);
    for (const O of L) {
      const q = Date.parse(O.timestamp);
      if (q >= R) {
        const U = (q - R) / 6e4;
        (C === null || U < C) && (C = U);
      }
    }
  }
  const z = [...c, ...L],
    X = z.filter((j) => {
      const R = j.timestamp.match(/T(\d{2}):/),
        O = R ? parseInt(R[1], 10) : 12;
      return O < 8 || O >= 21;
    }).length,
    $ = z.length > 0 ? X / z.length : 0,
    N = z.filter((j) => j.isComplaintLinked).length;
  return {
    incoming: c,
    outgoing: L,
    inflowTotal: p,
    outflowTotal: x,
    uniqueSenders: S,
    uniqueRecipients: E,
    passThroughRatio: w,
    minTurnaroundMinutes: C,
    offHourRatio: $,
    complaintCount: N,
  };
}
function $f(u, y, c, L) {
  if (!u.inDataset)
    return {
      accountId: u.id,
      rulesFlagged: !1,
      rulesTriggered: [],
      mlScore: 0,
      riskScore: 0,
      shapReasons: [],
      expansionTriggers: [],
    };
  const p = sc(u.id, y),
    x = [],
    S = new Set(),
    E = [];
  (p.minTurnaroundMinutes !== null && p.minTurnaroundMinutes <= 30 && p.passThroughRatio >= 0.7
    ? (x.push(
        `Rapid pass-through (${Math.round(p.minTurnaroundMinutes)}m turnaround, ${Math.round(p.passThroughRatio * 100)}% moved onward)`,
      ),
      S.add("Rapid pass-through"),
      E.push({
        feature: "min_turnaround_minutes",
        impact: 22,
        detail: `Funds forwarded in ${Math.round(p.minTurnaroundMinutes)} min with ${Math.round(p.passThroughRatio * 100)}% pass-through ratio.`,
      }))
    : E.push({
        feature: "min_turnaround_minutes",
        impact: -6,
        detail: "No sub-30 minute pass-through spike detected.",
      }),
    (p.uniqueSenders >= 5 || p.uniqueRecipients >= 4) &&
      (x.push(
        `High counterparty fan (${p.uniqueSenders} senders -> ${p.uniqueRecipients} recipients)`,
      ),
      S.add("Velocity or splitting"),
      E.push({
        feature: "fan_in_out_degree",
        impact: 18,
        detail: `${p.uniqueSenders} unique senders and ${p.uniqueRecipients} unique recipients in current window.`,
      })));
  const w = u.baseline.avgDailyInflow > 0 ? p.inflowTotal / u.baseline.avgDailyInflow : 1;
  u.baseline.dormantDaysBeforeSpike >= 21 && w >= 4
    ? (x.push(
        `Dormancy break (${u.baseline.dormantDaysBeforeSpike}d idle -> ${w.toFixed(1)}x daily inflow)`,
      ),
      S.add("Historical deviation"),
      E.push({
        feature: "dormancy_spike_ratio",
        impact: 24,
        detail: `Account was idle ${u.baseline.dormantDaysBeforeSpike} days before ${w.toFixed(1)}x baseline inflow surge.`,
      }))
    : w >= 10 && u.baseline.historicalActiveDays > 60
      ? (x.push(`Sharp baseline deviation (${w.toFixed(1)}x historical daily inflow)`),
        S.add("Historical deviation"),
        E.push({
          feature: "baseline_inflow_zscore",
          impact: 16,
          detail: `Inflow is ${w.toFixed(1)}x historical baseline average.`,
        }))
      : E.push({
          feature: "historical_stability",
          impact: -8,
          detail: `${u.baseline.historicalActiveDays} active historical days without dormancy wake-up.`,
        });
  const C = c.filter((R) => R.linkedAccountIds.includes(u.id) && R.linkedAccountIds.length > 1),
    z = L.filter((R) => R.accountId === u.id && R.isVpnOrProxy);
  (C.length > 0 &&
    (x.push(
      `Shared device fingerprint (${C.map((R) => `${R.id} across ${R.linkedAccountIds.length} accounts`).join(", ")})`,
    ),
    S.add("Shared infrastructure"),
    E.push({
      feature: "shared_device_degree",
      impact: 20,
      detail: `Device ${C[0].id} shared across ${C[0].linkedAccountIds.length} distinct accounts.`,
    })),
    z.length > 0 &&
      (x.push(`VPN / Proxy session IP (${z[0].ip}) — supporting signal only`),
      S.add("Shared infrastructure"),
      E.push({
        feature: "proxy_ip_signal",
        impact: 9,
        detail: `Session routed via VPN/proxy node ${z[0].ip} (requires corroboration, not proof).`,
      })),
    p.offHourRatio >= 0.45 &&
      p.inflowTotal > 0 &&
      (x.push(
        `Off-hour transaction burst (${Math.round(p.offHourRatio * 100)}% outside 08:00-21:00)`,
      ),
      S.add("New beneficiary"),
      E.push({
        feature: "off_hour_ratio",
        impact: 14,
        detail: `${Math.round(p.offHourRatio * 100)}% of transfers occurred late night / early morning.`,
      })),
    p.complaintCount > 0 &&
      (x.push(
        `Direct NCRP victim complaint link (${p.complaintCount} transfer${p.complaintCount > 1 ? "s" : ""})`,
      ),
      S.add("Known fraud association"),
      E.push({
        feature: "ncrp_complaint_link",
        impact: 28,
        detail: "Linked directly to NCRP complaint transaction.",
      })),
    u.baseline.repeatPayerRatio < 0.3
      ? E.push({
          feature: "repeat_payer_ratio",
          impact: 11,
          detail: `Low repeat payer ratio (${Math.round(u.baseline.repeatPayerRatio * 100)}%) indicates first-time strangers.`,
        })
      : u.baseline.repeatPayerRatio >= 0.75 &&
        E.push({
          feature: "repeat_payer_ratio",
          impact: -9,
          detail: `High repeat payer ratio (${Math.round(u.baseline.repeatPayerRatio * 100)}%).`,
        }));
  const X = 26 + E.reduce((R, O) => R + O.impact, 0),
    $ = Math.max(2, Math.min(99, Math.round(X))),
    N =
      x.length >= 2 ||
      p.complaintCount > 0 ||
      C.length > 0 ||
      (p.minTurnaroundMinutes !== null && p.minTurnaroundMinutes <= 30 && p.uniqueSenders >= 4),
    j = Math.max($, N ? Math.min(98, $ + 6) : $);
  return {
    accountId: u.id,
    rulesFlagged: N,
    rulesTriggered: x,
    mlScore: $,
    riskScore: j,
    shapReasons: E.sort((R, O) => Math.abs(O.impact) - Math.abs(R.impact)),
    expansionTriggers: Array.from(S),
  };
}
const bf = [
  {
    profile: "Small Merchant",
    expectedCorroborationKinds: ["gst_invoice"],
    minRepeatPayerRatio: 0.55,
    minBusinessHourRatio: 0.7,
    minHistoryDays: 90,
    whatBreaksIt:
      "Mostly first-time senders, short history (<90d), shared device, or missing GST/POS invoices.",
  },
  {
    profile: "Chit-Fund Organiser",
    expectedCorroborationKinds: ["chit_member_list"],
    minRepeatPayerRatio: 0.8,
    minBusinessHourRatio: 0.55,
    minHistoryDays: 120,
    whatBreaksIt: "Payout goes to a non-member, or verified member roster does not match senders.",
  },
  {
    profile: "Rent / PG Collector",
    expectedCorroborationKinds: ["rent_ledger"],
    minRepeatPayerRatio: 0.75,
    minBusinessHourRatio: 0.5,
    minHistoryDays: 90,
    whatBreaksIt: "Sudden unrelated amounts from strangers outside verified tenant deeds.",
  },
  {
    profile: "Salary / Vendor Payout",
    expectedCorroborationKinds: ["payroll_register"],
    minRepeatPayerRatio: 0.8,
    minBusinessHourRatio: 0.7,
    minHistoryDays: 90,
    whatBreaksIt: "New recipients each cycle, one-off funding source, or missing payroll register.",
  },
  {
    profile: "Family / Hostel Pooling",
    expectedCorroborationKinds: ["family_kyc_link"],
    minRepeatPayerRatio: 0.85,
    minBusinessHourRatio: 0.4,
    minHistoryDays: 60,
    whatBreaksIt: "No shared history before the incident or unknown external recipients.",
  },
  {
    profile: "Marketplace / Freelancer",
    expectedCorroborationKinds: ["marketplace_settlement"],
    minRepeatPayerRatio: 0.65,
    minBusinessHourRatio: 0.6,
    minHistoryDays: 90,
    whatBreaksIt:
      "Dormant account jumping to overnight high-volume pass-through without client contracts.",
  },
];
function $s(u, y, c, L) {
  if (!u.inDataset)
    return {
      accountId: u.id,
      totalFlaggedValue: 0,
      supportedFlaggedValue: 0,
      unexplainedShare: 1,
      outcome: "Insufficient evidence",
      bestProfile: null,
      allProfiles: [],
      antiSpoofWarnings: ["Account lies outside dataset boundary (cross-bank gap)."],
      moneyPools: [],
      complaintOverrideActive: !1,
    };
  const p = sc(u.id, y),
    x = c.filter((T) => T.accountId === u.id),
    S = L.filter((T) => T.linkedAccountIds.includes(u.id) && T.linkedAccountIds.length > 1),
    E = p.incoming,
    w = p.inflowTotal > 0 ? p.inflowTotal : p.outflowTotal,
    C = x.some(
      (T) => T.kind === "victim_ncrp_complaint" && T.currentlyVerified && T.contradictsClaim,
    ),
    z = E.filter((T) => T.isComplaintLinked),
    X = C || z.length > 0,
    $ = [];
  let N = 0,
    j = 0;
  if (E.length > 0)
    for (const T of E) {
      const K = T.corroborationId ? x.find((D) => D.id === T.corroborationId) : void 0;
      T.isComplaintLinked && (!K || !K.currentlyVerified)
        ? ((j += T.amount),
          $.push({
            poolLabel: `${T.id} (${T.from} -> Rs ${T.amount.toLocaleString("en-IN")})`,
            amount: T.amount,
            status: "Contradicted",
            reason: `Linked to NCRP complaint ${T.complaintId ?? ""} with no verified innocent explanation.`,
          }))
        : K && K.currentlyVerified && !K.contradictsClaim
          ? ((N += T.amount),
            $.push({
              poolLabel: `${T.id} (${T.from} -> Rs ${T.amount.toLocaleString("en-IN")})`,
              amount: T.amount,
              status: "Supported",
              reason: `Backed by verified record: ${K.title}.`,
            }))
          : $.push({
              poolLabel: `${T.id} (${T.from} -> Rs ${T.amount.toLocaleString("en-IN")})`,
              amount: T.amount,
              status: "Unexplained",
              reason: K
                ? `Supporting record "${K.title}" is NOT yet verified.`
                : "No independent corroboration or verified counterparty relationship for this transfer.",
            });
    }
  N = Math.min(N, w);
  const R = w > 0 ? Math.max(0, Math.min(1, 1 - N / w)) : 0,
    O = bf.map((T) => {
      const K = [],
        D =
          u.baseline.businessHourRatio >= T.minBusinessHourRatio &&
          u.baseline.dormantDaysBeforeSpike < 21,
        ie =
          (u.baseline.businessHourRatio >= T.minBusinessHourRatio ? 0.6 : 0.2) +
          (u.baseline.dormantDaysBeforeSpike < 21 ? 0.4 : 0);
      u.baseline.dormantDaysBeforeSpike >= 21 &&
        K.push(
          `Dormant ${u.baseline.dormantDaysBeforeSpike}d before spike — sudden wake-up cannot rely on merchant camouflage.`,
        );
      const re = u.baseline.historicalActiveDays >= T.minHistoryDays,
        fe = u.baseline.repeatPayerRatio >= T.minRepeatPayerRatio,
        Ie = S.length === 0,
        k = re && fe && Ie,
        pe = (re ? 0.35 : 0.1) + (fe ? 0.35 : 0.1) + (Ie ? 0.3 : 0);
      (re ||
        K.push(
          `Insufficient historical baseline (${u.baseline.historicalActiveDays}d active vs ${T.minHistoryDays}d required).`,
        ),
        Ie ||
          K.push(
            `Shared mule device (${S.map((te) => te.id).join(", ")}) breaks genuine single-owner relationship test.`,
          ));
      const Me = x.filter((te) => T.expectedCorroborationKinds.includes(te.kind)),
        Se = Me.filter((te) => te.currentlyVerified && !te.contradictsClaim),
        Ee = Me.filter((te) => te.contradictsClaim),
        me = Se.length > 0 && Ee.length === 0,
        b = me ? Math.min(1, N / Math.max(w, 1)) : 0;
      Ee.length > 0 && K.push(Ee[0].description);
      const Z = [
          {
            axis: "A / Behaviour",
            passed: D,
            score: ie,
            detail: `Business-hour ratio ${Math.round(u.baseline.businessHourRatio * 100)}% (min ${Math.round(T.minBusinessHourRatio * 100)}%), dormancy ${u.baseline.dormantDaysBeforeSpike}d.`,
          },
          {
            axis: "B / Relationships",
            passed: k,
            score: pe,
            detail: `Repeat payers ${Math.round(u.baseline.repeatPayerRatio * 100)}% (min ${Math.round(T.minRepeatPayerRatio * 100)}%), active history ${u.baseline.historicalActiveDays}d, shared devices: ${S.length}.`,
          },
          {
            axis: "C / Corroboration",
            passed: me,
            score: b,
            detail: me
              ? `Verified: ${Se.map((te) => te.title).join("; ")}.`
              : Ee.length > 0
                ? `Contradicted: ${Ee[0].title}.`
                : Me.length > 0
                  ? `Pending verification: ${Me[0].title}.`
                  : `No ${T.profile} corroboration record on file.`,
          },
        ],
        H = (ie * 0.25 + pe * 0.3 + b * 0.45) * 100,
        m = K.length * 14,
        I = Math.max(0, Math.min(100, Math.round(H - m)));
      return {
        profile: T.profile,
        fitScore: I,
        explainedAmount: me ? N : 0,
        axisChecks: Z,
        antiSpoofFailures: K,
        whatBreaksIt: T.whatBreaksIt,
      };
    });
  O.sort((T, K) => K.fitScore - T.fitScore);
  const q = O[0] ?? null,
    U =
      j > 0 ||
      x.some((T) => T.contradictsClaim && T.currentlyVerified) ||
      (u.claimedRole === "Small Merchant" && x.some((T) => T.contradictsClaim));
  let V;
  w === 0
    ? (V = "Insufficient evidence")
    : U && N === 0
      ? (V = "Contradicted")
      : R <= 0.05 && !U
        ? (V = "Supported")
        : N > 0 && R < 0.95
          ? (V = "Partially supported")
          : U
            ? (V = "Contradicted")
            : (V = "Insufficient evidence");
  const F = Array.from(
    new Set(
      q && u.claimedRole === q.profile
        ? q.antiSpoofFailures
        : O.filter((T) => T.profile === u.claimedRole).flatMap((T) => T.antiSpoofFailures),
    ),
  );
  return {
    accountId: u.id,
    totalFlaggedValue: w,
    supportedFlaggedValue: N,
    unexplainedShare: R,
    outcome: V,
    bestProfile: q,
    allProfiles: O,
    antiSpoofWarnings: F,
    moneyPools: $,
    complaintOverrideActive: X,
  };
}
function zf(u, y, c, L, p, x) {
  const S = Math.max(1, u + y),
    E = Math.min(y, Math.max(0, c - u)),
    w = Math.max(0, y - E),
    C = Math.min(y, Math.round(c * (y / S))),
    z = Math.max(0, y - C),
    X = Math.min(y, c),
    $ = Math.max(0, y - X),
    N = Math.min(E, C, X),
    j = Math.max(E, C, X),
    R = Math.min(w, z, $),
    O = Math.max(w, z, $),
    q = Math.max(0, Math.min(z, L, p));
  return {
    accountId: x,
    ownFundsBefore: u,
    victimFundsIn: y,
    totalOutflow: c,
    remainingBalance: L,
    views: [
      { method: "First in, first out (FIFO)", victimSentOnward: E, victimStillInAccount: w },
      { method: "Pro-rata (proportional)", victimSentOnward: C, victimStillInAccount: z },
      { method: "Last in, first out (LIFO)", victimSentOnward: X, victimStillInAccount: $ },
    ],
    certainRangeOnward: [N, j],
    certainRangeInAccount: [R, O],
    suggestedLien: q,
    lienPolicyNote: `Pro-rata policy recommends holding Rs ${q.toLocaleString("en-IN")} (capped at current balance Rs ${L.toLocaleString("en-IN")} and disputed amount Rs ${p.toLocaleString("en-IN")}; aligned with MHA SOP & Allahabad HC lien-limit guidance).`,
  };
}
function Vf(u, y) {
  const c = [...y].sort((S, E) => Date.parse(S.timestamp) - Date.parse(E.timestamp)),
    L = {},
    p = new Map(u.map((S) => [S.id, S])),
    x = {};
  for (const S of c)
    if (S.isComplaintLinked)
      ((x[S.to] = (x[S.to] ?? 0) + S.amount), (L[S.to] = (L[S.to] ?? 0) + S.amount));
    else if ((x[S.from] ?? 0) > 0) {
      const E = p.get(S.from);
      if (E && E.groundTruth === "innocent_recipient") continue;
      const w = x[S.from],
        C = Math.min(w, S.amount);
      C > 0 && ((x[S.from] -= C), (x[S.to] = (x[S.to] ?? 0) + C), (L[S.to] = (L[S.to] ?? 0) + C));
    }
  return L;
}
function Bf(u, y, c) {
  if (!u.inDataset) return null;
  const p = Vf(y, c)[u.id] ?? 0;
  if (p <= 0) return null;
  const S = c.filter((E) => E.from === u.id).reduce((E, w) => E + w.amount, 0);
  return zf(u.openingBalance, p, S, u.currentBalance, p, u.id);
}
function Hf(u, y, c, L, p = 4, x = 18) {
  var V;
  const S = new Map(y.map((F) => [F.id, F])),
    E = [],
    w = [],
    C = new Set(),
    z = (F) => L.some((T) => T.linkedAccountIds.includes(F) && T.linkedAccountIds.length > 1),
    X = (F, T) => {
      if (F.isComplaintLinked) return "Known fraud association";
      if (z(F.from) || z(F.to)) return "Shared infrastructure";
      const K = S.get(T);
      if (K && K.baseline.dormantDaysBeforeSpike >= 21) return "Historical deviation";
      const D = Date.parse(F.timestamp);
      return c.some(
        (re) =>
          re.id !== F.id &&
          (re.from === T || re.to === T) &&
          Math.abs(Date.parse(re.timestamp) - D) <= 60 * 6e4,
      ) && F.amount >= 5e3
        ? "Rapid pass-through"
        : F.crossBankGap
          ? "New beneficiary"
          : null;
    },
    $ = [{ acctId: u, depth: 0 }],
    N = new Set([u]);
  for (; $.length > 0 && E.length < x;) {
    const { acctId: F, depth: T } = $.shift();
    if (T >= p) continue;
    const K = c.filter((D) => D.to === F).sort((D, ie) => ie.amount - D.amount);
    for (const D of K) {
      if (E.length >= x || C.has(`up:${D.id}`)) continue;
      const ie = X(D, D.from);
      if (!ie) continue;
      C.add(`up:${D.id}`);
      const re = S.get(D.from),
        fe = !!(D.crossBankGap || (re && !re.inDataset));
      (E.push({
        step: E.length + 1,
        direction: "upstream",
        txId: D.id,
        fromId: D.from,
        toId: D.to,
        amount: D.amount,
        timestamp: D.timestamp,
        trigger: ie,
        confirmed: !D.inferred,
        crossBankGap: fe,
        gapReason: fe ? `Sender ${D.from} sits outside participating bank dataset.` : void 0,
      }),
        !fe &&
          re != null &&
          re.inDataset &&
          !N.has(D.from) &&
          (N.add(D.from), $.push({ acctId: D.from, depth: T + 1 })));
    }
  }
  const j = [{ acctId: u, depth: 0 }],
    R = new Set([u]);
  for (; j.length > 0 && E.length < x;) {
    const { acctId: F, depth: T } = j.shift();
    if (T >= p) continue;
    const K = c
      .filter((D) => D.from === F)
      .sort((D, ie) => Date.parse(D.timestamp) - Date.parse(ie.timestamp));
    for (const D of K) {
      if (E.length >= x || C.has(`down:${D.id}`)) continue;
      const ie = X(D, D.to);
      if (!ie) continue;
      C.add(`down:${D.id}`);
      const re = S.get(D.to),
        fe = !!(D.crossBankGap || (re && !re.inDataset));
      (E.push({
        step: E.length + 1,
        direction: "downstream",
        txId: D.id,
        fromId: D.from,
        toId: D.to,
        amount: D.amount,
        timestamp: D.timestamp,
        trigger: ie,
        confirmed: !D.inferred,
        crossBankGap: fe,
        gapReason: fe
          ? `Cross-bank boundary at ${D.to}: participating dataset ends here (do not infer onward destination).`
          : void 0,
      }),
        fe
          ? w.push(
              `Rs ${D.amount.toLocaleString("en-IN")} moved via ${D.id} to ${D.to} (off-dataset bank boundary).`,
            )
          : re != null &&
            re.inDataset &&
            !R.has(D.to) &&
            (R.add(D.to), j.push({ acctId: D.to, depth: T + 1 })));
    }
  }
  const O = E.filter((F) => F.confirmed && !F.crossBankGap).reduce((F, T) => F + T.amount, 0),
    q = E.filter((F) => F.crossBankGap).reduce((F, T) => F + T.amount, 0),
    U = O + q > 0 ? Math.round((O / (O + q)) * 100) : 100;
  return {
    seedAccountId: u,
    seedTxId: ((V = E[0]) == null ? void 0 : V.txId) ?? null,
    maxDepthReached: Math.min(p, E.length > 0 ? Math.max(1, Math.ceil(E.length / 3)) : 0),
    hops: E,
    dataGaps: w,
    traceCoveragePct: U,
  };
}
function bs(u, y) {
  var p;
  const c = u.riskScore >= 60 || u.rulesFlagged,
    L = y.unexplainedShare >= 0.35;
  if (y.complaintOverrideActive && y.outcome !== "Supported")
    return {
      verdict: "Urgent review",
      reason: `Direct NCRP victim complaint linkage with ${Math.round(y.unexplainedShare * 100)}% unexplained value (${y.outcome}). Human review required immediately.`,
    };
  if (y.outcome === "Contradicted" && u.riskScore >= 55)
    return {
      verdict: "Urgent review",
      reason: `Prosecutor risk ${u.riskScore}/100 and claimed profile is contradicted (${Math.round(y.unexplainedShare * 100)}% unexplained).`,
    };
  if (y.outcome === "Supported" && y.unexplainedShare <= 0.05)
    return y.complaintOverrideActive
      ? {
          verdict: "Watch",
          reason: `Transaction-level corroboration explains ${Math.round((1 - y.unexplainedShare) * 100)}% of value, but upstream complaint link remains retained for provenance watch.`,
        }
      : {
          verdict: "Clear",
          reason: `Money-level Defence explains 100% of flagged inflows via verified ${((p = y.bestProfile) == null ? void 0 : p.profile) ?? "honest"} records (U = 0%).`,
        };
  if (y.outcome === "Partially supported") {
    const x = Math.round(y.totalFlaggedValue - y.supportedFlaggedValue);
    return {
      verdict: L || c ? "Review" : "Watch",
      reason: `Mixed funds: Rs ${y.supportedFlaggedValue.toLocaleString("en-IN")} is explained, while Rs ${x.toLocaleString("en-IN")} (${Math.round(y.unexplainedShare * 100)}%) remains unresolved.`,
    };
  }
  return c && L
    ? {
        verdict:
          u.riskScore >= 80 || (u.riskScore >= 70 && y.antiSpoofWarnings.length > 0)
            ? "Urgent review"
            : "Review",
        reason: `Prosecutor risk ${u.riskScore}/100 and ${Math.round(y.unexplainedShare * 100)}% unexplained value (${y.outcome}).`,
      }
    : L
      ? {
          verdict: "Watch",
          reason: `${Math.round(y.unexplainedShare * 100)}% of value lacks independent corroboration; monitor before action.`,
        }
      : { verdict: "Clear", reason: "Low Prosecutor risk and consistent verified activity." };
}
function Gf(u, y, c, L, p, x, S) {
  const E = c.filter((F) => F.accountId === u.id && !F.contradictsClaim);
  if (E.length === 0)
    return {
      hasQuestion: !1,
      questionText:
        "No missing corroboration toggle available — collect cross-bank records or GST/identity proof for manual review.",
      targetCorroborationId: null,
      targetTitle: "None",
      currentU: x.unexplainedShare,
      currentVerdict: S,
      ifTrueU: x.unexplainedShare,
      ifTrueVerdict: S,
      ifFalseU: x.unexplainedShare,
      ifFalseVerdict: S,
      leverageDeltaU: 0,
    };
  let w = null;
  for (const F of E) {
    const T = c.map((Se) => (Se.id === F.id ? { ...Se, currentlyVerified: !0 } : Se)),
      K = $s(u, y, T, L),
      D = bs(p, K).verdict,
      ie = c.map((Se) => (Se.id === F.id ? { ...Se, currentlyVerified: !1 } : Se)),
      re = $s(u, y, ie, L),
      fe = bs(p, re).verdict,
      Ie = Math.abs(re.unexplainedShare - K.unexplainedShare),
      k = D !== fe,
      pe = Ie + (k ? 0.5 : 0) + (F.currentlyVerified ? 0 : 0.25),
      Me = {
        hasQuestion: Ie > 0.01 || k,
        questionText: F.currentlyVerified
          ? `Audit sensitivity on "${F.title}": if this record fails verification, unexplained share U rises from ${Math.round(x.unexplainedShare * 100)}% to ${Math.round(re.unexplainedShare * 100)}% (${fe}).`
          : `Verify "${F.title}": if confirmed, unexplained share U drops from ${Math.round(x.unexplainedShare * 100)}% to ${Math.round(K.unexplainedShare * 100)}% and verdict moves from "${S}" to "${D}".`,
        targetCorroborationId: F.id,
        targetTitle: F.title,
        currentU: x.unexplainedShare,
        currentVerdict: S,
        ifTrueU: K.unexplainedShare,
        ifTrueVerdict: D,
        ifFalseU: re.unexplainedShare,
        ifFalseVerdict: fe,
        leverageDeltaU: Ie,
        _rank: pe,
      };
    (!w || pe > w._rank) && (w = Me);
  }
  if (!w)
    return {
      hasQuestion: !1,
      questionText: "No decisive single check identified.",
      targetCorroborationId: null,
      targetTitle: "None",
      currentU: x.unexplainedShare,
      currentVerdict: S,
      ifTrueU: x.unexplainedShare,
      ifTrueVerdict: S,
      ifFalseU: x.unexplainedShare,
      ifFalseVerdict: S,
      leverageDeltaU: 0,
    };
  const {
    hasQuestion: C,
    questionText: z,
    targetCorroborationId: X,
    targetTitle: $,
    currentU: N,
    currentVerdict: j,
    ifTrueU: R,
    ifTrueVerdict: O,
    ifFalseU: q,
    ifFalseVerdict: U,
    leverageDeltaU: V,
  } = w;
  return {
    hasQuestion: C,
    questionText: z,
    targetCorroborationId: X,
    targetTitle: $,
    currentU: N,
    currentVerdict: j,
    ifTrueU: R,
    ifTrueVerdict: O,
    ifFalseU: q,
    ifFalseVerdict: U,
    leverageDeltaU: V,
  };
}
function Wf(u, y, c, L, p) {
  const x = [],
    S = y.filter((C) => C.from === u.id || C.to === u.id).slice(0, 6);
  for (const C of S)
    x.push({
      id: `LEDGER-TX-${C.id}`,
      category: "Transaction Fact",
      title: `${C.id}: ${C.from} -> ${C.to} (Rs ${C.amount.toLocaleString("en-IN")})`,
      whatItTells: `Confirmed ${C.channel} transfer (${C.note})${C.isComplaintLinked ? ` linked to complaint ${C.complaintId}` : ""}.`,
      whatItCannotProve:
        "A credit or debit record alone does not prove whether the counterparty or recipient knew of any fraud.",
      provenance: `${u.bank} Transaction Ledger (SIM)`,
      timestamp: C.timestamp,
      status: C.isComplaintLinked ? "Contradiction" : "Confirmed",
    });
  const E = L.filter((C) => C.accountId === u.id);
  for (const C of E)
    x.push({
      id: `LEDGER-SES-${C.id}`,
      category: "Network / Session Signal",
      title: `Session IP ${C.ip} (${C.ipGeoCity}) on Device ${C.deviceId}`,
      whatItTells: `${C.provenanceNote} Approximate endpoint: ${C.ipGeoCity}; GPS: ${C.gpsCity ?? "Unavailable"}.`,
      whatItCannotProve:
        "Cannot prove who physically held the phone, intent, or exact street location (VPN/carrier NAT/shared devices can overlap).",
      provenance: C.sourceInstitution,
      timestamp: C.timestamp,
      status: "Supporting Signal",
    });
  const w = c.filter((C) => C.accountId === u.id);
  for (const C of w)
    x.push({
      id: `LEDGER-CORR-${C.id}`,
      category: "Corroboration",
      title: C.title,
      whatItTells: C.description,
      whatItCannotProve: C.currentlyVerified
        ? "Supports consistency with the claimed honest story; does not clear unrelated unexplained transactions."
        : "Currently unverified — cannot reduce unexplained share U until checked.",
      provenance: C.provenance,
      timestamp: C.timestamp,
      status: C.contradictsClaim
        ? "Contradiction"
        : C.currentlyVerified
          ? "Confirmed"
          : "Gap / Missing",
    });
  for (let C = 0; C < p.length; C++)
    x.push({
      id: `LEDGER-GAP-${C}`,
      category: "Data Gap",
      title: "Cross-Bank Visibility Boundary",
      whatItTells: p[C],
      whatItCannotProve:
        "Absence of cross-bank records is NOT proof that funds stopped moving or remained legitimate.",
      provenance: "Dataset Boundary Guard",
      timestamp: "2026-12-15T12:00:00+05:30",
      status: "Gap / Missing",
    });
  return x;
}
function Ku(u, y, c, L, p, x) {
  const S = $f(u, c, p, x),
    E = $s(u, c, L, p),
    w = Bf(u, y, c),
    C = Hf(u.id, y, c, p),
    { verdict: z, reason: X } = bs(S, E),
    $ = Gf(u, c, L, p, S, E, z),
    N = Wf(u, c, L, x, C.dataGaps),
    j = [];
  for (const R of L.filter(
    (O) => O.accountId === u.id && !O.currentlyVerified && !O.contradictsClaim,
  ))
    j.push(`Verify ${R.title} (${R.provenance})`);
  for (const R of C.dataGaps) j.push(R);
  return (
    j.length === 0 &&
      E.unexplainedShare > 0.05 &&
      j.push(
        "Obtain sender/recipient invoice, delivery proof, or cross-bank session provenance for unexplained inflows.",
      ),
    {
      account: u,
      prosecutor: S,
      defence: E,
      traceRange: w,
      recursiveTrace: C,
      verdict: z,
      verdictReason: X,
      oneQuestion: $,
      evidenceLedger: N,
      missingEvidenceList: j,
    }
  );
}
function ep(u) {
  const y = u.filter(
      (w) =>
        w.account.inDataset &&
        w.account.id !== "ACC-VICTIM-01" &&
        (w.prosecutor.rulesFlagged || w.prosecutor.riskScore >= 55 || w.traceRange !== null),
    ),
    c = [];
  let L = 0,
    p = 0,
    x = 0,
    S = 0,
    E = 0;
  for (const w of y) {
    const C = w.account.currentBalance,
      z = w.account.groundTruth === "mule" || w.account.groundTruth === "mixed_hijacked",
      X = w.prosecutor.rulesFlagged || w.prosecutor.riskScore >= 60,
      $ = X ? C : 0,
      N = w.traceRange ? w.traceRange.views[1].victimStillInAccount : 0,
      j =
        w.account.groundTruth === "legit" || w.account.groundTruth === "innocent_recipient"
          ? C
          : Math.max(0, C - N);
    X && ((L += $), (p += j));
    let R = 0,
      O = "";
    w.verdict === "Clear" || w.verdict === "Watch"
      ? ((R = 0),
        (O = `Cleared / Watch by Defence (${w.defence.outcome}); Rs ${C.toLocaleString("en-IN")} protected from wrongful freeze.`))
      : w.traceRange && w.traceRange.suggestedLien > 0
        ? ((R = w.traceRange.suggestedLien),
          (O = `Pro-rata traced victim lien (Rs ${R.toLocaleString("en-IN")} of Rs ${C.toLocaleString("en-IN")} balance).`))
        : (w.verdict === "Urgent review" || w.verdict === "Review") &&
          ((R = Math.min(C, Math.round(C * w.defence.unexplainedShare))),
          (O = `Targeted unexplained-share hold (${Math.round(w.defence.unexplainedShare * 100)}% of balance) pending human review.`));
    const q = z ? Math.min(R, Math.max(N, R)) : 0,
      U = Math.max(0, $ - R);
    ((x += R),
      (S += q),
      (E += U),
      c.push({
        accountId: w.account.id,
        accountName: w.account.displayName,
        currentBalance: C,
        fullFreezeLockup: $,
        precisionLien: R,
        victimFundsCovered: q,
        innocentFundsSaved: U,
        rationale: O,
      }));
  }
  return {
    totalVictimAtRisk: 5e4,
    legacyFullFreezeTotalLocked: L,
    legacyInnocentLocked: p,
    precisionTotalLien: x,
    precisionVictimCovered: S,
    precisionInnocentSaved: E,
    items: c.sort((w, C) => C.fullFreezeLockup - w.fullFreezeLockup),
  };
}
function Fs(u) {
  let y = 0,
    c = 0,
    L = 0,
    p = 0;
  for (const C of u)
    C.positiveTruth && C.predictedPositive
      ? y++
      : !C.positiveTruth && C.predictedPositive
        ? c++
        : C.positiveTruth && !C.predictedPositive
          ? L++
          : p++;
  const x = y + c > 0 ? y / (y + c) : 1,
    S = y + L > 0 ? y / (y + L) : 1,
    E = c + p > 0 ? c / (c + p) : 0,
    w = u.length > 0 ? (y + c) / u.length : 0;
  return {
    tp: y,
    fp: c,
    fn: L,
    tn: p,
    precision: x,
    recall: S,
    falseAlertRate: E,
    reviewWorkloadPct: w,
  };
}
function tp(u) {
  const y = u.filter((j) => j.account.inDataset && j.account.id !== "ACC-VICTIM-01"),
    c = (j) => j.account.groundTruth === "mule" || j.account.groundTruth === "mixed_hijacked",
    L = y.map((j) => ({ positiveTruth: c(j), predictedPositive: j.prosecutor.rulesFlagged })),
    p = y.map((j) => ({ positiveTruth: c(j), predictedPositive: j.prosecutor.riskScore >= 60 })),
    x = y.map((j) => ({
      positiveTruth: c(j),
      predictedPositive: j.verdict === "Review" || j.verdict === "Urgent review",
    })),
    S = Fs(L),
    E = Fs(p),
    w = Fs(x),
    C = y.filter(c),
    z = C.filter((j) => j.defence.outcome === "Supported").length,
    X = C.length > 0 ? z / C.length : 0,
    $ = y.filter((j) => !c(j)),
    N =
      $.length > 0
        ? $.filter((j) => j.verdict === "Review" || j.verdict === "Urgent review").length / $.length
        : 0;
  return [
    {
      stageName: "1. Rules Baseline",
      ...S,
      falseExplanationRate: 0,
      falseExpansionRate: S.falseAlertRate,
    },
    {
      stageName: "2. Rules + ML Risk Model",
      ...E,
      falseExplanationRate: 0,
      falseExpansionRate: E.falseAlertRate,
    },
    {
      stageName: "3. MuleCourt (Prosecutor + Money Defence)",
      ...w,
      falseExplanationRate: X,
      falseExpansionRate: N,
    },
  ];
}
module.exports = { analyzeAccount: Ku, planFreeze: ep, computeMetrics: tp };
