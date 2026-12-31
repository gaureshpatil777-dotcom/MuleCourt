// MuleCourt user interface: screens, tables, graph.
"use strict";
function Sr(u) {
  switch (u) {
    case "Urgent review":
      return "bg-rose-500/15 text-rose-300 border-rose-500/40";
    case "Review":
      return "bg-amber-500/15 text-amber-300 border-amber-500/40";
    case "Watch":
      return "bg-sky-500/15 text-sky-300 border-sky-500/40";
    case "Clear":
      return "bg-emerald-500/15 text-emerald-300 border-emerald-500/40";
  }
}
const Uf = ({ analyses: u, selectedAccountId: y, onSelectCase: c, showGroundTruth: L }) => {
  const [p, x] = ke.useState("ALL"),
    S = u.filter((N) => N.account.inDataset && N.account.id !== "ACC-VICTIM-01"),
    E = [...S].sort((N, j) => {
      const R = { "Urgent review": 0, Review: 1, Watch: 2, Clear: 3 },
        O = R[N.verdict] - R[j.verdict];
      return O !== 0 ? O : j.prosecutor.riskScore - N.prosecutor.riskScore;
    }),
    w = p === "ALL" ? E : E.filter((N) => N.verdict === p),
    C = S.find((N) => N.account.id === "ACC-KIRANA-01"),
    z = S.find((N) => N.account.id === "ACC-CHIT-01"),
    X = S.find((N) => N.account.id === "ACC-MULE-B"),
    $ = {
      urgent: S.filter((N) => N.verdict === "Urgent review").length,
      review: S.filter((N) => N.verdict === "Review").length,
      watch: S.filter((N) => N.verdict === "Watch").length,
      clear: S.filter((N) => N.verdict === "Clear").length,
    };
  return s.jsxs("div", {
    className: "space-y-6",
    children: [
      s.jsxs("div", {
        className: "grid grid-cols-2 md:grid-cols-4 gap-3.5",
        children: [
          s.jsxs("div", {
            className: "mc-card mc-card-hover rounded-2xl p-4 relative overflow-hidden",
            children: [
              s.jsx("div", {
                className:
                  "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-rose-500/80 to-rose-400/20",
              }),
              s.jsxs("div", {
                className: "flex items-center justify-between text-xs font-medium text-slate-400",
                children: [
                  s.jsx("span", { children: "Urgent Review" }),
                  s.jsx(Vs, { className: "w-4 h-4 text-rose-400" }),
                ],
              }),
              s.jsx("div", {
                className: "mt-1.5 text-2xl font-bold tabular-nums text-rose-300",
                children: $.urgent,
              }),
              s.jsx("div", {
                className: "text-[11px] text-slate-500 mt-0.5",
                children: "Complaint-linked / contradicted claims",
              }),
            ],
          }),
          s.jsxs("div", {
            className: "mc-card mc-card-hover rounded-2xl p-4 relative overflow-hidden",
            children: [
              s.jsx("div", {
                className:
                  "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-amber-500/80 to-amber-400/20",
              }),
              s.jsxs("div", {
                className: "flex items-center justify-between text-xs font-medium text-slate-400",
                children: [
                  s.jsx("span", { children: "Needs Review / One Question" }),
                  s.jsx(Of, { className: "w-4 h-4 text-amber-400" }),
                ],
              }),
              s.jsx("div", {
                className: "mt-1.5 text-2xl font-bold tabular-nums text-amber-300",
                children: $.review,
              }),
              s.jsx("div", {
                className: "text-[11px] text-slate-500 mt-0.5",
                children: "Mixed funds or pending single check",
              }),
            ],
          }),
          s.jsxs("div", {
            className: "mc-card mc-card-hover rounded-2xl p-4 relative overflow-hidden",
            children: [
              s.jsx("div", {
                className:
                  "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-sky-500/80 to-sky-400/20",
              }),
              s.jsxs("div", {
                className: "flex items-center justify-between text-xs font-medium text-slate-400",
                children: [
                  s.jsx("span", { children: "Watchlist" }),
                  s.jsx(nc, { className: "w-4 h-4 text-sky-400" }),
                ],
              }),
              s.jsx("div", {
                className: "mt-1.5 text-2xl font-bold tabular-nums text-sky-300",
                children: $.watch,
              }),
              s.jsx("div", {
                className: "text-[11px] text-slate-500 mt-0.5",
                children: "Supported but retained provenance link",
              }),
            ],
          }),
          s.jsxs("div", {
            className: "mc-card mc-card-hover rounded-2xl p-4 relative overflow-hidden",
            children: [
              s.jsx("div", {
                className:
                  "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-emerald-500/80 to-emerald-400/20",
              }),
              s.jsxs("div", {
                className: "flex items-center justify-between text-xs font-medium text-slate-400",
                children: [
                  s.jsx("span", { children: "Look-Alikes Cleared" }),
                  s.jsx(Bs, { className: "w-4 h-4 text-emerald-400" }),
                ],
              }),
              s.jsx("div", {
                className: "mt-1.5 text-2xl font-bold tabular-nums text-emerald-300",
                children: $.clear,
              }),
              s.jsx("div", {
                className: "text-[11px] text-slate-500 mt-0.5",
                children: "Honest money explained at tx-level",
              }),
            ],
          }),
        ],
      }),
      C &&
        X &&
        z &&
        s.jsxs("div", {
          className:
            "mc-card rounded-2xl p-5 bg-gradient-to-br from-slate-900/90 via-slate-900/85 to-emerald-950/25",
          children: [
            s.jsxs("div", {
              className: "flex flex-wrap items-center justify-between gap-2 mb-4",
              children: [
                s.jsxs("div", {
                  children: [
                    s.jsxs("div", {
                      className:
                        "inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400",
                      children: [
                        s.jsx(lc, { className: "w-3.5 h-3.5" }),
                        "Same Surface Alert — Different Money Stories",
                      ],
                    }),
                    s.jsx("h2", {
                      className: "text-base font-semibold text-white mt-0.5",
                      children:
                        "Why Risk Scores Alone Fail: Honest Look-Alikes vs. Camouflage Mule",
                    }),
                  ],
                }),
                s.jsx("span", {
                  className: "text-xs text-slate-400",
                  children: "Click any card to open its full 4-stage MuleCourt trial",
                }),
              ],
            }),
            s.jsx("div", {
              className: "grid grid-cols-1 lg:grid-cols-3 gap-4",
              children: [
                {
                  item: C,
                  tag: "Correctly Not Flagged (Verified Look-Alike)",
                  accent: "border-emerald-500/30 hover:border-emerald-400/60",
                  glow: "from-emerald-500/10",
                  desc: "High-velocity fan-in from 8 local payers + immediate distributor payout. Cleared because repeat payers, 980d history, and GST invoices explain 100% of funds (U = 0%).",
                },
                {
                  item: z,
                  tag: 'Demo Star: "One Question" Look-Alike',
                  accent: "border-amber-500/30 hover:border-amber-400/60",
                  glow: "from-amber-500/10",
                  desc: "10 members pay Rs 5,000; Rs 48,000 leaves at once. Looks mule-like until the Chit-Fund Member Roster is checked — flip it live in Appeal Replay to watch U drop to 0%!",
                },
                {
                  item: X,
                  tag: "Camouflage Mule Caught by Anti-Spoof",
                  accent: "border-rose-500/30 hover:border-rose-400/60",
                  glow: "from-rose-500/10",
                  desc: "Imitates small merchant hours & repeat micro-transfers, but holds Rs 50,000 victim funds, lacks GST corroboration, and shares mule devices.",
                },
              ].map(({ item: N, tag: j, accent: R, glow: O, desc: q }) =>
                s.jsxs(
                  "button",
                  {
                    onClick: () => c(N.account.id),
                    className: `mc-card-hover text-left rounded-xl border ${R} bg-gradient-to-b ${O} to-slate-950/85 p-4 group cursor-pointer`,
                    children: [
                      s.jsxs("div", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                          s.jsx("span", {
                            className: "text-[11px] font-medium text-slate-400",
                            children: j,
                          }),
                          s.jsx("span", {
                            className: `px-2 py-0.5 rounded-full text-[11px] font-semibold border ${Sr(N.verdict)}`,
                            children: N.verdict,
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className:
                          "mt-2 font-semibold text-slate-100 flex items-center justify-between",
                        children: [
                          s.jsx("span", { children: N.account.displayName }),
                          s.jsx(xf, {
                            className:
                              "w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all",
                          }),
                        ],
                      }),
                      s.jsx("div", {
                        className: "text-xs font-mono text-slate-400 mt-0.5",
                        children: N.account.handle,
                      }),
                      s.jsx("p", {
                        className: "text-xs text-slate-300 mt-2.5 leading-relaxed",
                        children: q,
                      }),
                      s.jsxs("div", {
                        className:
                          "mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-xs tabular-nums",
                        children: [
                          s.jsxs("span", {
                            className: "text-slate-400",
                            children: [
                              "Prosecutor:",
                              " ",
                              s.jsxs("strong", {
                                className: "text-slate-100",
                                children: [N.prosecutor.riskScore, "/100"],
                              }),
                            ],
                          }),
                          s.jsxs("span", {
                            className: "text-slate-400",
                            children: [
                              "Unexplained U:",
                              " ",
                              s.jsxs("strong", {
                                className:
                                  N.defence.unexplainedShare <= 0.05
                                    ? "text-emerald-400"
                                    : "text-rose-400",
                                children: [Math.round(N.defence.unexplainedShare * 100), "%"],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  },
                  N.account.id,
                ),
              ),
            }),
          ],
        }),
      s.jsxs("div", {
        className: "mc-card rounded-2xl overflow-hidden",
        children: [
          s.jsxs("div", {
            className:
              "px-5 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3",
            children: [
              s.jsxs("div", {
                children: [
                  s.jsx("h3", {
                    className: "text-sm font-semibold text-slate-100",
                    children: "Prioritised Account-Behaviour & Money-Defence Queue",
                  }),
                  s.jsx("p", {
                    className: "text-xs text-slate-400 mt-0.5",
                    children:
                      "Ranked by Bench severity and Prosecutor risk score; outputs are review indicators, never proof of wrongdoing.",
                  }),
                ],
              }),
              s.jsx("div", {
                className: "flex flex-wrap gap-1.5",
                children: ["ALL", "Urgent review", "Review", "Watch", "Clear"].map((N) =>
                  s.jsx(
                    "button",
                    {
                      onClick: () => x(N),
                      className: `px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${p === N ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/50" : "bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200"}`,
                      children: N === "ALL" ? `All (${S.length})` : N,
                    },
                    N,
                  ),
                ),
              }),
            ],
          }),
          s.jsx("div", {
            className: "overflow-x-auto",
            children: s.jsxs("table", {
              className: "w-full text-left text-xs",
              children: [
                s.jsx("thead", {
                  className: "bg-slate-950/80 text-slate-400 uppercase tracking-wider text-[11px]",
                  children: s.jsxs("tr", {
                    children: [
                      s.jsx("th", { className: "px-4 py-3", children: "Account & Claimed Story" }),
                      s.jsx("th", { className: "px-4 py-3", children: "Prosecutor Risk" }),
                      s.jsx("th", { className: "px-4 py-3", children: "Unexplained Share (U)" }),
                      s.jsx("th", { className: "px-4 py-3", children: "Traced Lien" }),
                      s.jsx("th", { className: "px-4 py-3", children: "Bench Verdict" }),
                      s.jsx("th", {
                        className: "px-4 py-3",
                        children: "Key Reason / One Question",
                      }),
                      L && s.jsx("th", { className: "px-4 py-3", children: "Eval Truth" }),
                      s.jsx("th", { className: "px-4 py-3 text-right", children: "Action" }),
                    ],
                  }),
                }),
                s.jsx("tbody", {
                  className: "divide-y divide-slate-800/70",
                  children: w.map((N) => {
                    const j = N.account.id === y;
                    return s.jsxs(
                      "tr",
                      {
                        onClick: () => c(N.account.id),
                        className: `cursor-pointer transition-colors ${j ? "bg-emerald-500/10" : "hover:bg-slate-800/40"}`,
                        children: [
                          s.jsxs("td", {
                            className: "px-4 py-3",
                            children: [
                              s.jsx("div", {
                                className: "font-semibold text-slate-100",
                                children: N.account.displayName,
                              }),
                              s.jsxs("div", {
                                className: "text-[11px] font-mono text-slate-400",
                                children: [N.account.handle, " · ", N.account.bank],
                              }),
                              s.jsxs("div", {
                                className: "text-[11px] text-slate-500 mt-0.5",
                                children: ["Claim: ", N.account.claimedRole],
                              }),
                            ],
                          }),
                          s.jsxs("td", {
                            className: "px-4 py-3",
                            children: [
                              s.jsxs("div", {
                                className: "flex items-center gap-2",
                                children: [
                                  s.jsx("span", {
                                    className: `font-mono font-bold ${N.prosecutor.riskScore >= 70 ? "text-rose-400" : N.prosecutor.riskScore >= 50 ? "text-amber-300" : "text-emerald-400"}`,
                                    children: N.prosecutor.riskScore,
                                  }),
                                  s.jsx("div", {
                                    className:
                                      "w-16 h-1.5 rounded-full bg-slate-800 overflow-hidden",
                                    children: s.jsx("div", {
                                      className: `h-full ${N.prosecutor.riskScore >= 70 ? "bg-rose-500" : N.prosecutor.riskScore >= 50 ? "bg-amber-400" : "bg-emerald-500"}`,
                                      style: { width: `${N.prosecutor.riskScore}%` },
                                    }),
                                  }),
                                ],
                              }),
                              s.jsxs("div", {
                                className: "text-[10px] text-slate-500 mt-0.5",
                                children: [N.prosecutor.rulesTriggered.length, " triggers"],
                              }),
                            ],
                          }),
                          s.jsxs("td", {
                            className: "px-4 py-3",
                            children: [
                              s.jsxs("div", {
                                className: "font-mono font-semibold text-slate-100",
                                children: [Math.round(N.defence.unexplainedShare * 100), "%"],
                              }),
                              s.jsx("div", {
                                className: "text-[10px] text-slate-400",
                                children: N.defence.outcome,
                              }),
                            ],
                          }),
                          s.jsx("td", {
                            className: "px-4 py-3 font-mono text-slate-200",
                            children: N.traceRange
                              ? s.jsxs("div", {
                                  children: [
                                    s.jsxs("div", {
                                      className: "text-amber-300",
                                      children: [
                                        "Rs ",
                                        N.traceRange.suggestedLien.toLocaleString("en-IN"),
                                      ],
                                    }),
                                    s.jsxs("div", {
                                      className: "text-[10px] text-slate-500",
                                      children: [
                                        "of Rs ",
                                        N.account.currentBalance.toLocaleString("en-IN"),
                                      ],
                                    }),
                                  ],
                                })
                              : s.jsx("span", { className: "text-slate-500", children: "—" }),
                          }),
                          s.jsx("td", {
                            className: "px-4 py-3",
                            children: s.jsxs("span", {
                              className: `inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${Sr(N.verdict)}`,
                              children: [
                                N.verdict === "Clear" && s.jsx(_l, { className: "w-3 h-3" }),
                                N.verdict,
                              ],
                            }),
                          }),
                          s.jsx("td", {
                            className: "px-4 py-3 max-w-xs",
                            children: s.jsx("div", {
                              className: "text-slate-300 line-clamp-2",
                              children: N.oneQuestion.hasQuestion
                                ? s.jsxs("span", {
                                    className: "inline-flex items-start gap-1 text-amber-200",
                                    children: [
                                      s.jsx(ic, {
                                        className: "w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5",
                                      }),
                                      s.jsx("span", { children: N.oneQuestion.targetTitle }),
                                    ],
                                  })
                                : N.verdictReason,
                            }),
                          }),
                          L &&
                            s.jsx("td", {
                              className: "px-4 py-3 font-mono text-[11px] text-slate-400",
                              children: N.account.groundTruth,
                            }),
                          s.jsx("td", {
                            className: "px-4 py-3 text-right",
                            children: s.jsx("button", {
                              onClick: (R) => {
                                (R.stopPropagation(), c(N.account.id));
                              },
                              className:
                                "px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-200 hover:text-white font-medium transition-colors",
                              children: "Open Trial",
                            }),
                          }),
                        ],
                      },
                      N.account.id,
                    );
                  }),
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
};
const Ff = ({ metrics: u, analyses: y, onOpenCase: c }) => {
  const L = [
      {
        scenario: "1. Genuine merchant with repeat customers & supplier payouts",
        accountId: "ACC-KIRANA-01",
        expected: "Support explanation when tx-level evidence & GST agree",
      },
      {
        scenario: "2. Mule deliberately imitates merchant behaviour",
        accountId: "ACC-MULE-B",
        expected: "Avoid clearing funds based only on behavioural resemblance",
      },
      {
        scenario: "3. Normally legitimate account misused briefly",
        accountId: "ACC-FREELANCE-01",
        expected: "Separate historical baseline from suspicious overnight burst",
      },
      {
        scenario: "4. Legitimate and suspicious funds coexist",
        accountId: "ACC-RENT-01",
        expected: "Explain only supported rent portion; keep stranger inflow unresolved",
      },
      {
        scenario: "5. Innocent recipient paid by suspicious upstream account",
        accountId: "ACC-MERCH-INNOCENT",
        expected: "Retain upstream trace link while avoiding guilt by association",
      },
      {
        scenario: "6. VPN / shared campus Wi-Fi / incomplete cross-bank logs",
        accountId: "ACC-HOSTEL-01",
        expected: "Show IP uncertainty & data gaps; do not overstate attribution",
      },
    ],
    p = (x) => `${Math.round(x * 100)}%`;
  return s.jsxs("div", {
    className: "space-y-6",
    children: [
      s.jsxs("div", {
        className: "mc-card rounded-2xl p-5 space-y-4",
        children: [
          s.jsxs("div", {
            className: "flex flex-wrap items-center justify-between gap-3",
            children: [
              s.jsxs("div", {
                children: [
                  s.jsxs("div", {
                    className:
                      "inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400",
                    children: [
                      s.jsx(tc, { className: "w-4 h-4" }),
                      "3-Stage Live Ablation Benchmark (Same Synthetic Dataset)",
                    ],
                  }),
                  s.jsx("h2", {
                    className: "text-lg font-bold text-white mt-0.5",
                    children:
                      "Does Adding Money-Level Defence Cut False Alerts Without Losing Mules?",
                  }),
                ],
              }),
              s.jsx("span", {
                className:
                  "text-[11px] text-slate-400 bg-slate-950 border border-slate-800 px-3 py-1 rounded-lg",
                children:
                  "Evaluated on all 14 in-dataset non-complainant accounts · PaySim/IEEE-CIS/Elliptic are method benchmarks only",
              }),
            ],
          }),
          s.jsx("div", {
            className: "overflow-x-auto",
            children: s.jsxs("table", {
              className: "w-full text-left text-xs",
              children: [
                s.jsx("thead", {
                  className: "bg-slate-950/90 text-slate-400 uppercase text-[11px]",
                  children: s.jsxs("tr", {
                    children: [
                      s.jsx("th", { className: "px-4 py-3", children: "Pipeline Stage" }),
                      s.jsx("th", { className: "px-4 py-3", children: "Precision" }),
                      s.jsx("th", { className: "px-4 py-3", children: "Recall (Mules Caught)" }),
                      s.jsx("th", { className: "px-4 py-3", children: "False-Alert Rate" }),
                      s.jsx("th", { className: "px-4 py-3", children: "False-Explanation Rate" }),
                      s.jsx("th", { className: "px-4 py-3", children: "Review Workload" }),
                      s.jsx("th", { className: "px-4 py-3", children: "Confusion (TP/FP/FN/TN)" }),
                    ],
                  }),
                }),
                s.jsx("tbody", {
                  className: "divide-y divide-slate-800",
                  children: u.map((x, S) =>
                    s.jsxs(
                      "tr",
                      {
                        className: S === 2 ? "bg-emerald-950/25 font-medium" : "bg-slate-900/40",
                        children: [
                          s.jsx("td", {
                            className: "px-4 py-3 text-slate-100 font-semibold",
                            children: x.stageName,
                          }),
                          s.jsx("td", {
                            className: "px-4 py-3 font-mono text-emerald-300",
                            children: p(x.precision),
                          }),
                          s.jsx("td", {
                            className: "px-4 py-3 font-mono text-sky-300",
                            children: p(x.recall),
                          }),
                          s.jsx("td", {
                            className: "px-4 py-3 font-mono",
                            children: s.jsx("span", {
                              className:
                                x.falseAlertRate <= 0.15 ? "text-emerald-300" : "text-rose-300",
                              children: p(x.falseAlertRate),
                            }),
                          }),
                          s.jsx("td", {
                            className: "px-4 py-3 font-mono text-slate-300",
                            children: p(x.falseExplanationRate),
                          }),
                          s.jsx("td", {
                            className: "px-4 py-3 font-mono text-slate-200",
                            children: p(x.reviewWorkloadPct),
                          }),
                          s.jsxs("td", {
                            className: "px-4 py-3 font-mono text-slate-400",
                            children: [x.tp, " / ", x.fp, " / ", x.fn, " / ", x.tn],
                          }),
                        ],
                      },
                      x.stageName,
                    ),
                  ),
                }),
              ],
            }),
          }),
          s.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-4 pt-2",
            children: u.map((x) =>
              s.jsxs(
                "div",
                {
                  className:
                    "rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 space-y-2.5 text-xs",
                  children: [
                    s.jsx("div", {
                      className: "font-semibold text-slate-200",
                      children: x.stageName,
                    }),
                    s.jsxs("div", {
                      children: [
                        s.jsxs("div", {
                          className: "flex justify-between text-[11px] mb-1",
                          children: [
                            s.jsx("span", { className: "text-slate-400", children: "Precision" }),
                            s.jsx("span", {
                              className: "font-mono text-emerald-300",
                              children: p(x.precision),
                            }),
                          ],
                        }),
                        s.jsx("div", {
                          className: "h-2 rounded-full bg-slate-800 overflow-hidden",
                          children: s.jsx("div", {
                            className: "h-full bg-emerald-500",
                            style: { width: p(x.precision) },
                          }),
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      children: [
                        s.jsxs("div", {
                          className: "flex justify-between text-[11px] mb-1",
                          children: [
                            s.jsx("span", { className: "text-slate-400", children: "Recall" }),
                            s.jsx("span", {
                              className: "font-mono text-sky-300",
                              children: p(x.recall),
                            }),
                          ],
                        }),
                        s.jsx("div", {
                          className: "h-2 rounded-full bg-slate-800 overflow-hidden",
                          children: s.jsx("div", {
                            className: "h-full bg-sky-500",
                            style: { width: p(x.recall) },
                          }),
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      children: [
                        s.jsxs("div", {
                          className: "flex justify-between text-[11px] mb-1",
                          children: [
                            s.jsx("span", {
                              className: "text-slate-400",
                              children: "False-Alert Rate (Lower is better)",
                            }),
                            s.jsx("span", {
                              className: "font-mono text-rose-300",
                              children: p(x.falseAlertRate),
                            }),
                          ],
                        }),
                        s.jsx("div", {
                          className: "h-2 rounded-full bg-slate-800 overflow-hidden",
                          children: s.jsx("div", {
                            className: "h-full bg-rose-500",
                            style: { width: p(x.falseAlertRate) },
                          }),
                        }),
                      ],
                    }),
                  ],
                },
                x.stageName,
              ),
            ),
          }),
        ],
      }),
      s.jsxs("div", {
        className: "mc-card rounded-2xl p-5 space-y-4",
        children: [
          s.jsxs("div", {
            className: "flex items-center gap-2",
            children: [
              s.jsx(kf, { className: "w-4 h-4 text-violet-400" }),
              s.jsxs("div", {
                children: [
                  s.jsx("h3", {
                    className: "text-base font-semibold text-white",
                    children: "Adversarial & Camouflage Stress-Test Suite (Live Results)",
                  }),
                  s.jsx("p", {
                    className: "text-xs text-slate-400",
                    children:
                      "Tests all 6 failure modes from the MuleCourt Solution Review — try toggling proof in Appeal Replay and return here to watch the metrics adapt.",
                  }),
                ],
              }),
            ],
          }),
          s.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-2 gap-3",
            children: L.map((x) => {
              const S = y.find((E) => E.account.id === x.accountId);
              return S
                ? s.jsxs(
                    "div",
                    {
                      onClick: () => c(x.accountId),
                      className:
                        "mc-card-hover rounded-xl border border-slate-800/90 hover:border-emerald-500/50 bg-slate-950/75 p-4 cursor-pointer space-y-2",
                      children: [
                        s.jsxs("div", {
                          className: "flex items-start justify-between gap-2",
                          children: [
                            s.jsx("div", {
                              className: "text-xs font-semibold text-slate-100",
                              children: x.scenario,
                            }),
                            s.jsx("span", {
                              className: `shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${Sr(S.verdict)}`,
                              children: S.verdict,
                            }),
                          ],
                        }),
                        s.jsxs("div", {
                          className: "text-[11px] text-slate-400",
                          children: [
                            s.jsx("strong", {
                              className: "text-slate-300",
                              children: "Required Discipline:",
                            }),
                            " ",
                            x.expected,
                          ],
                        }),
                        s.jsxs("div", {
                          className:
                            "pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]",
                          children: [
                            s.jsx("span", {
                              className: "font-mono text-slate-300",
                              children: S.account.displayName,
                            }),
                            s.jsxs("span", {
                              className: "flex items-center gap-1 font-mono text-emerald-300",
                              children: [
                                S.defence.outcome === "Supported"
                                  ? s.jsx(_l, { className: "w-3.5 h-3.5 text-emerald-400" })
                                  : s.jsx(Vs, { className: "w-3.5 h-3.5 text-amber-400" }),
                                "U=",
                                Math.round(S.defence.unexplainedShare * 100),
                                "% (",
                                S.defence.outcome,
                                ")",
                              ],
                            }),
                          ],
                        }),
                      ],
                    },
                    x.accountId,
                  )
                : null;
            }),
          }),
        ],
      }),
    ],
  });
};
function Qf(u, y) {
  const { account: c, prosecutor: L, defence: p, traceRange: x, verdict: S, oneQuestion: E } = u,
    w = `Rs ${p.totalFlaggedValue.toLocaleString("en-IN")}`,
    C = `Rs ${p.supportedFlaggedValue.toLocaleString("en-IN")}`,
    z = `${Math.round(p.unexplainedShare * 100)}%`,
    X = x
      ? `Rs ${x.certainRangeOnward[0].toLocaleString("en-IN")}-${x.certainRangeOnward[1].toLocaleString("en-IN")} onward; Rs ${x.certainRangeInAccount[0].toLocaleString("en-IN")}-${x.certainRangeInAccount[1].toLocaleString("en-IN")} in account (suggested lien: Rs ${x.suggestedLien.toLocaleString("en-IN")})`
      : "No victim-complaint funds traced to this account";
  return y === "hi"
    ? [
        `खाता: ${c.displayName} (${c.handle}) | बैंक: ${c.bank}`,
        `निर्णय (संकेतक मात्र): ${S} | अभियोजन जोखिम स्कोर: ${L.riskScore}/100`,
        `धन-स्तरीय जाँच: कुल समीक्षा राशि ${w}, प्रमाणित राशि ${C}, अस्पष्ट हिस्सा (U) = ${z} (${p.outcome})।`,
        `अग्रिम ट्रेस सीमा: ${X}।`,
        E.hasQuestion
          ? `मुख्य एक-प्रश्न जाँच: ${E.targetTitle} की पुष्टि होने पर अस्पष्ट हिस्सा ${Math.round(E.ifTrueU * 100)}% (${E.ifTrueVerdict}) हो सकता है।`
          : `अधूरे साक्ष्य: ${u.missingEvidenceList[0] ?? "कोई लंबित दस्तावेज़ नहीं"}।`,
        "अस्वीकरण: ये निष्कर्ष केवल मानव समीक्षा हेतु जोखिम संकेतक हैं, किसी खाताधारक के दोष का प्रमाण नहीं।",
      ].join(`
`)
    : y === "mr"
      ? [
          `खाते: ${c.displayName} (${c.handle}) | बँक: ${c.bank}`,
          `शिफारस (फक्त सूचक): ${S} | प्रॉसिक्युटर जोखीम गुण: ${L.riskScore}/100`,
          `पैसा-स्तरीय तपासणी: एकूण रक्कम ${w}, पुराव्यासह स्पष्ट रक्कम ${C}, अस्पष्ट भाग (U) = ${z} (${p.outcome}).`,
          `निधी ट्रेस मर्यादा: ${X}.`,
          E.hasQuestion
            ? `महत्त्वाचा एक प्रश्न: ${E.targetTitle} तपासल्यास अस्पष्ट भाग ${Math.round(E.ifTrueU * 100)}% (${E.ifTrueVerdict}) होऊ शकतो.`
            : `उपलब्ध नसलेले पुरावे: ${u.missingEvidenceList[0] ?? "कोणताही प्रलंबित दस्तऐवज नाही"}.`,
          "सूचना: हे आउटपुट केवळ मानवी समीक्षेसाठी जोखीम निर्देशक आहेत; दोष सिद्ध करण्याचा पुरावा नाहीत.",
        ].join(`
`)
      : [
          `ACCOUNT: ${c.displayName} (${c.handle}) | Bank: ${c.bank} | Claimed Role: ${c.claimedRole}`,
          `BENCH RECOMMENDATION: ${S} | Prosecutor Risk: ${L.riskScore}/100 (ML: ${L.mlScore}/100)`,
          `MONEY-LEVEL DEFENCE: Total reviewed ${w} | Supported ${C} | Unexplained Share (U) = ${z} (${p.outcome})`,
          `CERTAIN TRACED RANGE: ${X}`,
          E.hasQuestion
            ? `THE "ONE QUESTION": ${E.questionText}`
            : `MISSING EVIDENCE: ${u.missingEvidenceList[0] ?? "None pending."}`,
          "SAFEGUARD NOTICE: Computed purely from transaction & corroboration records. Outputs are risk indicators for human review, never proof of wrongdoing.",
        ].join(`
`);
}
const Yu = ({ value: u, label: y, colorClass: c, strokeColor: L }) => {
  const x = 2 * Math.PI * 24,
    S = x * (1 - Math.max(0, Math.min(100, u)) / 100);
  return s.jsxs("div", {
    className: "relative w-16 h-16 flex items-center justify-center shrink-0",
    children: [
      s.jsxs("svg", {
        className: "w-16 h-16 -rotate-90",
        viewBox: "0 0 60 60",
        children: [
          s.jsx("circle", {
            cx: "30",
            cy: "30",
            r: 24,
            fill: "none",
            stroke: "rgba(148,163,184,0.16)",
            strokeWidth: "5",
          }),
          s.jsx("circle", {
            cx: "30",
            cy: "30",
            r: 24,
            fill: "none",
            stroke: L,
            strokeWidth: "5",
            strokeLinecap: "round",
            strokeDasharray: x,
            strokeDashoffset: S,
            style: { transition: "stroke-dashoffset 350ms ease" },
          }),
        ],
      }),
      s.jsx("div", {
        className: "absolute inset-0 flex flex-col items-center justify-center",
        children: s.jsx("span", {
          className: `text-sm font-bold font-mono leading-none ${c}`,
          children: y,
        }),
      }),
    ],
  });
};
const Xf = ({
  analyses: u,
  selectedAccountId: y,
  onSelectAccount: c,
  corroborations: L,
  onToggleCorroboration: p,
  auditLog: x,
}) => {
  const [S, E] = ke.useState("en"),
    [w, C] = ke.useState(!1),
    z = u.filter((k) => k.account.inDataset && k.account.id !== "ACC-VICTIM-01"),
    X = z.find((k) => k.account.id === y) ?? z[0];
  if (!X) return null;
  const {
      account: $,
      prosecutor: N,
      defence: j,
      traceRange: R,
      recursiveTrace: O,
      verdict: q,
      verdictReason: U,
      oneQuestion: V,
      evidenceLedger: F,
    } = X,
    T = L.filter((k) => k.accountId === $.id),
    K = x.filter((k) => k.accountId === $.id),
    D = Qf(X, S),
    ie =
      j.totalFlaggedValue > 0
        ? Math.round((j.supportedFlaggedValue / j.totalFlaggedValue) * 100)
        : 0,
    re = Math.round(j.unexplainedShare * 100),
    fe = () => {
      var k;
      ((k = navigator.clipboard) == null || k.writeText(D), C(!0), setTimeout(() => C(!1), 1800));
    },
    Ie = [
      { id: "ACC-CHIT-01", label: "Priya Chit-Fund (One Question)" },
      { id: "ACC-MULE-B", label: "Suresh Ent. (Camouflage Mule)" },
      { id: "ACC-FREELANCE-01", label: "Kavita Studio (Mixed Funds)" },
      { id: "ACC-MERCH-INNOCENT", label: "Metro Elec. (Innocent Shield)" },
      { id: "ACC-KIRANA-01", label: "Rajesh Kirana (Cleared)" },
      { id: "ACC-HOSTEL-01", label: "Ananya Hostel (VPN Noise)" },
    ];
  return s.jsxs("div", {
    className: "space-y-5",
    children: [
      s.jsxs("div", {
        className: "mc-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3",
        children: [
          s.jsxs("div", {
            className: "flex flex-wrap items-center gap-2",
            children: [
              s.jsx("span", {
                className: "text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1",
                children: "Quick Demo Cases:",
              }),
              Ie.map((k) =>
                s.jsx(
                  "button",
                  {
                    onClick: () => c(k.id),
                    className: `px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${$.id === k.id ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/50 shadow-sm shadow-emerald-950/40" : "bg-slate-950/70 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700"}`,
                    children: k.label,
                  },
                  k.id,
                ),
              ),
            ],
          }),
          s.jsx("select", {
            value: $.id,
            onChange: (k) => c(k.target.value),
            className:
              "bg-slate-950/90 border border-slate-700/80 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500/60",
            children: z.map((k) =>
              s.jsxs(
                "option",
                { value: k.account.id, children: [k.account.displayName, " (", k.verdict, ")"] },
                k.account.id,
              ),
            ),
          }),
        ],
      }),
      s.jsx("div", {
        className: "mc-card rounded-2xl p-5",
        children: s.jsxs("div", {
          className: "flex flex-wrap items-start justify-between gap-4",
          children: [
            s.jsxs("div", {
              children: [
                s.jsxs("div", {
                  className: "flex flex-wrap items-center gap-2",
                  children: [
                    s.jsx("span", {
                      className:
                        "text-xs font-mono px-2 py-0.5 rounded-md bg-slate-800/90 border border-slate-700/70 text-slate-200",
                      children: $.id,
                    }),
                    s.jsx("span", { className: "text-xs text-slate-400", children: $.scenarioTag }),
                  ],
                }),
                s.jsx("h2", {
                  className: "text-xl font-bold text-white mt-1.5 tracking-tight",
                  children: $.displayName,
                }),
                s.jsxs("p", {
                  className: "text-xs font-mono text-slate-400 mt-0.5",
                  children: [
                    $.handle,
                    " · ",
                    $.bank,
                    " · City: ",
                    $.registeredCity,
                    " · Age: ",
                    $.accountAgeDays,
                    "d · Claimed Role: ",
                    $.claimedRole,
                  ],
                }),
                s.jsx("p", {
                  className: "text-xs text-slate-300 mt-2.5 max-w-3xl leading-relaxed",
                  children: $.summaryContext,
                }),
              ],
            }),
            s.jsxs("div", {
              className: "flex flex-col items-end gap-2",
              children: [
                s.jsx("div", {
                  className: "text-[11px] uppercase tracking-wider text-slate-400",
                  children: "4. Bench Recommendation",
                }),
                s.jsx("div", {
                  className: `px-4 py-1.5 rounded-full text-sm font-bold border shadow-sm ${Sr(q)}`,
                  children: q,
                }),
                s.jsx("div", {
                  className: "text-xs text-slate-400 max-w-xs text-right leading-relaxed",
                  children: U,
                }),
              ],
            }),
          ],
        }),
      }),
      s.jsxs("div", {
        className: "mc-panel-oneq rounded-2xl p-5",
        children: [
          s.jsx("div", {
            className: "flex flex-wrap items-start justify-between gap-4",
            children: s.jsxs("div", {
              className: "space-y-1.5 max-w-3xl",
              children: [
                s.jsxs("div", {
                  className:
                    "inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300",
                  children: [
                    s.jsx(ic, { className: "w-4 h-4" }),
                    "Counterfactual “One Question” Triage + Live Appeal Replay",
                  ],
                }),
                s.jsx("p", {
                  className: "text-sm font-medium text-slate-100",
                  children: V.questionText,
                }),
                V.hasQuestion &&
                  s.jsxs("div", {
                    className: "flex flex-wrap gap-3 text-xs pt-1",
                    children: [
                      s.jsxs("span", {
                        className:
                          "px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300",
                        children: [
                          "Current U: ",
                          s.jsxs("strong", { children: [Math.round(V.currentU * 100), "%"] }),
                          " (",
                          V.currentVerdict,
                          ")",
                        ],
                      }),
                      s.jsxs("span", {
                        className:
                          "px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/40 text-emerald-300",
                        children: [
                          "If Verified: U = ",
                          s.jsxs("strong", { children: [Math.round(V.ifTrueU * 100), "%"] }),
                          " (",
                          V.ifTrueVerdict,
                          ")",
                        ],
                      }),
                      s.jsxs("span", {
                        className:
                          "px-2 py-0.5 rounded bg-rose-950/70 border border-rose-500/40 text-rose-300",
                        children: [
                          "If Unverified: U = ",
                          s.jsxs("strong", { children: [Math.round(V.ifFalseU * 100), "%"] }),
                          " (",
                          V.ifFalseVerdict,
                          ")",
                        ],
                      }),
                    ],
                  }),
              ],
            }),
          }),
          T.length > 0 &&
            s.jsxs("div", {
              className: "mt-4 pt-4 border-t border-amber-500/20",
              children: [
                s.jsx("div", {
                  className: "text-xs font-semibold text-slate-300 mb-2",
                  children: "Attach / Verify Account Holder Evidence (Live Appeal Replay):",
                }),
                s.jsx("div", {
                  className: "grid grid-cols-1 md:grid-cols-2 gap-3",
                  children: T.map((k) =>
                    s.jsxs(
                      "div",
                      {
                        className: `rounded-xl border p-3 flex items-start justify-between gap-3 ${k.contradictsClaim ? "border-rose-500/40 bg-rose-950/20" : k.currentlyVerified ? "border-emerald-500/40 bg-emerald-950/20" : "border-slate-700 bg-slate-950/70"}`,
                        children: [
                          s.jsxs("div", {
                            children: [
                              s.jsxs("div", {
                                className:
                                  "text-xs font-semibold text-slate-100 flex items-center gap-1.5",
                                children: [
                                  k.contradictsClaim
                                    ? s.jsx(Xu, { className: "w-3.5 h-3.5 text-rose-400 shrink-0" })
                                    : k.currentlyVerified
                                      ? s.jsx(_l, {
                                          className: "w-3.5 h-3.5 text-emerald-400 shrink-0",
                                        })
                                      : s.jsx(gf, {
                                          className: "w-3.5 h-3.5 text-amber-400 shrink-0",
                                        }),
                                  k.title,
                                ],
                              }),
                              s.jsx("p", {
                                className: "text-[11px] text-slate-400 mt-1",
                                children: k.description,
                              }),
                              s.jsxs("div", {
                                className: "text-[10px] font-mono text-slate-500 mt-1",
                                children: [
                                  "Supports Rs ",
                                  k.supportedAmount.toLocaleString("en-IN"),
                                  " ·",
                                  " ",
                                  k.provenance,
                                ],
                              }),
                            ],
                          }),
                          !k.contradictsClaim &&
                            s.jsx("button", {
                              onClick: () => p(k.id),
                              className: `shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${k.currentlyVerified ? "bg-slate-800 hover:bg-rose-600/80 text-slate-200" : "bg-emerald-600 hover:bg-emerald-500 text-white"}`,
                              children: k.currentlyVerified ? "Revoke Proof" : "Verify Proof",
                            }),
                        ],
                      },
                      k.id,
                    ),
                  ),
                }),
              ],
            }),
          K.length > 0 &&
            s.jsxs("div", {
              className: "mt-3 pt-3 border-t border-amber-500/20",
              children: [
                s.jsxs("div", {
                  className:
                    "flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 mb-1.5",
                  children: [
                    s.jsx(Ef, { className: "w-3.5 h-3.5 text-amber-400" }),
                    "Appeal Replay Audit Log",
                  ],
                }),
                s.jsx("div", {
                  className: "space-y-1",
                  children: K.map((k) =>
                    s.jsxs(
                      "div",
                      {
                        className:
                          "text-[11px] font-mono text-slate-300 bg-slate-950/60 px-2.5 py-1 rounded border border-slate-800",
                        children: [
                          "[",
                          k.timestamp,
                          "] ",
                          k.action,
                          " ",
                          k.corroborationId,
                          " → U:",
                          " ",
                          Math.round(k.beforeU * 100),
                          "% → ",
                          Math.round(k.afterU * 100),
                          "% | Verdict: ",
                          k.beforeVerdict,
                          " → ",
                          k.afterVerdict,
                        ],
                      },
                      k.id,
                    ),
                  ),
                }),
              ],
            }),
        ],
      }),
      s.jsxs("div", {
        className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
        children: [
          s.jsxs("div", {
            className: "mc-panel-prosecutor rounded-2xl p-5 space-y-4",
            children: [
              s.jsxs("div", {
                className: "flex items-center justify-between gap-3",
                children: [
                  s.jsxs("div", {
                    children: [
                      s.jsx("div", {
                        className:
                          "text-[11px] font-semibold uppercase tracking-wider text-rose-400",
                        children: "1. Prosecutor Engine",
                      }),
                      s.jsx("h3", {
                        className: "text-base font-semibold text-white",
                        children: "Why This Looks Suspicious",
                      }),
                      s.jsxs("div", {
                        className: "text-[11px] text-slate-400 mt-0.5 tabular-nums",
                        children: [
                          "ML Score: ",
                          N.mlScore,
                          "/100 · Rules:",
                          " ",
                          s.jsx("span", {
                            className: N.rulesFlagged
                              ? "text-rose-300 font-semibold"
                              : "text-emerald-300",
                            children: N.rulesFlagged ? "Flagged" : "Clean",
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsx(Yu, {
                    value: N.riskScore,
                    label: `${N.riskScore}`,
                    colorClass: "text-rose-300",
                    strokeColor:
                      N.riskScore >= 70 ? "#fb7185" : N.riskScore >= 45 ? "#fbbf24" : "#34d399",
                  }),
                ],
              }),
              s.jsxs("div", {
                children: [
                  s.jsx("div", {
                    className: "text-xs font-semibold text-slate-300 mb-1.5",
                    children: "Triggered Behavioural & Graph Rules",
                  }),
                  N.rulesTriggered.length > 0
                    ? s.jsx("ul", {
                        className: "space-y-1.5",
                        children: N.rulesTriggered.map((k, pe) =>
                          s.jsxs(
                            "li",
                            {
                              className:
                                "text-xs text-rose-200 bg-rose-950/35 border border-rose-500/25 rounded-xl px-3 py-2 flex items-start gap-2",
                              children: [
                                s.jsx(Vs, {
                                  className: "w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5",
                                }),
                                s.jsx("span", { children: k }),
                              ],
                            },
                            pe,
                          ),
                        ),
                      })
                    : s.jsx("div", {
                        className:
                          "text-xs text-slate-400 bg-slate-950/60 border border-slate-800 rounded-xl px-3 py-2",
                        children: "No threshold rule violations triggered.",
                      }),
                ],
              }),
              s.jsxs("div", {
                children: [
                  s.jsx("div", {
                    className: "text-xs font-semibold text-slate-300 mb-2",
                    children: "SHAP Feature Attributions (Directional Impact)",
                  }),
                  s.jsx("div", {
                    className: "space-y-2.5",
                    children: N.shapReasons.map((k) => {
                      const pe = Math.min(100, Math.round((Math.abs(k.impact) / 30) * 100));
                      return s.jsxs(
                        "div",
                        {
                          className:
                            "text-xs rounded-xl bg-slate-950/55 border border-slate-800/80 p-2.5",
                          children: [
                            s.jsxs("div", {
                              className: "flex items-center justify-between mb-1",
                              children: [
                                s.jsx("span", {
                                  className: "font-mono text-slate-200",
                                  children: k.feature,
                                }),
                                s.jsxs("span", {
                                  className: `font-mono font-semibold tabular-nums ${k.impact > 0 ? "text-rose-400" : "text-emerald-400"}`,
                                  children: [k.impact > 0 ? `+${k.impact}` : k.impact, " pts"],
                                }),
                              ],
                            }),
                            s.jsx("div", {
                              className:
                                "h-1.5 w-full rounded-full bg-slate-800/90 overflow-hidden mb-1",
                              children: s.jsx("div", {
                                className: `h-full rounded-full ${k.impact > 0 ? "bg-rose-500" : "bg-emerald-500"}`,
                                style: { width: `${pe}%` },
                              }),
                            }),
                            s.jsx("div", {
                              className: "text-[11px] text-slate-400",
                              children: k.detail,
                            }),
                          ],
                        },
                        k.feature,
                      );
                    }),
                  }),
                ],
              }),
            ],
          }),
          s.jsxs("div", {
            className: "mc-panel-defence rounded-2xl p-5 space-y-4",
            children: [
              s.jsxs("div", {
                className: "flex items-center justify-between gap-3",
                children: [
                  s.jsxs("div", {
                    children: [
                      s.jsx("div", {
                        className:
                          "text-[11px] font-semibold uppercase tracking-wider text-emerald-400",
                        children: "2. Money-Level Defence Engine",
                      }),
                      s.jsx("h3", {
                        className: "text-base font-semibold text-white",
                        children: "Explain the Money, Not the Whole Account",
                      }),
                      s.jsxs("div", {
                        className: "text-[11px] text-slate-400 mt-0.5",
                        children: [
                          "Status: ",
                          s.jsx("strong", { className: "text-slate-200", children: j.outcome }),
                        ],
                      }),
                    ],
                  }),
                  s.jsx(Yu, {
                    value: re,
                    label: `${re}%`,
                    colorClass:
                      re <= 5 ? "text-emerald-300" : re < 50 ? "text-amber-300" : "text-rose-300",
                    strokeColor: re <= 5 ? "#34d399" : re < 50 ? "#fbbf24" : "#fb7185",
                  }),
                ],
              }),
              s.jsxs("div", {
                className: "rounded-xl bg-slate-950/70 border border-slate-800 p-3 space-y-2",
                children: [
                  s.jsxs("div", {
                    className: "flex justify-between text-xs",
                    children: [
                      s.jsxs("span", {
                        className: "text-slate-400",
                        children: [
                          "Supported: Rs ",
                          j.supportedFlaggedValue.toLocaleString("en-IN"),
                          " (",
                          ie,
                          "%)",
                        ],
                      }),
                      s.jsxs("span", {
                        className: "text-slate-400",
                        children: [
                          "Total Under Review: Rs",
                          " ",
                          j.totalFlaggedValue.toLocaleString("en-IN"),
                        ],
                      }),
                    ],
                  }),
                  s.jsx("div", {
                    className: "h-3 w-full rounded-full bg-rose-500/40 overflow-hidden flex",
                    children: s.jsx("div", {
                      className: "bg-emerald-500 h-full transition-all duration-300",
                      style: { width: `${ie}%` },
                    }),
                  }),
                  s.jsxs("div", {
                    className: "text-[11px] text-slate-400 font-mono",
                    children: [
                      "U = 1 − (",
                      j.supportedFlaggedValue.toLocaleString("en-IN"),
                      " ÷",
                      " ",
                      j.totalFlaggedValue.toLocaleString("en-IN"),
                      ") =",
                      " ",
                      j.unexplainedShare.toFixed(2),
                    ],
                  }),
                ],
              }),
              j.antiSpoofWarnings.length > 0 &&
                s.jsxs("div", {
                  className: "rounded-xl border border-rose-500/40 bg-rose-950/25 p-3 space-y-1",
                  children: [
                    s.jsx("div", {
                      className: "text-xs font-semibold text-rose-300",
                      children: "Anti-Spoof Camouflage Guards Fired:",
                    }),
                    j.antiSpoofWarnings.map((k, pe) =>
                      s.jsxs(
                        "div",
                        { className: "text-xs text-rose-200", children: ["• ", k] },
                        pe,
                      ),
                    ),
                  ],
                }),
              s.jsxs("div", {
                children: [
                  s.jsx("div", {
                    className: "text-xs font-semibold text-slate-300 mb-1.5",
                    children: "Transaction-Level Pool Accounting (Coexisting Funds Separated)",
                  }),
                  s.jsx("div", {
                    className: "max-h-40 overflow-y-auto space-y-1.5 pr-1",
                    children: j.moneyPools.map((k, pe) =>
                      s.jsxs(
                        "div",
                        {
                          className:
                            "text-xs rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 flex items-start justify-between gap-2",
                          children: [
                            s.jsxs("div", {
                              children: [
                                s.jsx("div", {
                                  className: "font-mono text-slate-200",
                                  children: k.poolLabel,
                                }),
                                s.jsx("div", {
                                  className: "text-[11px] text-slate-400",
                                  children: k.reason,
                                }),
                              ],
                            }),
                            s.jsx("span", {
                              className: `shrink-0 px-2 py-0.5 rounded text-[10px] font-semibold ${k.status === "Supported" ? "bg-emerald-500/20 text-emerald-300" : k.status === "Contradicted" ? "bg-rose-500/20 text-rose-300" : "bg-amber-500/20 text-amber-300"}`,
                              children: k.status,
                            }),
                          ],
                        },
                        pe,
                      ),
                    ),
                  }),
                ],
              }),
              j.bestProfile &&
                s.jsxs("div", {
                  className: "rounded-xl border border-slate-800 bg-slate-950/60 p-3 space-y-2",
                  children: [
                    s.jsxs("div", {
                      className: "flex items-center justify-between text-xs",
                      children: [
                        s.jsxs("span", {
                          className: "font-semibold text-slate-200 flex items-center gap-1.5",
                          children: [
                            s.jsx(Bs, { className: "w-4 h-4 text-emerald-400" }),
                            "Best Innocent Profile Fit: ",
                            j.bestProfile.profile,
                          ],
                        }),
                        s.jsxs("span", {
                          className: "font-mono text-slate-300",
                          children: ["Fit ", j.bestProfile.fitScore, "/100"],
                        }),
                      ],
                    }),
                    s.jsx("div", {
                      className: "grid grid-cols-1 gap-1.5",
                      children: j.bestProfile.axisChecks.map((k) =>
                        s.jsxs(
                          "div",
                          {
                            className: "text-[11px] flex items-start gap-2 text-slate-300",
                            children: [
                              k.passed
                                ? s.jsx(_l, {
                                    className: "w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5",
                                  })
                                : s.jsx(Xu, {
                                    className: "w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5",
                                  }),
                              s.jsxs("div", {
                                children: [
                                  s.jsxs("span", {
                                    className: "font-semibold",
                                    children: [k.axis, ":"],
                                  }),
                                  " ",
                                  k.detail,
                                ],
                              }),
                            ],
                          },
                          k.axis,
                        ),
                      ),
                    }),
                  ],
                }),
            ],
          }),
        ],
      }),
      s.jsxs("div", {
        className: "grid grid-cols-1 lg:grid-cols-2 gap-5",
        children: [
          s.jsxs("div", {
            className: "mc-card rounded-2xl p-5 space-y-3",
            children: [
              s.jsxs("div", {
                className: "flex items-center gap-2",
                children: [
                  s.jsx(lc, { className: "w-4 h-4 text-sky-400" }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("div", {
                        className:
                          "text-[11px] font-semibold uppercase tracking-wider text-sky-400",
                        children: "3. Money Accountant (Honest Mixed-Funds Bounds)",
                      }),
                      s.jsx("h3", {
                        className: "text-base font-semibold text-slate-100",
                        children: "Tri-Accounting Certain Range & Suggested Lien",
                      }),
                    ],
                  }),
                ],
              }),
              R
                ? s.jsxs(s.Fragment, {
                    children: [
                      s.jsxs("div", {
                        className: "grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs",
                        children: [
                          s.jsxs("div", {
                            className: "rounded-lg bg-slate-950/70 border border-slate-800 p-2.5",
                            children: [
                              s.jsx("div", {
                                className: "text-slate-400 text-[10px]",
                                children: "Own Funds Before",
                              }),
                              s.jsxs("div", {
                                className: "font-mono font-semibold text-slate-100 mt-0.5",
                                children: ["Rs ", R.ownFundsBefore.toLocaleString("en-IN")],
                              }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "rounded-lg bg-slate-950/70 border border-slate-800 p-2.5",
                            children: [
                              s.jsx("div", {
                                className: "text-slate-400 text-[10px]",
                                children: "Victim Money In",
                              }),
                              s.jsxs("div", {
                                className: "font-mono font-semibold text-rose-300 mt-0.5",
                                children: ["Rs ", R.victimFundsIn.toLocaleString("en-IN")],
                              }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "rounded-lg bg-slate-950/70 border border-slate-800 p-2.5",
                            children: [
                              s.jsx("div", {
                                className: "text-slate-400 text-[10px]",
                                children: "Sent Onward",
                              }),
                              s.jsxs("div", {
                                className: "font-mono font-semibold text-slate-100 mt-0.5",
                                children: ["Rs ", R.totalOutflow.toLocaleString("en-IN")],
                              }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "rounded-lg bg-slate-950/70 border border-slate-800 p-2.5",
                            children: [
                              s.jsx("div", {
                                className: "text-slate-400 text-[10px]",
                                children: "Balance Left",
                              }),
                              s.jsxs("div", {
                                className: "font-mono font-semibold text-emerald-300 mt-0.5",
                                children: ["Rs ", R.remainingBalance.toLocaleString("en-IN")],
                              }),
                            ],
                          }),
                        ],
                      }),
                      s.jsxs("table", {
                        className:
                          "w-full text-xs text-left border border-slate-800 rounded-xl overflow-hidden",
                        children: [
                          s.jsx("thead", {
                            className: "bg-slate-950 text-slate-400 text-[11px]",
                            children: s.jsxs("tr", {
                              children: [
                                s.jsx("th", {
                                  className: "px-3 py-2",
                                  children: "Accounting View",
                                }),
                                s.jsx("th", {
                                  className: "px-3 py-2",
                                  children: "Victim Money Sent Onward",
                                }),
                                s.jsx("th", {
                                  className: "px-3 py-2",
                                  children: "Victim Money Still in Account",
                                }),
                              ],
                            }),
                          }),
                          s.jsxs("tbody", {
                            className: "divide-y divide-slate-800",
                            children: [
                              R.views.map((k) =>
                                s.jsxs(
                                  "tr",
                                  {
                                    className: "bg-slate-900/40",
                                    children: [
                                      s.jsx("td", {
                                        className: "px-3 py-2 text-slate-200",
                                        children: k.method,
                                      }),
                                      s.jsxs("td", {
                                        className: "px-3 py-2 font-mono text-slate-100",
                                        children: [
                                          "Rs ",
                                          k.victimSentOnward.toLocaleString("en-IN"),
                                        ],
                                      }),
                                      s.jsxs("td", {
                                        className: "px-3 py-2 font-mono text-slate-100",
                                        children: [
                                          "Rs ",
                                          k.victimStillInAccount.toLocaleString("en-IN"),
                                        ],
                                      }),
                                    ],
                                  },
                                  k.method,
                                ),
                              ),
                              s.jsxs("tr", {
                                className: "bg-sky-950/40 font-semibold",
                                children: [
                                  s.jsx("td", {
                                    className: "px-3 py-2 text-sky-300",
                                    children: "Certain Range",
                                  }),
                                  s.jsxs("td", {
                                    className: "px-3 py-2 font-mono text-sky-200",
                                    children: [
                                      "Rs ",
                                      R.certainRangeOnward[0].toLocaleString("en-IN"),
                                      " –",
                                      " ",
                                      R.certainRangeOnward[1].toLocaleString("en-IN"),
                                    ],
                                  }),
                                  s.jsxs("td", {
                                    className: "px-3 py-2 font-mono text-sky-200",
                                    children: [
                                      "Rs ",
                                      R.certainRangeInAccount[0].toLocaleString("en-IN"),
                                      " –",
                                      " ",
                                      R.certainRangeInAccount[1].toLocaleString("en-IN"),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className:
                          "rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3 text-xs text-emerald-200",
                        children: [
                          s.jsx("strong", { children: "Policy-Capped Lien Recommendation:" }),
                          " ",
                          R.lienPolicyNote,
                        ],
                      }),
                    ],
                  })
                : s.jsxs("div", {
                    className:
                      "rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400",
                    children: [
                      "No NCRP victim-complaint funds have been traced into this account. Suggested lien: ",
                      s.jsx("strong", { children: "Rs 0" }),
                      ".",
                    ],
                  }),
            ],
          }),
          s.jsxs("div", {
            className: "mc-card rounded-2xl p-5 space-y-3",
            children: [
              s.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  s.jsxs("div", {
                    className: "flex items-center gap-2",
                    children: [
                      s.jsx(Nf, { className: "w-4 h-4 text-violet-400" }),
                      s.jsxs("div", {
                        children: [
                          s.jsx("div", {
                            className:
                              "text-[11px] font-semibold uppercase tracking-wider text-violet-400",
                            children: "Bounded Recursive Investigation",
                          }),
                          s.jsx("h3", {
                            className: "text-base font-semibold text-slate-100",
                            children: "Evidence-Triggered Upstream & Onward Hops",
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("span", {
                    className: "text-xs font-mono text-slate-400",
                    children: ["Coverage: ", O.traceCoveragePct, "%"],
                  }),
                ],
              }),
              O.hops.length > 0
                ? s.jsx("div", {
                    className: "max-h-60 overflow-y-auto space-y-1.5 pr-1",
                    children: O.hops.map((k) =>
                      s.jsxs(
                        "div",
                        {
                          className: `rounded-lg border px-3 py-2 text-xs ${k.crossBankGap ? "border-amber-500/40 bg-amber-950/20" : "border-slate-800 bg-slate-950/60"}`,
                          children: [
                            s.jsxs("div", {
                              className: "flex items-center justify-between gap-2",
                              children: [
                                s.jsxs("span", {
                                  className: "font-mono text-slate-200",
                                  children: [
                                    "[",
                                    k.direction.toUpperCase(),
                                    "] ",
                                    k.fromId,
                                    " → ",
                                    k.toId,
                                  ],
                                }),
                                s.jsxs("span", {
                                  className: "font-mono font-semibold text-slate-100",
                                  children: ["Rs ", k.amount.toLocaleString("en-IN")],
                                }),
                              ],
                            }),
                            s.jsxs("div", {
                              className:
                                "flex flex-wrap items-center justify-between gap-2 mt-1 text-[11px]",
                              children: [
                                s.jsxs("span", {
                                  className: "text-violet-300",
                                  children: ["Trigger: ", k.trigger],
                                }),
                                s.jsxs("span", {
                                  className: "text-slate-500 font-mono",
                                  children: [
                                    k.txId,
                                    " · ",
                                    k.crossBankGap ? "CROSS-BANK DATA GAP" : "Confirmed",
                                  ],
                                }),
                              ],
                            }),
                            k.gapReason &&
                              s.jsxs("div", {
                                className: "text-[11px] text-amber-300 mt-1",
                                children: ["⚠ ", k.gapReason],
                              }),
                          ],
                        },
                        `${k.direction}-${k.txId}-${k.step}`,
                      ),
                    ),
                  })
                : s.jsx("div", {
                    className:
                      "rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400",
                    children:
                      "No expansion triggers fired beyond direct transactions (bounded search stopped cleanly to avoid pulling innocent accounts into unnecessary investigation).",
                  }),
            ],
          }),
        ],
      }),
      s.jsxs("div", {
        className: "grid grid-cols-1 lg:grid-cols-3 gap-5",
        children: [
          s.jsxs("div", {
            className: "lg:col-span-2 mc-card rounded-2xl p-5 space-y-3",
            children: [
              s.jsxs("div", {
                className: "flex items-center gap-2",
                children: [
                  s.jsx(Cf, { className: "w-4 h-4 text-emerald-400" }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("h3", {
                        className: "text-sm font-semibold text-slate-100",
                        children:
                          "Trustworthy Evidence Ledger (Facts vs. Supporting Signals vs. Data Gaps)",
                      }),
                      s.jsx("p", {
                        className: "text-xs text-slate-400",
                        children:
                          "Explicitly records provenance and what each IP/device/location signal CANNOT prove.",
                      }),
                    ],
                  }),
                ],
              }),
              s.jsx("div", {
                className: "max-h-64 overflow-y-auto space-y-2 pr-1",
                children: F.map((k) =>
                  s.jsxs(
                    "div",
                    {
                      className:
                        "rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs space-y-1",
                      children: [
                        s.jsxs("div", {
                          className: "flex items-center justify-between gap-2",
                          children: [
                            s.jsxs("span", {
                              className: "font-semibold text-slate-200",
                              children: ["[", k.category, "] ", k.title],
                            }),
                            s.jsx("span", {
                              className: `px-2 py-0.5 rounded text-[10px] font-semibold ${k.status === "Confirmed" ? "bg-emerald-500/20 text-emerald-300" : k.status === "Contradiction" ? "bg-rose-500/20 text-rose-300" : k.status === "Gap / Missing" ? "bg-amber-500/20 text-amber-300" : "bg-sky-500/20 text-sky-300"}`,
                              children: k.status,
                            }),
                          ],
                        }),
                        s.jsxs("div", {
                          className: "text-slate-300",
                          children: [
                            s.jsx("strong", {
                              className: "text-slate-400",
                              children: "What it tells us:",
                            }),
                            " ",
                            k.whatItTells,
                          ],
                        }),
                        s.jsxs("div", {
                          className: "text-slate-400",
                          children: [
                            s.jsx("strong", { children: "What it cannot prove:" }),
                            " ",
                            k.whatItCannotProve,
                          ],
                        }),
                        s.jsxs("div", {
                          className: "text-[10px] font-mono text-slate-500",
                          children: ["Provenance: ", k.provenance, " · ", k.timestamp],
                        }),
                      ],
                    },
                    k.id,
                  ),
                ),
              }),
            ],
          }),
          s.jsxs("div", {
            className: "mc-card rounded-2xl p-5 space-y-3 flex flex-col",
            children: [
              s.jsxs("div", {
                className: "flex items-center justify-between gap-2",
                children: [
                  s.jsxs("div", {
                    className: "flex items-center gap-1.5 text-sm font-semibold text-slate-100",
                    children: [
                      s.jsx(jf, { className: "w-4 h-4 text-emerald-400" }),
                      "Fact-Only Case Summary",
                    ],
                  }),
                  s.jsx("div", {
                    className: "flex gap-1",
                    children: ["en", "hi", "mr"].map((k) =>
                      s.jsx(
                        "button",
                        {
                          onClick: () => E(k),
                          className: `px-2 py-0.5 rounded text-[11px] font-semibold uppercase ${S === k ? "bg-emerald-500 text-slate-950" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`,
                          children: k === "en" ? "EN" : k === "hi" ? "हिन्दी" : "मराठी",
                        },
                        k,
                      ),
                    ),
                  }),
                ],
              }),
              s.jsx("pre", {
                className:
                  "flex-1 whitespace-pre-wrap text-xs leading-relaxed text-slate-200 bg-slate-950/80 border border-slate-800 rounded-xl p-3 font-sans",
                children: D,
              }),
              s.jsxs("button", {
                onClick: fe,
                className:
                  "w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 flex items-center justify-center gap-1.5 transition-colors",
                children: [
                  s.jsx(vf, { className: "w-3.5 h-3.5" }),
                  w ? "Copied Case Summary!" : "Copy Computed Case Summary",
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
};
const Kf = ({ plan: u, onOpenCase: y }) => {
  const [c, L] = ke.useState("precision");
  return s.jsxs("div", {
    className: "space-y-5",
    children: [
      s.jsxs("div", {
        className: "mc-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4",
        children: [
          s.jsxs("div", {
            children: [
              s.jsx("div", {
                className: "text-xs font-semibold uppercase tracking-wider text-emerald-400",
                children: "Collateral-Minimizing Lien & Freeze Planner",
              }),
              s.jsx("h2", {
                className: "text-lg font-bold text-white mt-0.5",
                children: "Hold Only What You Can Trace — Penalise Innocent Rupees Locked",
              }),
              s.jsx("p", {
                className: "text-xs text-slate-400 mt-1 max-w-2xl",
                children:
                  "Aligned with MHA SOP (2 Jan 2026) and Allahabad High Court guidance that a cybercrime lien should not exceed the disputed or traced amount. Legacy systems freeze 100% of every flagged account; MuleCourt caps holds at the pro-rata traced share and protects cleared look-alikes.",
              }),
            ],
          }),
          s.jsxs("div", {
            className: "flex rounded-xl border border-slate-700 bg-slate-950 p-1",
            children: [
              s.jsx("button", {
                onClick: () => L("precision"),
                className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${c === "precision" ? "bg-emerald-600 text-white" : "text-slate-400 hover:text-slate-200"}`,
                children: "MuleCourt Precision Lien",
              }),
              s.jsx("button", {
                onClick: () => L("legacy"),
                className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${c === "legacy" ? "bg-rose-600 text-white" : "text-slate-400 hover:text-slate-200"}`,
                children: "Legacy Full Freeze",
              }),
            ],
          }),
        ],
      }),
      s.jsxs("div", {
        className: "grid grid-cols-1 md:grid-cols-3 gap-4",
        children: [
          s.jsxs("div", {
            className: "mc-card mc-card-hover rounded-2xl p-4 relative overflow-hidden",
            children: [
              s.jsx("div", {
                className:
                  "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-rose-500/80 to-rose-400/20",
              }),
              s.jsxs("div", {
                className: "flex items-center justify-between text-xs text-rose-300 font-medium",
                children: [
                  s.jsx("span", { children: "Legacy Full-Freeze Lockup" }),
                  s.jsx(If, { className: "w-4 h-4" }),
                ],
              }),
              s.jsxs("div", {
                className: "mt-1.5 text-2xl font-bold font-mono tabular-nums text-rose-200",
                children: ["Rs ", u.legacyFullFreezeTotalLocked.toLocaleString("en-IN")],
              }),
              s.jsxs("div", {
                className: "text-xs text-slate-400 mt-1",
                children: [
                  "Includes",
                  " ",
                  s.jsxs("strong", {
                    className: "text-rose-300",
                    children: ["Rs ", u.legacyInnocentLocked.toLocaleString("en-IN")],
                  }),
                  " ",
                  "of innocent / look-alike funds locked",
                ],
              }),
            ],
          }),
          s.jsxs("div", {
            className: "mc-card mc-card-hover rounded-2xl p-4 relative overflow-hidden",
            children: [
              s.jsx("div", {
                className:
                  "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-emerald-500/80 to-emerald-400/20",
              }),
              s.jsxs("div", {
                className: "flex items-center justify-between text-xs text-emerald-300 font-medium",
                children: [
                  s.jsx("span", { children: "MuleCourt Precision Lien Total" }),
                  s.jsx(Bs, { className: "w-4 h-4" }),
                ],
              }),
              s.jsxs("div", {
                className: "mt-1.5 text-2xl font-bold font-mono tabular-nums text-emerald-200",
                children: ["Rs ", u.precisionTotalLien.toLocaleString("en-IN")],
              }),
              s.jsx("div", {
                className: "text-xs text-slate-400 mt-1",
                children: "Targeted holds only on traced / unexplained balances",
              }),
            ],
          }),
          s.jsxs("div", {
            className: "mc-card mc-card-hover rounded-2xl p-4 relative overflow-hidden",
            children: [
              s.jsx("div", {
                className:
                  "absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-sky-500/80 to-sky-400/20",
              }),
              s.jsxs("div", {
                className: "flex items-center justify-between text-xs text-sky-300 font-medium",
                children: [
                  s.jsx("span", { children: "Innocent Citizen Funds Protected" }),
                  s.jsx(Tf, { className: "w-4 h-4" }),
                ],
              }),
              s.jsxs("div", {
                className: "mt-1.5 text-2xl font-bold font-mono tabular-nums text-sky-200",
                children: ["Rs ", u.precisionInnocentSaved.toLocaleString("en-IN")],
              }),
              s.jsx("div", {
                className: "text-xs text-slate-400 mt-1",
                children: "Collateral harm avoided vs. blanket account freezes",
              }),
            ],
          }),
        ],
      }),
      s.jsxs("div", {
        className: "mc-card rounded-2xl p-4 space-y-2.5",
        children: [
          s.jsxs("div", {
            className: "flex flex-wrap items-center justify-between text-xs",
            children: [
              s.jsxs("span", {
                className: "font-semibold text-slate-200",
                children: [
                  "Collateral Lockup Comparison (Out of Rs ",
                  u.legacyFullFreezeTotalLocked.toLocaleString("en-IN"),
                  " Legacy Freeze)",
                ],
              }),
              s.jsxs("span", {
                className: "font-mono text-emerald-300 tabular-nums",
                children: [
                  u.legacyFullFreezeTotalLocked > 0
                    ? Math.round((u.precisionInnocentSaved / u.legacyFullFreezeTotalLocked) * 100)
                    : 0,
                  "% collateral capital unlocked",
                ],
              }),
            ],
          }),
          s.jsxs("div", {
            className:
              "h-3.5 w-full rounded-full bg-slate-950 border border-slate-800 overflow-hidden flex",
            children: [
              s.jsx("div", {
                className:
                  "bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-300",
                style: {
                  width: `${u.legacyFullFreezeTotalLocked > 0 ? Math.round((u.precisionTotalLien / u.legacyFullFreezeTotalLocked) * 100) : 0}%`,
                },
                title: "Targeted Precision Lien",
              }),
              s.jsx("div", {
                className: "bg-sky-500/35 h-full transition-all duration-300",
                style: {
                  width: `${u.legacyFullFreezeTotalLocked > 0 ? Math.round((u.precisionInnocentSaved / u.legacyFullFreezeTotalLocked) * 100) : 0}%`,
                },
                title: "Innocent Funds Protected",
              }),
            ],
          }),
          s.jsxs("div", {
            className: "flex flex-wrap gap-4 text-[11px] text-slate-400",
            children: [
              s.jsxs("span", {
                className: "inline-flex items-center gap-1.5",
                children: [
                  s.jsx("span", { className: "w-2.5 h-2.5 rounded-sm bg-emerald-500" }),
                  " Precision Lien Held",
                ],
              }),
              s.jsxs("span", {
                className: "inline-flex items-center gap-1.5",
                children: [
                  s.jsx("span", { className: "w-2.5 h-2.5 rounded-sm bg-sky-500/50" }),
                  " Innocent Funds Kept Accessible",
                ],
              }),
            ],
          }),
        ],
      }),
      s.jsxs("div", {
        className: "mc-card rounded-2xl overflow-hidden",
        children: [
          s.jsxs("div", {
            className: "px-5 py-3.5 border-b border-slate-800 flex items-center justify-between",
            children: [
              s.jsxs("h3", {
                className: "text-sm font-semibold text-slate-100",
                children: [
                  "Account-by-Account Hold Plan (",
                  c === "precision" ? "MuleCourt Precision Lien" : "Legacy Full Freeze",
                  ")",
                ],
              }),
              s.jsx("span", {
                className: "text-[11px] text-slate-400",
                children: "Recommendations only — human reviewer authorizes any lien",
              }),
            ],
          }),
          s.jsx("div", {
            className: "overflow-x-auto",
            children: s.jsxs("table", {
              className: "w-full text-left text-xs",
              children: [
                s.jsx("thead", {
                  className: "bg-slate-950/80 text-slate-400 uppercase text-[11px]",
                  children: s.jsxs("tr", {
                    children: [
                      s.jsx("th", { className: "px-4 py-3", children: "Account" }),
                      s.jsx("th", { className: "px-4 py-3", children: "Current Balance" }),
                      s.jsx("th", { className: "px-4 py-3", children: "Legacy Full Freeze" }),
                      s.jsx("th", { className: "px-4 py-3", children: "MuleCourt Lien" }),
                      s.jsx("th", { className: "px-4 py-3", children: "Innocent Funds Saved" }),
                      s.jsx("th", { className: "px-4 py-3", children: "Policy Rationale" }),
                    ],
                  }),
                }),
                s.jsx("tbody", {
                  className: "divide-y divide-slate-800/70",
                  children: u.items.map((p) => {
                    const x = c === "precision" ? p.precisionLien : p.fullFreezeLockup;
                    return s.jsxs(
                      "tr",
                      {
                        onClick: () => y(p.accountId),
                        className: "hover:bg-slate-800/40 cursor-pointer",
                        children: [
                          s.jsxs("td", {
                            className: "px-4 py-3",
                            children: [
                              s.jsx("div", {
                                className: "font-semibold text-slate-100",
                                children: p.accountName,
                              }),
                              s.jsx("div", {
                                className: "text-[10px] font-mono text-slate-400",
                                children: p.accountId,
                              }),
                            ],
                          }),
                          s.jsxs("td", {
                            className: "px-4 py-3 font-mono text-slate-300",
                            children: ["Rs ", p.currentBalance.toLocaleString("en-IN")],
                          }),
                          s.jsxs("td", {
                            className: "px-4 py-3 font-mono text-rose-300",
                            children: ["Rs ", p.fullFreezeLockup.toLocaleString("en-IN")],
                          }),
                          s.jsxs("td", {
                            className: "px-4 py-3 font-mono font-bold text-emerald-300",
                            children: ["Rs ", x.toLocaleString("en-IN")],
                          }),
                          s.jsxs("td", {
                            className: "px-4 py-3 font-mono text-sky-300",
                            children: ["Rs ", p.innocentFundsSaved.toLocaleString("en-IN")],
                          }),
                          s.jsx("td", {
                            className: "px-4 py-3 text-slate-300 max-w-md",
                            children: p.rationale,
                          }),
                        ],
                      },
                      p.accountId,
                    );
                  }),
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
};
function lt(u) {
  return u
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
function Yf(u, y) {
  const c = u.map(
      (p) => `    <node id="${lt(p.account.id)}">
      <data key="d_label">${lt(p.account.displayName)}</data>
      <data key="d_verdict">${lt(p.verdict)}</data>
      <data key="d_risk">${p.prosecutor.riskScore}</data>
      <data key="d_unexplained">${Math.round(p.defence.unexplainedShare * 100)}</data>
      <data key="d_indataset">${p.account.inDataset}</data>
    </node>`,
    ).join(`
`),
    L = y.map(
      (p) => `    <edge id="${lt(p.id)}" source="${lt(p.from)}" target="${lt(p.to)}">
      <data key="e_amount">${p.amount}</data>
      <data key="e_timestamp">${lt(p.timestamp)}</data>
      <data key="e_complaint">${p.isComplaintLinked}</data>
    </edge>`,
    ).join(`
`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<graphml xmlns="http://graphml.graphdrawing.org/xmlns">
  <key id="d_label" for="node" attr.name="label" attr.type="string"/>
  <key id="d_verdict" for="node" attr.name="verdict" attr.type="string"/>
  <key id="d_risk" for="node" attr.name="prosecutor_risk" attr.type="int"/>
  <key id="d_unexplained" for="node" attr.name="unexplained_pct" attr.type="int"/>
  <key id="d_indataset" for="node" attr.name="in_dataset" attr.type="boolean"/>
  <key id="e_amount" for="edge" attr.name="amount_inr" attr.type="double"/>
  <key id="e_timestamp" for="edge" attr.name="timestamp" attr.type="string"/>
  <key id="e_complaint" for="edge" attr.name="complaint_linked" attr.type="boolean"/>
  <graph id="MuleCourt_FZ2_Network" edgedefault="directed">
${c}
${L}
  </graph>
</graphml>`;
}
function qf(u, y) {
  const c = u.map(
      (p) => `      <node id="${lt(p.account.id)}" label="${lt(p.account.displayName)}">
        <attvalues>
          <attvalue for="0" value="${lt(p.verdict)}"/>
          <attvalue for="1" value="${p.prosecutor.riskScore}"/>
          <attvalue for="2" value="${Math.round(p.defence.unexplainedShare * 100)}"/>
        </attvalues>
      </node>`,
    ).join(`
`),
    L = y.map(
      (p) =>
        `      <edge id="${lt(p.id)}" source="${lt(p.from)}" target="${lt(p.to)}" weight="${p.amount}"/>`,
    ).join(`
`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<gexf xmlns="http://gexf.net/1.3" version="1.3">
  <meta lastmodifieddate="2026-12-16">
    <creator>MuleCourt FZ-2 Prototype</creator>
    <description>Synthetic transaction &amp; money-level defence graph</description>
  </meta>
  <graph mode="static" defaultedgetype="directed">
    <attributes class="node">
      <attribute id="0" title="verdict" type="string"/>
      <attribute id="1" title="prosecutor_risk" type="integer"/>
      <attribute id="2" title="unexplained_pct" type="integer"/>
    </attributes>
    <nodes>
${c}
    </nodes>
    <edges>
${L}
    </edges>
  </graph>
</gexf>`;
}
function Zf(u, y) {
  return JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      disclaimer:
        "Synthetic FZ-2 demonstration graph. Outputs are risk indicators for human review, never proof of wrongdoing.",
      nodes: u.map((c) => {
        var L;
        return {
          id: c.account.id,
          handle: c.account.handle,
          displayName: c.account.displayName,
          verdict: c.verdict,
          prosecutorRisk: c.prosecutor.riskScore,
          unexplainedShare: Number(c.defence.unexplainedShare.toFixed(4)),
          defenceOutcome: c.defence.outcome,
          suggestedLienInr: ((L = c.traceRange) == null ? void 0 : L.suggestedLien) ?? 0,
        };
      }),
      edges: y,
    },
    null,
    2,
  );
}
const _n = {
  "ACC-VICTIM-01": { x: 80, y: 170 },
  "ACC-MULE-A": { x: 255, y: 115 },
  "ACC-MULE-A2": { x: 255, y: 235 },
  "ACC-MULE-B": { x: 460, y: 170 },
  "ACC-MULE-C1": { x: 675, y: 95 },
  "ACC-MULE-C2": { x: 675, y: 230 },
  "ACC-MULE-D1": { x: 865, y: 170 },
  "ACC-MULE-E1": { x: 675, y: 345 },
  "EXT-BANK-GAP": { x: 1055, y: 170 },
  "ACC-MERCH-INNOCENT": { x: 460, y: 345 },
  "ACC-CHIT-01": { x: 130, y: 465 },
  "ACC-KIRANA-01": { x: 350, y: 465 },
  "ACC-FREELANCE-01": { x: 580, y: 465 },
  "ACC-RENT-01": { x: 800, y: 465 },
  "ACC-PAYOUT-01": { x: 1010, y: 465 },
  "ACC-HOSTEL-01": { x: 1010, y: 345 },
};
const qu = {
  "DEV-MULE-99": { x: 360, y: 55 },
  "DEV-MULE-102": { x: 565, y: 55 },
  "DEV-MULE-103": { x: 830, y: 300 },
};
function _s(u, y, c) {
  const L = new Blob([y], { type: c }),
    p = URL.createObjectURL(L),
    x = document.createElement("a");
  ((x.href = p), (x.download = u), x.click(), URL.revokeObjectURL(p));
}
const Jf = ({ analyses: u, transactions: y, devices: c, onOpenCase: L }) => {
  const p = ke.useMemo(
      () => [...y].sort((U, V) => Date.parse(U.timestamp) - Date.parse(V.timestamp)),
      [y],
    ),
    x = ke.useMemo(() => p.filter((U) => _n[U.from] && _n[U.to]), [p]),
    [S, E] = ke.useState(x.length),
    [w, C] = ke.useState(!1),
    [z, X] = ke.useState(!0),
    [$, N] = ke.useState("ACC-MULE-B");
  ke.useEffect(() => {
    if (!w) return;
    const U = setInterval(() => {
      E((V) => (V >= x.length ? (C(!1), V) : V + 1));
    }, 900);
    return () => clearInterval(U);
  }, [w, x.length]);
  const j = x.slice(0, S),
    R = S > 0 ? x[S - 1] : null,
    O = u.find((U) => U.account.id === $),
    q = (U) => {
      const V = u.find((F) => F.account.id === U);
      if (!V) return { fill: "#1e293b", stroke: "#64748b" };
      if (!V.account.inDataset) return { fill: "#451a03", stroke: "#f59e0b" };
      if (V.account.id === "ACC-VICTIM-01") return { fill: "#172554", stroke: "#60a5fa" };
      switch (V.verdict) {
        case "Urgent review":
          return { fill: "#4c0519", stroke: "#fb7185" };
        case "Review":
          return { fill: "#451a03", stroke: "#fbbf24" };
        case "Watch":
          return { fill: "#082f49", stroke: "#38bdf8" };
        case "Clear":
          return { fill: "#022c22", stroke: "#34d399" };
      }
    };
  return s.jsxs("div", {
    className: "space-y-5",
    children: [
      s.jsxs("div", {
        className: "mc-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4",
        children: [
          s.jsxs("div", {
            className: "flex flex-wrap items-center gap-2",
            children: [
              s.jsxs("button", {
                onClick: () => {
                  (S >= x.length && E(1), C((U) => !U));
                },
                className:
                  "px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors",
                children: [
                  w
                    ? s.jsx(Mf, { className: "w-3.5 h-3.5" })
                    : s.jsx(Af, { className: "w-3.5 h-3.5" }),
                  w ? "Pause Replay" : "Play Money Flow",
                ],
              }),
              s.jsxs("button", {
                onClick: () => {
                  (C(!1), E((U) => Math.min(x.length, U + 1)));
                },
                className:
                  "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1",
                children: [s.jsx(Pf, { className: "w-3.5 h-3.5" }), " Step"],
              }),
              s.jsxs("button", {
                onClick: () => {
                  (C(!1), E(1));
                },
                className:
                  "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1",
                children: [s.jsx(rc, { className: "w-3.5 h-3.5" }), " Reset to T=1"],
              }),
              s.jsxs("button", {
                onClick: () => X((U) => !U),
                className: `px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 ${z ? "bg-violet-500/20 border-violet-500/50 text-violet-300" : "bg-slate-950 border-slate-800 text-slate-400"}`,
                children: [
                  s.jsx(Df, { className: "w-3.5 h-3.5" }),
                  z ? "Hide Shared Devices" : "Show Shared Devices",
                ],
              }),
            ],
          }),
          s.jsxs("div", {
            className: "flex flex-wrap items-center gap-2",
            children: [
              s.jsx("span", {
                className: "text-xs text-slate-400 mr-1",
                children: "Export Graph:",
              }),
              s.jsxs("button", {
                onClick: () => _s("mulecourt-fz2-network.graphml", Yf(u, y), "application/xml"),
                className:
                  "px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1",
                children: [s.jsx(Ds, { className: "w-3 h-3" }), " GraphML"],
              }),
              s.jsxs("button", {
                onClick: () => _s("mulecourt-fz2-network.gexf", qf(u, y), "application/xml"),
                className:
                  "px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1",
                children: [s.jsx(Ds, { className: "w-3 h-3" }), " GEXF"],
              }),
              s.jsxs("button", {
                onClick: () => _s("mulecourt-fz2-network.json", Zf(u, y), "application/json"),
                className:
                  "px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1",
                children: [s.jsx(Ds, { className: "w-3 h-3" }), " JSON"],
              }),
            ],
          }),
        ],
      }),
      s.jsxs("div", {
        className: "mc-card rounded-2xl px-5 py-3.5 flex flex-wrap items-center gap-4",
        children: [
          s.jsxs("span", {
            className: "text-xs font-semibold text-slate-300 shrink-0 tabular-nums",
            children: ["Time-Slider (", S, "/", x.length, " events):"],
          }),
          s.jsx("input", {
            type: "range",
            min: 0,
            max: x.length,
            value: S,
            onChange: (U) => {
              (C(!1), E(Number(U.target.value)));
            },
            className: "flex-1 mc-slider cursor-pointer",
          }),
          s.jsx("div", {
            className: "text-xs font-mono text-emerald-300 shrink-0",
            children: R
              ? `${R.id}: ${R.from} -> ${R.to} (Rs ${R.amount.toLocaleString("en-IN")})`
              : "Initial state",
          }),
        ],
      }),
      s.jsxs("div", {
        className: "grid grid-cols-1 xl:grid-cols-4 gap-5",
        children: [
          s.jsx("div", {
            className: "xl:col-span-3 mc-card rounded-2xl p-3 overflow-x-auto",
            children: s.jsxs("svg", {
              viewBox: "0 0 1160 540",
              className: "w-full min-w-[780px] h-auto select-none",
              children: [
                s.jsxs("defs", {
                  children: [
                    s.jsx("marker", {
                      id: "arrow-normal",
                      viewBox: "0 0 10 10",
                      refX: "9",
                      refY: "5",
                      markerWidth: "6",
                      markerHeight: "6",
                      orient: "auto-start-reverse",
                      children: s.jsx("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: "#64748b" }),
                    }),
                    s.jsx("marker", {
                      id: "arrow-active",
                      viewBox: "0 0 10 10",
                      refX: "9",
                      refY: "5",
                      markerWidth: "6",
                      markerHeight: "6",
                      orient: "auto-start-reverse",
                      children: s.jsx("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: "#fb7185" }),
                    }),
                    s.jsx("marker", {
                      id: "arrow-gap",
                      viewBox: "0 0 10 10",
                      refX: "9",
                      refY: "5",
                      markerWidth: "6",
                      markerHeight: "6",
                      orient: "auto-start-reverse",
                      children: s.jsx("path", { d: "M 0 1 L 10 5 L 0 9 z", fill: "#f59e0b" }),
                    }),
                  ],
                }),
                s.jsx("rect", {
                  x: "20",
                  y: "18",
                  width: "1120",
                  height: "380",
                  rx: "14",
                  fill: "rgba(15,23,42,0.45)",
                  stroke: "rgba(51,65,85,0.5)",
                }),
                s.jsx("text", {
                  x: "36",
                  y: "40",
                  fill: "#94a3b8",
                  fontSize: "11",
                  fontWeight: "600",
                  children:
                    "TRACED MONEY FLOW & COORDINATED MULE RING (+ INNOCENT MERCHANT BOUNDARY)",
                }),
                s.jsx("rect", {
                  x: "20",
                  y: "410",
                  width: "1120",
                  height: "112",
                  rx: "14",
                  fill: "rgba(2,44,34,0.18)",
                  stroke: "rgba(16,185,129,0.25)",
                }),
                s.jsx("text", {
                  x: "36",
                  y: "432",
                  fill: "#6ee7b7",
                  fontSize: "11",
                  fontWeight: "600",
                  children:
                    "LOOK-ALIKE HONEST & MIXED-FUND ACCOUNTS IN DATASET (TESTED BY DEFENCE ENGINE)",
                }),
                z &&
                  c
                    .filter((U) => qu[U.id])
                    .map((U) => {
                      const V = qu[U.id];
                      return s.jsxs(
                        "g",
                        {
                          children: [
                            U.linkedAccountIds.map((F) => {
                              const T = _n[F];
                              return T
                                ? s.jsx(
                                    "line",
                                    {
                                      x1: V.x,
                                      y1: V.y,
                                      x2: T.x,
                                      y2: T.y,
                                      stroke: "#8b5cf6",
                                      strokeWidth: "1.5",
                                      strokeDasharray: "4 4",
                                      opacity: "0.7",
                                    },
                                    `${U.id}-${F}`,
                                  )
                                : null;
                            }),
                            s.jsx("rect", {
                              x: V.x - 58,
                              y: V.y - 16,
                              width: "116",
                              height: "32",
                              rx: "8",
                              fill: "#2e1065",
                              stroke: "#a78bfa",
                              strokeWidth: "1.5",
                            }),
                            s.jsx("text", {
                              x: V.x,
                              y: V.y - 2,
                              textAnchor: "middle",
                              fill: "#ede9fe",
                              fontSize: "10",
                              fontWeight: "700",
                              children: U.id,
                            }),
                            s.jsxs("text", {
                              x: V.x,
                              y: V.y + 10,
                              textAnchor: "middle",
                              fill: "#c4b5fd",
                              fontSize: "9",
                              children: [U.linkedAccountIds.length, " shared accts"],
                            }),
                          ],
                        },
                        U.id,
                      );
                    }),
                j.map((U, V) => {
                  const F = _n[U.from],
                    T = _n[U.to];
                  if (!F || !T) return null;
                  const K = V === j.length - 1,
                    D = U.from === "ACC-MULE-D1" && U.to === "ACC-MULE-C1",
                    ie = (F.x + T.x) / 2,
                    re = (F.y + T.y) / 2 + (D ? 45 : 0),
                    fe = T.x - F.x,
                    Ie = T.y - F.y,
                    k = Math.hypot(fe, Ie) || 1,
                    pe = 42,
                    Me = F.x + (fe / k) * pe,
                    Se = F.y + (Ie / k) * 24,
                    Ee = T.x - (fe / k) * pe,
                    me = T.y - (Ie / k) * 24,
                    b = U.crossBankGap
                      ? "#f59e0b"
                      : U.isComplaintLinked || K
                        ? "#fb7185"
                        : "#64748b",
                    Z = U.crossBankGap
                      ? "url(#arrow-gap)"
                      : U.isComplaintLinked || K
                        ? "url(#arrow-active)"
                        : "url(#arrow-normal)";
                  return s.jsxs(
                    "g",
                    {
                      children: [
                        D
                          ? s.jsx("path", {
                              d: `M ${Me} ${Se} Q ${ie} ${re + 45} ${Ee} ${me}`,
                              fill: "none",
                              stroke: b,
                              strokeWidth: K ? 3 : 2,
                              markerEnd: Z,
                            })
                          : s.jsx("line", {
                              x1: Me,
                              y1: Se,
                              x2: Ee,
                              y2: me,
                              stroke: b,
                              strokeWidth: K ? 3.2 : 2,
                              strokeDasharray: U.crossBankGap ? "6 4" : void 0,
                              markerEnd: Z,
                            }),
                        s.jsx("rect", {
                          x: ie - 30,
                          y: re - 10,
                          width: "60",
                          height: "18",
                          rx: "4",
                          fill: "#020617",
                          stroke: K ? "#fb7185" : "#334155",
                        }),
                        s.jsxs("text", {
                          x: ie,
                          y: re + 2,
                          textAnchor: "middle",
                          fill: K ? "#fda4af" : "#cbd5e1",
                          fontSize: "10",
                          fontFamily: "monospace",
                          children: [
                            "₹",
                            (U.amount / 1e3).toFixed(U.amount % 1e3 === 0 ? 0 : 1),
                            "k",
                          ],
                        }),
                      ],
                    },
                    U.id,
                  );
                }),
                Object.entries(_n).map(([U, V]) => {
                  const F = u.find((ie) => ie.account.id === U);
                  if (!F) return null;
                  const T = q(U),
                    K = U === $,
                    D = Math.round(F.defence.unexplainedShare * 100);
                  return s.jsxs(
                    "g",
                    {
                      onClick: () => N(U),
                      className: "cursor-pointer",
                      children: [
                        s.jsx("rect", {
                          x: V.x - 66,
                          y: V.y - 26,
                          width: "132",
                          height: "52",
                          rx: "10",
                          fill: T.fill,
                          stroke: K ? "#ffffff" : T.stroke,
                          strokeWidth: K ? 2.5 : 1.6,
                          strokeDasharray: F.account.inDataset ? void 0 : "5 3",
                        }),
                        s.jsx("text", {
                          x: V.x,
                          y: V.y - 7,
                          textAnchor: "middle",
                          fill: "#f8fafc",
                          fontSize: "10.5",
                          fontWeight: "700",
                          children: F.account.displayName.slice(0, 19),
                        }),
                        s.jsx("text", {
                          x: V.x,
                          y: V.y + 7,
                          textAnchor: "middle",
                          fill: "#cbd5e1",
                          fontSize: "9",
                          fontFamily: "monospace",
                          children: F.account.id,
                        }),
                        s.jsx("text", {
                          x: V.x,
                          y: V.y + 20,
                          textAnchor: "middle",
                          fill: "#94a3b8",
                          fontSize: "8.5",
                          children: F.account.inDataset
                            ? U === "ACC-VICTIM-01"
                              ? "Complainant"
                              : `${F.verdict} · U=${D}%`
                            : "CROSS-BANK GAP",
                        }),
                      ],
                    },
                    U,
                  );
                }),
              ],
            }),
          }),
          s.jsx("div", {
            className: "mc-card rounded-2xl p-4 flex flex-col justify-between space-y-4",
            children: O
              ? s.jsxs(s.Fragment, {
                  children: [
                    s.jsxs("div", {
                      className: "space-y-3",
                      children: [
                        s.jsxs("div", {
                          className: "flex items-center justify-between gap-2",
                          children: [
                            s.jsx("span", {
                              className: "text-xs font-mono text-slate-400",
                              children: O.account.id,
                            }),
                            s.jsx("span", {
                              className: `px-2 py-0.5 rounded-full text-[11px] font-semibold border ${Sr(O.verdict)}`,
                              children: O.verdict,
                            }),
                          ],
                        }),
                        s.jsxs("div", {
                          children: [
                            s.jsx("h4", {
                              className: "text-sm font-bold text-white",
                              children: O.account.displayName,
                            }),
                            s.jsx("p", {
                              className: "text-[11px] font-mono text-slate-400",
                              children: O.account.handle,
                            }),
                          ],
                        }),
                        s.jsx("p", {
                          className: "text-xs text-slate-300 leading-relaxed",
                          children: O.account.summaryContext,
                        }),
                        s.jsxs("div", {
                          className: "grid grid-cols-2 gap-2 text-xs",
                          children: [
                            s.jsxs("div", {
                              className: "rounded-lg bg-slate-950/70 border border-slate-800 p-2",
                              children: [
                                s.jsx("div", {
                                  className: "text-[10px] text-slate-400",
                                  children: "Prosecutor",
                                }),
                                s.jsxs("div", {
                                  className: "font-mono font-bold text-slate-100",
                                  children: [O.prosecutor.riskScore, "/100"],
                                }),
                              ],
                            }),
                            s.jsxs("div", {
                              className: "rounded-lg bg-slate-950/70 border border-slate-800 p-2",
                              children: [
                                s.jsx("div", {
                                  className: "text-[10px] text-slate-400",
                                  children: "Unexplained U",
                                }),
                                s.jsxs("div", {
                                  className: "font-mono font-bold text-slate-100",
                                  children: [Math.round(O.defence.unexplainedShare * 100), "%"],
                                }),
                              ],
                            }),
                          ],
                        }),
                        O.traceRange &&
                          s.jsxs("div", {
                            className:
                              "rounded-xl border border-sky-500/30 bg-sky-950/20 p-3 text-xs space-y-1",
                            children: [
                              s.jsx("div", {
                                className: "font-semibold text-sky-300",
                                children: "Certain Traced Range",
                              }),
                              s.jsxs("div", {
                                className: "text-slate-200 font-mono",
                                children: [
                                  "Onward: Rs",
                                  " ",
                                  O.traceRange.certainRangeOnward[0].toLocaleString("en-IN"),
                                  "–",
                                  O.traceRange.certainRangeOnward[1].toLocaleString("en-IN"),
                                ],
                              }),
                              s.jsxs("div", {
                                className: "text-emerald-300 font-mono",
                                children: [
                                  "Suggested Lien: Rs",
                                  " ",
                                  O.traceRange.suggestedLien.toLocaleString("en-IN"),
                                ],
                              }),
                            ],
                          }),
                      ],
                    }),
                    O.account.inDataset &&
                      O.account.id !== "ACC-VICTIM-01" &&
                      s.jsx("button", {
                        onClick: () => L(O.account.id),
                        className:
                          "w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors",
                        children: "Open Full Case Trial →",
                      }),
                  ],
                })
              : null,
          }),
        ],
      }),
    ],
  });
};
function np() {
  const [u, y] = ke.useState("queue"),
    [c, L] = ke.useState("ACC-CHIT-01"),
    [p, x] = ke.useState(() => Zu.map((q) => ({ ...q }))),
    [S, E] = ke.useState([]),
    [w, C] = ke.useState(!1),
    [RES, setRES] = ke.useState(window.INITIAL_RESULTS),
    _fx = ke.useEffect(() => {
      let live = !0;
      requestAnalysis(p).then((r) => {
        live && setRES(r);
      });
      return () => {
        live = !1;
      };
    }, [p]),
    z = RES.analyses,
    X = RES.freezePlan,
    $ = RES.metrics,
    N = (q) => {
      (L(q), y("trial"));
    },
    j = async (q) => {
      const U = p.find((D) => D.id === q);
      if (!U) return;
      const V = z.find((D) => D.account.id === U.accountId),
        F = p.map((D) => (D.id === q ? { ...D, currentlyVerified: !D.currentlyVerified } : D)),
        K = (await requestAnalysis(F)).analyses.find((D) => D.account.id === U.accountId);
      (x(F),
        V &&
          E((D) => [
            {
              id: `AUD-${Date.now()}`,
              timestamp: new Date().toLocaleTimeString("en-IN", { hour12: !1 }),
              accountId: U.accountId,
              corroborationId: q,
              action: U.currentlyVerified ? "REVOKED" : "VERIFIED",
              beforeU: V.defence.unexplainedShare,
              afterU: K.defence.unexplainedShare,
              beforeVerdict: V.verdict,
              afterVerdict: K.verdict,
            },
            ...D,
          ]));
    },
    R = () => {
      (x(Zu.map((q) => ({ ...q }))), E([]));
    },
    O = [
      { id: "queue", label: "Alert Queue & Look-Alikes", icon: Rf },
      { id: "trial", label: "Case Trial Bench", icon: Sf },
      { id: "graph", label: "Graph & Time-Slider", icon: wf },
      { id: "freeze", label: "Precision Freeze Planner", icon: _f },
      { id: "ablation", label: "Adversarial & Metrics Lab", icon: tc },
    ];
  return s.jsxs("div", {
    className: "min-h-screen text-slate-100 flex flex-col",
    children: [
      s.jsxs("header", {
        className:
          "border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-xl sticky top-0 z-30 shadow-[0_8px_30px_rgba(0,0,0,0.45)]",
        children: [
          s.jsxs("div", {
            className:
              "max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4",
            children: [
              s.jsxs("div", {
                className: "flex items-center gap-3.5",
                children: [
                  s.jsx("div", {
                    className:
                      "w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-950/80 ring-1 ring-white/20",
                    children: s.jsx(Lf, { className: "w-5 h-5 text-white" }),
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsxs("div", {
                        className: "flex items-center gap-2.5",
                        children: [
                          s.jsx("h1", {
                            className: "text-lg font-bold tracking-tight text-white",
                            children: "MuleCourt",
                          }),
                          s.jsxs("span", {
                            className:
                              "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-semibold uppercase tracking-wider text-emerald-300",
                            children: [
                              s.jsx("span", {
                                className: "w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse",
                              }),
                              "FZ-2 MuleTrace India",
                            ],
                          }),
                        ],
                      }),
                      s.jsx("p", {
                        className: "text-xs text-slate-400 mt-0.5",
                        children:
                          "“Detectors accuse. MuleCourt also defends, then holds only what it can trace.”",
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs("div", {
                className: "flex flex-wrap items-center gap-2",
                children: [
                  s.jsxs("button", {
                    onClick: () => C((q) => !q),
                    className: `px-3 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-all ${w ? "border-amber-500/40 bg-amber-500/15 text-amber-200" : "border-slate-700/80 bg-slate-900/80 hover:bg-slate-800 text-slate-300"}`,
                    children: [
                      w
                        ? s.jsx(yf, { className: "w-3.5 h-3.5 text-amber-400" })
                        : s.jsx(nc, { className: "w-3.5 h-3.5 text-slate-400" }),
                      w ? "Hide Eval Truth" : "Show Eval Truth",
                    ],
                  }),
                  s.jsxs("button", {
                    onClick: R,
                    className:
                      "px-3 py-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 hover:bg-slate-800 hover:border-emerald-500/40 text-xs font-medium text-slate-300 flex items-center gap-1.5 transition-all",
                    children: [
                      s.jsx(rc, { className: "w-3.5 h-3.5 text-emerald-400" }),
                      "Reset Appeal State",
                    ],
                  }),
                ],
              }),
            ],
          }),
          s.jsx("div", {
            className: "max-w-7xl mx-auto px-4 sm:px-6 pb-2.5",
            children: s.jsx("div", {
              className:
                "inline-flex overflow-x-auto max-w-full gap-1 p-1 rounded-2xl bg-slate-900/80 border border-slate-800/90",
              children: O.map((q) => {
                const U = q.icon,
                  V = u === q.id;
                return s.jsxs(
                  "button",
                  {
                    onClick: () => y(q.id),
                    className: `shrink-0 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${V ? "bg-gradient-to-r from-emerald-500/20 to-teal-500/15 text-emerald-200 border border-emerald-400/40 shadow-sm shadow-emerald-950/60" : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent"}`,
                    children: [
                      s.jsx(U, { className: `w-3.5 h-3.5 ${V ? "text-emerald-300" : ""}` }),
                      q.label,
                    ],
                  },
                  q.id,
                );
              }),
            }),
          }),
        ],
      }),
      s.jsxs(
        "main",
        {
          className: "mc-animate-in flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6",
          children: [
            u === "queue" &&
              s.jsx(Uf, { analyses: z, selectedAccountId: c, onSelectCase: N, showGroundTruth: w }),
            u === "trial" &&
              s.jsx(Xf, {
                analyses: z,
                selectedAccountId: c,
                onSelectAccount: L,
                corroborations: p,
                onToggleCorroboration: j,
                auditLog: S,
              }),
            u === "graph" &&
              s.jsx(Jf, { analyses: z, transactions: Us, devices: Os, onOpenCase: N }),
            u === "freeze" && s.jsx(Kf, { plan: X, onOpenCase: N }),
            u === "ablation" && s.jsx(Ff, { metrics: $, analyses: z, onOpenCase: N }),
          ],
        },
        u,
      ),
      s.jsx("footer", {
        className:
          "border-t border-slate-800/70 bg-slate-950/70 backdrop-blur py-3.5 px-4 text-center text-[11px] text-slate-500",
        children:
          "100% synthetic demonstration dataset · PaySim, IEEE-CIS & Elliptic are cited only as method benchmarks, not Indian UPI data · Outputs are risk indicators for human review, never proof of wrongdoing or legal advice.",
      }),
    ],
  });
}
