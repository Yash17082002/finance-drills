/* Daily content for the Finance Drills page. */
window.DAY = {
 "date": "Tuesday, 8 December 2026",
 "ticker": [
  "Nifty 25,921 · Sensex 84,478 (Mon close)",
  "S&P 500 7,223 (−1.0%) · Nasdaq 23,826 (−1.5%) · Repo 6.00% · USD/INR 92.72"
 ],
 "tracked": [
  "ather",
  "kajaria",
  "varmora",
  "teradyne",
  "tvs"
 ],
 "asof": "US close on Mon 7 Dec; Indian close on Mon 7 Dec; built at about 8 am IST on 8 Dec, before the Indian open. Sections 1–10 below were verified on 7 Dec and still stand.",
 "ib": [
  {
   "l": "Fundamentals",
   "q": "DSO 45 days, DIO 60 days, DPO 50 days. Cash conversion cycle?",
   "o": [
    "155 days",
    "55 days",
    "35 days",
    "65 days"
   ],
   "a": 1,
   "e": "CCC = DSO + DIO − DPO = 45 + 60 − 50 = 55 days: how long cash is tied up between paying suppliers and collecting from customers."
  },
  {
   "l": "Fundamentals",
   "q": "A company starts capitalising ₹50 of software development that it used to expense. This year's effect (before amortisation)?",
   "o": [
    "EBITDA falls, CFO rises",
    "EBITDA and CFO rise by 50; capex (CFI) rises by 50; total cash is unchanged before tax",
    "No effect at all",
    "Net income falls"
   ],
   "a": 1,
   "e": "The spend moves from opex to capex: EBITDA and CFO look better, investing outflow rises, and the cash spent is identical. That's why analysts check capitalisation policies when comparing EBITDA."
  },
  {
   "l": "Fundamentals",
   "q": "LTM revenue: FY (to March) revenue ₹1,000; H1 this year ₹550; H1 last year ₹500. LTM?",
   "o": [
    "₹1,000",
    "₹1,050",
    "₹1,550",
    "₹950"
   ],
   "a": 1,
   "e": "LTM = last full year + current YTD − prior-year YTD = 1,000 + 550 − 500 = 1,050. Comps should be on the same LTM or calendarised basis."
  },
  {
   "l": "Fundamentals",
   "q": "Sales rise 10% and EBIT rises 30%. Degree of operating leverage?",
   "o": [
    "0.33",
    "3.0",
    "1.3",
    "30"
   ],
   "a": 1,
   "e": "DOL = %ΔEBIT / %ΔSales = 30/10 = 3.0. High fixed costs magnify profit swings both ways (Corporate Finance primer, effect of fixed costs)."
  },
  {
   "l": "Fundamentals",
   "q": "Goodwill is impaired by ₹40 (assume NOT tax-deductible). Effect?",
   "o": [
    "NI −40, cash 0, goodwill −40, RE −40",
    "NI −30, cash +10",
    "NI 0",
    "Cash −40"
   ],
   "a": 0,
   "e": "With no tax benefit, NI falls by the full 40. It is non-cash, so CFO adds it back and cash is unchanged. BS: goodwill −40 = retained earnings −40."
  },
  {
   "l": "Fundamentals",
   "q": "Which is closest to cash profit for equity holders?",
   "o": [
    "EBITDA",
    "EBIT",
    "Levered free cash flow (CFO − capex, after interest and debt flows)",
    "Revenue"
   ],
   "a": 2,
   "e": "EBITDA ignores capex, working capital, interest and tax. Levered FCF is what's left for shareholders."
  },
  {
   "l": "Corporate finance",
   "q": "Project: −₹100 today, +₹60 in each of years 1 and 2. Discount rate 10%. NPV?",
   "o": [
    "+₹20",
    "+₹4.1",
    "−₹4.1",
    "+₹10"
   ],
   "a": 1,
   "e": "PV = 60/1.1 + 60/1.21 = 54.55 + 49.59 = 104.13, so NPV ≈ +4.1. Accept, since NPV > 0."
  },
  {
   "l": "Corporate finance",
   "q": "When can IRR mislead you when choosing between two mutually exclusive projects?",
   "o": [
    "Never",
    "When they differ in scale or timing of cash flows: pick the higher NPV",
    "Only when IRR is negative",
    "Only for one-year projects"
   ],
   "a": 1,
   "e": "IRR ignores scale and assumes reinvestment at the IRR. Non-conventional cash flows (signs flipping more than once) can also give multiple IRRs. NPV is the decision rule."
  },
  {
   "l": "Corporate finance",
   "q": "Payback period's main weakness?",
   "o": [
    "It uses discounting",
    "It ignores cash flows after the payback date (and, in simple form, the time value of money)",
    "It is hard to calculate",
    "It overstates risk"
   ],
   "a": 1,
   "e": "Discounted payback fixes the time-value issue but still ignores later cash flows. It remains a useful liquidity and risk check."
  },
  {
   "l": "Valuation basics",
   "q": "Next year's dividend ₹10, cost of equity 12%, growth 7%. Value per share (Gordon / DDM)?",
   "o": [
    "₹83",
    "₹143",
    "₹200",
    "₹100"
   ],
   "a": 2,
   "e": "P = D1 / (Ke − g) = 10 / 0.05 = ₹200. Very sensitive to the Ke − g spread."
  },
  {
   "l": "Valuation basics",
   "q": "Payout ratio 40%, Ke 12%, g 7%. Justified forward P/E?",
   "o": [
    "5.0x",
    "8.0x",
    "3.3x",
    "12x"
   ],
   "a": 1,
   "e": "Forward P/E = payout / (Ke − g) = 0.40 / 0.05 = 8x. Higher growth, lower risk or higher payout (at a given g) all raise the justified multiple."
  },
  {
   "l": "Valuation basics",
   "q": "Indian company: risk-free rate 7%, beta 1.1, mature-market ERP 5%, country risk premium 2% (applied fully). Cost of equity?",
   "o": [
    "12.5%",
    "14.7%",
    "12.7%",
    "15.5%"
   ],
   "a": 1,
   "e": "Ke = 7% + 1.1 × (5% + 2%) = 7% + 7.7% = 14.7% (the 'beta-scaled' CRP method). If you use a local-currency risk-free rate, country risk is partly already priced in, so don't double count."
  },
  {
   "l": "Valuation basics",
   "q": "Why use market values, not book values, for WACC weights?",
   "o": [
    "Book values are easier",
    "WACC is the return investors require today on what their claims are worth now",
    "Book values include goodwill",
    "Regulators require it"
   ],
   "a": 1,
   "e": "Investors' opportunity cost depends on current values. For debt, book is often an acceptable proxy if it trades near par."
  },
  {
   "l": "Valuation basics",
   "q": "Two identical companies, but A has much more debt. Which multiple is less distorted by the capital structure?",
   "o": [
    "P/E",
    "EV/EBITDA",
    "Dividend yield",
    "P/B"
   ],
   "a": 1,
   "e": "EV/EBITDA is capital-structure neutral (it is before interest and includes debt in EV). P/E is hit by interest costs and leverage-driven risk."
  },
  {
   "l": "Valuation basics",
   "q": "Stock P/E 30x, expected EPS growth 20%. PEG ratio?",
   "o": [
    "0.67",
    "1.5",
    "6.0",
    "600"
   ],
   "a": 1,
   "e": "PEG = P/E ÷ growth (in %) = 30/20 = 1.5. Below 1 is often called 'cheap for its growth'. It is a crude cross-check, not a valuation method."
  },
  {
   "l": "Valuation basics",
   "q": "A property earns NOI of ₹80 cr, market cap rate 8%. Value?",
   "o": [
    "₹640 cr",
    "₹1,000 cr",
    "₹800 cr",
    "₹1,250 cr"
   ],
   "a": 1,
   "e": "Value = NOI / cap rate = 80 / 0.08 = ₹1,000 cr. Real estate and REITs are often valued on NAV built from cap rates."
  },
  {
   "l": "Intermediate",
   "q": "Asset purchase versus share purchase. Which does a buyer usually prefer for tax, and why?",
   "o": [
    "Share purchase, for the step-up",
    "Asset purchase: it can step up asset values and get higher tax depreciation, and leave unwanted liabilities behind",
    "Neither",
    "Share purchase, because there are no liabilities"
   ],
   "a": 1,
   "e": "Sellers usually prefer share sales (simpler, often lower tax). In India the related concept is a 'slump sale' of an undertaking."
  },
  {
   "l": "Intermediate",
   "q": "In a takeover defence, what is a 'white knight'?",
   "o": [
    "A hostile bidder",
    "A friendlier acquirer the target invites to outbid the hostile bidder",
    "A poison pill",
    "A government regulator"
   ],
   "a": 1,
   "e": "Other defences include poison pills (shareholder rights plans), staggered boards and crown-jewel sales. A 'white squire' takes only a blocking stake."
  },
  {
   "l": "Intermediate",
   "q": "TVS Motor is demerging its consumer finance arm into a separately listed company, with TVS shareholders getting shares pro rata. This is best described as:",
   "o": [
    "A carve-out IPO",
    "A spin-off (demerger)",
    "A leveraged recap",
    "A split-off"
   ],
   "a": 1,
   "e": "Spin-off: existing shareholders get shares of the new entity pro rata, and no cash is raised. Carve-out: sell a stake to new investors via an IPO. Split-off: shareholders choose to swap parent shares for subsidiary shares."
  },
  {
   "l": "Intermediate",
   "q": "Why do acquirers often see a 'haircut' to the target's deferred revenue in purchase accounting (historically under US GAAP)?",
   "o": [
    "It is converted to debt",
    "It was restated to fair value (the cost to fulfil plus a margin), so post-deal recognised revenue was lower",
    "It is added to goodwill",
    "It is tax-free"
   ],
   "a": 1,
   "e": "Older US GAAP rules wrote down acquired deferred revenue, depressing post-deal revenue. ASU 2021-08 now largely removes the haircut for contract liabilities. It's a good example of how deal accounting affects reported numbers."
  },
  {
   "l": "Intermediate",
   "q": "What is a 'fairness opinion'?",
   "o": [
    "A legal guarantee of the price",
    "A bank's opinion that the deal price is fair, from a financial point of view, to a party's shareholders",
    "A regulatory approval",
    "A credit rating"
   ],
   "a": 1,
   "e": "Boards obtain one to support their fiduciary duty. It is not a recommendation to vote, and it is not a guarantee."
  },
  {
   "l": "Intermediate",
   "q": "Stapled financing in a sell-side auction means:",
   "o": [
    "The buyer's own loan",
    "A pre-arranged debt package offered by the seller's bank to all bidders",
    "Equity from the seller",
    "A break fee"
   ],
   "a": 1,
   "e": "It speeds up the process and sets a floor on leverage, but it raises conflict-of-interest questions for the sell-side bank."
  },
  {
   "l": "Advanced",
   "q": "Maintenance covenants versus incurrence covenants. Which is correct?",
   "o": [
    "Both are tested every quarter",
    "Maintenance covenants are tested regularly (e.g. leverage ≤ 4.5x each quarter); incurrence covenants are tested only when the borrower takes an action, like adding debt",
    "Incurrence covenants appear only in bank loans",
    "Neither appears in high-yield bonds"
   ],
   "a": 1,
   "e": "Leveraged loans traditionally carried maintenance covenants; high-yield bonds and 'cov-lite' loans rely on incurrence tests."
  },
  {
   "l": "Advanced",
   "q": "In a liquidation, what is the usual order of the payment waterfall?",
   "o": [
    "Equity, then senior debt",
    "Senior secured debt, then senior unsecured, then subordinated or mezzanine, then preferred, then common equity",
    "Mezzanine first",
    "Pro rata to all"
   ],
   "a": 1,
   "e": "Priority sets pricing: lower in the stack means more risk and a higher required return. Unitranche blends senior and junior debt into one instrument at one rate."
  },
  {
   "l": "Advanced",
   "q": "A fund has paid-in capital 100, distributions 60 and remaining NAV 90. TVPI and DPI?",
   "o": [
    "1.5x and 0.6x",
    "0.6x and 1.5x",
    "1.5x and 1.5x",
    "0.9x and 0.6x"
   ],
   "a": 0,
   "e": "TVPI = (distributions + NAV)/paid-in = 150/100 = 1.5x. DPI = distributions/paid-in = 0.6x, the realised part. LPs increasingly focus on DPI."
  },
  {
   "l": "Advanced",
   "q": "Why do PE fund returns show a 'J-curve'?",
   "o": [
    "Funds borrow heavily at first",
    "Early years carry fees and costs before investments are marked up or exited, so early IRRs are negative",
    "Regulation",
    "Currency effects"
   ],
   "a": 1,
   "e": "Returns turn positive as portfolio companies grow and exits happen. Subscription credit lines can flatten the early dip."
  },
  {
   "l": "Advanced",
   "q": "European (whole-fund) versus American (deal-by-deal) carry waterfall. Which is more LP-friendly?",
   "o": [
    "American",
    "European: the GP gets carry only after LPs get back all contributed capital plus the hurdle",
    "They are identical",
    "Neither has a hurdle"
   ],
   "a": 1,
   "e": "Deal-by-deal carry can pay the GP early on winners even if later deals lose, which is why clawback provisions exist."
  },
  {
   "l": "Advanced",
   "q": "What is a GP-led continuation vehicle?",
   "o": [
    "A new fund for new deals",
    "A new vehicle that buys one or more assets from the GP's existing fund, letting LPs cash out or roll over",
    "A type of bank loan",
    "An IPO"
   ],
   "a": 1,
   "e": "It lets the GP hold winners longer, with secondary buyers providing liquidity. Conflicts arise because the GP is on both sides, so fairness opinions are common."
  },
  {
   "l": "Advanced",
   "q": "In a SPAC, what protects public investors before a merger?",
   "o": [
    "A guaranteed IPO pop",
    "IPO money is held in a trust and investors can redeem shares for cash if they don't like the deal",
    "Sponsor shares are free for investors",
    "Government insurance"
   ],
   "a": 1,
   "e": "The sponsor's 'promote' (about 20% founder shares) causes dilution. High redemptions often force the SPAC to raise PIPE money (Advanced IB primer: SPAC, PIPE)."
  },
  {
   "l": "Advanced",
   "q": "A private credit fund lends to a mid-market LBO. The typical structure is:",
   "o": [
    "Fixed-rate bonds",
    "Floating-rate senior or unitranche loans (benchmark + spread), often with fees and tighter covenants than syndicated loans",
    "Common equity",
    "Convertible preferred only"
   ],
   "a": 1,
   "e": "Borrowers trade a higher spread for speed, certainty and flexibility (PE/VC primer: private credit is bespoke non-bank lending)."
  },
  {
   "l": "Advanced",
   "q": "Leveraged recapitalisation: a company borrows to pay a large special dividend or buy back shares. Main effect?",
   "o": [
    "Lowers risk",
    "Raises leverage and equity risk, can raise ROE and EPS, and returns cash to holders",
    "Creates goodwill",
    "Increases EBITDA"
   ],
   "a": 1,
   "e": "It is also a takeover defence and a way to lock in returns (like a dividend recap in PE). Watch the coverage and rating impact."
  },
  {
   "l": "Advanced",
   "q": "Debt-for-equity swap in a distressed restructuring. Who typically ends up owning the company?",
   "o": [
    "Original shareholders unchanged",
    "The fulcrum creditors (the class whose claim is only partly covered by value)",
    "Suppliers",
    "The government"
   ],
   "a": 1,
   "e": "Value breaks in the 'fulcrum' class: senior debt above it is repaid, juniors below it are wiped out, and the fulcrum class converts its claims into equity."
  },
  {
   "l": "Advanced",
   "q": "A golden parachute is:",
   "o": [
    "A covenant",
    "Large payments to executives if they lose their jobs after a change of control",
    "Insurance on debt",
    "A type of IPO"
   ],
   "a": 1,
   "e": "It can deter hostile bids by raising costs, but it is also justified as aligning management with accepting good offers."
  },
  {
   "l": "Advanced",
   "q": "Management fee 2% on committed capital of ₹1,000 cr for the 5-year investment period. Total fees in that period?",
   "o": [
    "₹20 cr",
    "₹100 cr",
    "₹200 cr",
    "₹10 cr"
   ],
   "a": 1,
   "e": "2% × 1,000 × 5 years = ₹100 cr. After the investment period fees usually step down or switch to invested capital, which is why fee drag hits early returns."
  },
  {
   "l": "Advanced",
   "q": "ROIC 15% and WACC 11%. A ₹100 cr project in the same business earns its ROIC forever. Roughly how much value does it add (EVA lens)?",
   "o": [
    "₹4 cr",
    "About ₹36 cr",
    "₹15 cr",
    "₹100 cr"
   ],
   "a": 1,
   "e": "Annual economic profit = (15% − 11%) × 100 = ₹4 cr. In perpetuity: 4 / 0.11 ≈ ₹36 cr of value creation."
  }
 ],
 "brief": {
  "title": "Overnight: Wall Street's AI and chip slide deepens as Nvidia and Tesla fall; the Fed meeting starts today",
  "lead": "Good morning. Here is what changed overnight and how it feeds into today's Indian session. US tech sold off hard, Asia's AI-heavy markets are under pressure, and the Fed starts its two-day meeting today with a hike expected. India's strong foreign inflows and low AI exposure have been its shield. Sections 1–10 below hold the full connected picture (verified on 7 December, still current).",
  "sections": [
   {
    "h": "Overnight and today (about 8 am IST, Tuesday 8 December)",
    "p": [
     "Wall Street closed lower on Monday. The Dow fell 340 points (−0.67%) to 50,420.61, the S&P 500 fell 1.02% to 7,222.54 and the Nasdaq fell 1.49% to 23,826.04. The Philadelphia semiconductor index lost 3.96% after a 6.40% drop on Friday. Nvidia fell 5.72% after delaying its quarterly filing, and Tesla fell 10.36% after ending merger talks with SpaceX. Prediction market Kalshi priced a 97% chance of a quarter-point Fed hike. [28][29]",
     "Why it matters for India: the AI trade unwinding is the same force that sent a record ₹1.54 lakh crore of foreign money into Indian stocks in November. On Monday, India rose (Sensex +0.81% to 84,478; Nifty +0.87% to 25,921; Nifty IT +4.6%) while Taiwan fell about 5%. Today is Nifty weekly expiry; analysts flag support at 25,800 and 25,700 and resistance at 26,000 and 26,200. [30]",
     "Oil: Brent rose about 1.4% to roughly $92.9 on Monday after a spate of tanker attacks off the UAE, including the Indian-flagged Desh Viraat, while IEA surplus warnings cap the upside. [33] Rupee: it closed at 92.725 on Monday (+0.26%). ING expects one more RBI hike, to a terminal 6.25%, while swaps price at least 50 bp more. [32]",
     "The week ahead: the FOMC meets 8–9 December, with the decision on Wednesday US time (early Thursday in India); a 25 bp hike to 4.00–4.25% is expected. US November CPI comes on Thursday 10 December. Broadcom also reports this week, the next read on AI chip demand and so on Teradyne. [31]"
    ]
   },
   {
    "h": "1. The global shock: oil and the Iran war",
    "p": [
     "Start with energy, because everything else follows from it. The US and Israel launched strikes on Iran on 28 February 2026. Iran warned ships away from the Strait of Hormuz and declared it closed on 4 March, and Brent crossed $100 a barrel on 8 March, peaking at roughly $126. An interim deal signed in June collapsed in July, attacks on shipping hit their highest level in October, and on 20 November the US tightened its blockade of Iran. There is no lasting ceasefire. [1]",
     "Today Brent trades around $92–93 a barrel and WTI around $84–85, after fresh tanker attacks off the UAE coast. That is below autumn highs above $105, but well above pre-war levels. [2] For India, which imports most of its crude, this is the single most important external variable. The Indian crude basket averaged $119.91 in October, a 14-year high. [5]"
    ]
   },
   {
    "h": "2. The US: the Fed has turned from cuts to hikes",
    "p": [
     "High energy prices, new tariff proposals and the AI capex boom have pushed US inflation back up. October PCE inflation was 3.8% headline and 3.3% core, a three-year high. [3][4]",
     "So the Fed, now chaired by Kevin Warsh (in office since May 2026), reversed course. After three cuts in late 2025 took rates to 3.50–3.75%, the FOMC hiked by 25 bp on 16 September 2026 to 3.75–4.00%, its first hike since July 2023, and held in October. The 8–9 December meeting is expected to deliver another 25 bp hike to 4.00–4.25%; CME FedWatch priced about 99% odds as of 26 November. [3][4]",
     "But the data just turned messy. Friday's November jobs report showed payrolls falling by 6,000 against expectations of roughly +90,000, with September and October revised down by a combined 78,000. Unemployment was 4.0% and wage growth slowed to 3.0% year on year. [6] That is the classic stagflation dilemma: inflation near 4% while hiring stalls.",
     "Markets reacted on Friday: the US 10-year yield fell about 5 bp to roughly 5.0%, the S&P 500 fell 1.47% to 7,297, the Nasdaq fell 2.37% and the Dow fell 0.77%. The dollar index was 104.94. [7]"
    ]
   },
   {
    "h": "3. Global yields: the low-rate anchors are gone",
    "p": [
     "Global bond yields set the floor for emerging markets. The US 10-year is near 5%, the German 10-year Bund is about 3.22% [8], and Japan's 10-year JGB crossed 3% in September for the first time since 1996. [9] Japan used to anchor global rates near zero. Now every major market pays more, so Indian bonds have to stay attractive against a much higher global floor."
    ]
   },
   {
    "h": "4. The AI trade cracks, and India benefits",
    "p": [
     "The second global theme is a sell-off in AI-linked stocks. On Friday US chip-equipment names fell 6–8% (Teradyne fell 8%). [16] Today Asian markets fell again on AI concerns: Taiwan's index lost 2,077 points to 38,886 and the Nikkei lost 317 points to 59,627. [10]",
     "Money leaving AI-heavy markets has come to India. Foreign portfolio investors bought a record ₹1.54 lakh crore of Indian equities in November (through 27 November), beating the previous monthly record of ₹60,358 crore from November 2020. That followed outflows of about ₹35,000 crore in both September and October. Buying was led by banks, telecom, FMCG and IT. [11] One report puts FII buying at ₹12,733 crore in the first four days of December [12], though exchange data show FIIs were small net sellers (₹456 crore) on Friday 4 December. [13]"
    ]
   },
   {
    "h": "5. Indian equities today",
    "p": [
     "Indian stocks closed higher for a second straight day. The Sensex rose 681 points to 84,478.13 (+0.81%) and the Nifty 50 rose 222 points to 25,921.20 (+0.86%). [10][12][13]",
     "IT led: the Nifty IT index jumped 1,520 points to 34,444, a 10-month high. Tech Mahindra rose 5.5%, HCL Tech 5.0%, TCS 4.5% and Infosys 4.3%. Kotak Bank, Trent, Asian Paints, ICICI Bank and Reliance were the main laggards. [10] The Sensex is now about 1.3% below its 52-week high of 85,583.50. [12]"
    ]
   },
   {
    "h": "6. RBI: a bigger-than-expected 50 bp hike",
    "p": [
     "India has its own inflation problem. October CPI inflation was 6.09%, above the RBI's 6% upper tolerance band (September was 5.54%). Food inflation was 8.94%, and core inflation has risen to 4.5% from 3.7% at the start of the year. [14]",
     "So on 4 December the MPC, under Governor Sanjay Malhotra, raised the repo rate by 50 bp to 6.00%. Markets had expected 25 bp. The vote was unanimous and the stance stays 'calibrated tightening'. This follows a 25 bp hike on 7 October (5.25% to 5.50%), after a 2025 easing cycle that took the repo from 6.50% down to 5.25%. [14][15]",
     "The corridor now: Standing Deposit Facility (the floor) 5.75%, repo 6.00%, Marginal Standing Facility and Bank Rate 6.25%. The old fixed reverse repo is 3.35%, but it is largely dormant because the SDF is now the effective floor. CRR is unchanged at 3%, and SLR is 18%. [15][17] To ease tight liquidity (from GST outflows and the RBI's own dollar sales), the RBI cut the daily CRR maintenance requirement from 99% to 90% of the requirement from 1 December. [17]",
     "The RBI raised its FY27 GDP forecast to 7.5% (from 7.1%) and its FY27 CPI forecast to 5.3%, with Q3 at 6.3% and Q4 at 6.1%. It also opened a 'Single Access Route' letting FPIs buy corporate bonds without investment limits. [14][15]"
    ]
   },
   {
    "h": "7. Growth is strong, which gives the RBI room to tighten",
    "p": [
     "Real GDP grew 7.9% in July–September (Q2 FY27), up from 7.8% the previous quarter and above the RBI's projection of 7.2%. Manufacturing grew 9.3%. [18] Strong growth is why the RBI can prioritise inflation without much fear of choking the economy."
    ]
   },
   {
    "h": "8. Bonds, the rupee and reserves",
    "p": [
     "The Indian 10-year G-sec yield is about 7.31%. The larger hike signalled more tightening, which pushed yields up. Foreign buying of index-eligible (FAR) bonds of about $1.06 billion in November is helping to cap them. [19] The India–US 10-year spread is now only about 2.3 percentage points.",
     "The rupee closed at 92.72 per dollar today, up about 25–31 paise (sources differ slightly), helped by a weaker dollar after the soft US jobs data and by FPI inflows. [10][12] In November it was Asia's best-performing currency, closing near 92.99. [11]",
     "Forex reserves were $699.39 billion in the week ended 27 November, down $1.51 billion. Foreign currency assets rose to $585.05 billion, while gold reserves fell $3.33 billion to $91.19 billion on lower valuations. [20]"
    ]
   },
   {
    "h": "9. Trade: oil drives the deficit, and the US deal is close",
    "p": [
     "October's merchandise trade deficit was $39.88 billion, a 12-month high. Imports hit a record $89.35 billion (+16.5%), driven by crude imports of $22.82 billion (+54%). Exports jumped 45% to $49.47 billion, helped by petroleum product exports. Services added an estimated $19.79 billion surplus. April–October FY27 merchandise deficit: $218.15 billion. ICRA estimates the FY27 current account deficit at about 0.9% of GDP. [5]",
     "India–US trade talks concluded another round in New Delhi on 2 December, focused on a first tranche of the bilateral trade agreement. The MEA says talks are at an 'advanced stage'. Reports say a deal could lock US tariffs on Indian goods at 17%, versus up to 25% without one; that figure comes from one report, so treat it as unconfirmed. [21] The US remains India's top export destination ($8.72 billion in October, +39%). [5]"
    ]
   },
   {
    "h": "10. How it all connects",
    "p": [
     "Oil is the root. High crude widens India's import bill and trade deficit, pressures the rupee and feeds inflation. That inflation forced the RBI to hike, which lifts bond yields and hurts rate-sensitive sectors like banks, autos and real estate.",
     "In the US, the same oil shock plus tariffs keeps inflation near 4%, so the Fed is hiking even as jobs stall. Higher US yields normally pull money out of emerging markets and weaken the rupee.",
     "What broke that pattern in November is the AI rotation. Global investors cut exposure to AI-heavy Taiwan, Korea and US tech, and India, which is short on AI hardware but strong on domestic growth (7.9% GDP), became the destination. That inflow supported the rupee and equities and is why the RBI could be aggressive on rates without a currency crisis.",
     "To sum up: Fed 3.75–4.00% heading to 4.00–4.25% this week; US 10-year near 5%; Brent near $93; RBI repo 6.00% after a 50 bp hike; CPI 6.09%; GDP 7.9%; rupee about 92.7; reserves about $699 billion; Sensex 84,478 and Nifty 25,921. The key risks to watch are the Fed decision on 9 December (US time), India's November CPI print in mid-December, and any escalation around Hormuz. Any jump in oil cascades straight into the rupee, bond yields and the RBI's next move."
    ]
   }
  ],
  "facts": [
   [
    "RBI repo rate",
    "6.00%",
    "+50 bp on 4 Dec 2026"
   ],
   [
    "SDF / MSF",
    "5.75% / 6.25%",
    "Corridor ±25 bp"
   ],
   [
    "CRR / SLR",
    "3% / 18%",
    "Daily CRR maintenance 90% from 1 Dec"
   ],
   [
    "India CPI (Oct)",
    "6.09%",
    "Above 6% upper band"
   ],
   [
    "India GDP (Q2 FY27)",
    "7.9%",
    "FY27 RBI forecast 7.5%"
   ],
   [
    "USD/INR",
    "92.72",
    "Close, 7 Dec"
   ],
   [
    "Forex reserves",
    "$699.39 bn",
    "Week to 27 Nov"
   ],
   [
    "India 10Y G-sec",
    "~7.31%",
    "7 Dec"
   ],
   [
    "Fed funds",
    "3.75–4.00%",
    "Decision 8–9 Dec; +25 bp expected"
   ],
   [
    "US 10Y",
    "~5.0%",
    "Close, 4 Dec"
   ],
   [
    "Brent",
    "~$92.9",
    "+1.4% on 7 Dec (tanker attacks)"
   ],
   [
    "Sensex / Nifty",
    "84,478 / 25,921",
    "Close, 7 Dec"
   ],
   [
    "Next big events",
    "Fed 9 Dec · CPI 10 Dec",
    "US dates"
   ],
   [
    "S&P 500 / Nasdaq (Mon close)",
    "7,223 / 23,826",
    "−1.02% / −1.49%"
   ]
  ],
  "repoPath": [
   [
    "Jan 2025",
    6.5
   ],
   [
    "Feb 2025",
    6.25
   ],
   [
    "Apr 2025",
    6
   ],
   [
    "Jun 2025",
    5.5
   ],
   [
    "Dec 2025",
    5.25
   ],
   [
    "Oct 2026",
    5.5
   ],
   [
    "Dec 2026",
    6
   ]
  ],
  "fedPath": [
   [
    "Late 2025",
    3.625
   ],
   [
    "Sep 2026",
    3.875
   ],
   [
    "Dec 2026 (exp.)",
    4.125
   ]
  ],
  "sources": [
   [
    "Wikipedia: 2026 Strait of Hormuz crisis",
    "https://en.wikipedia.org/wiki/2026_Strait_of_Hormuz_crisis"
   ],
   [
    "Polyester Time: Brent near $93, 7 Dec 2026",
    "https://www.polyestertime.com/us-iran-war-oil-prices-brent-93/"
   ],
   [
    "FinFlash: Fed rate timeline 2025–2026",
    "https://www.finflashapp.com/trending/fed-rate-hike-december-2026-timeline"
   ],
   [
    "The National: Is the Fed behind the curve? (7 Dec 2026)",
    "https://www.thenationalnews.com/business/economy/2026/12/07/is-the-us-federal-reserve-behind-the-curve/"
   ],
   [
    "Business Standard: October trade data (13 Nov 2026)",
    "https://www.business-standard.com/economy/news/india-s-trade-deficit-at-12-month-high-as-october-imports-hit-record-126111300926_1.html"
   ],
   [
    "BLS: Employment Situation, November 2026",
    "https://www.bls.gov/news.release/empsit.nr0.htm"
   ],
   [
    "Globicus: Markets on 4 Dec 2026",
    "https://globicus.com/daily-markets-2026-12-04/"
   ],
   [
    "Trading Economics: Germany 10Y",
    "https://tradingeconomics.com/germany/government-bond-yield"
   ],
   [
    "Samuel & Co: Japan 10Y hits 3% (1 Sep 2026)",
    "https://www.samuelandcotrading.com/japan-10-year-yield-3-percent-gilts-sterling-ftse/"
   ],
   [
    "Business Today: Closing bell, 7 Dec 2026",
    "https://www.businesstoday.in/markets/stocks/story/bt-closing-bell-sensex-rises-681-pts-nifty-closes-above-25900-it-shares-lead-gainers-571664-2026-12-07"
   ],
   [
    "Deccan Herald: Record FPI buying in November",
    "https://www.deccanherald.com/business/fpis-make-record-rs-154-lakh-crore-investment-in-indian-equities-in-november-4235203"
   ],
   [
    "The Week: Tech stocks lead Sensex, Nifty (7 Dec 2026)",
    "https://www.theweek.in/news/biz-tech/2026/12/07/indian-stock-markets-close-higher-led-by-tech-stocks.html"
   ],
   [
    "Trade Brains: Market live, 7 Dec 2026",
    "https://tradebrains.in/indian-markets/sensex-nifty-50-stock-market-live-updates-today-7-december-gift-nifty-signals-muted-start-rbi-rate-hike-and-fed-policy-in-focus-12872462"
   ],
   [
    "Finnovate: Why RBI hiked 50 bp",
    "https://www.finnovate.in/learn/blog/rbi-repo-rate-hike-december-2026"
   ],
   [
    "TaxGuru: RBI policy, December 2026",
    "https://taxguru.in/chartered-accountant/rbi-monetary-policy-december-2026-repo-rate-raised-6-percent-key-regulatory-measures.html"
   ],
   [
    "GuruFocus: Teradyne falls 8% (4 Dec 2026)",
    "https://www.gurufocus.com/news/9240461/teradyne-ter-stock-falls-8-as-chip-stocks-sell-off-on-friday"
   ],
   [
    "NewsBytes: RBI lowers daily CRR to 90%",
    "https://www.newsbytesapp.com/news/business/rbi-lowers-daily-crr-to-90-starting-december-1-2026/tldr"
   ],
   [
    "Business Today: Q2 FY27 GDP 7.9%",
    "https://www.businesstoday.in/india/story/indias-real-gdp-rises-7-9-to-rs81-39-lakh-crore-in-q2-fy27-as-capital-formation-jumps-10-4-570307-2026-11-30"
   ],
   [
    "Trading Economics: India 10Y",
    "https://tradingeconomics.com/india/government-bond-yield"
   ],
   [
    "Deccan Herald: Forex reserves $699.39 bn",
    "https://www.deccanherald.com/business/economy/indias-forex-reserves-fall-below-700-billion-after-151-billion-drop-4242106"
   ],
   [
    "NationPress: India–US talks end, 17% tariff in focus",
    "https://www.nationpress.com/business/india-us-trade-talks-end-17percent-tariff-at-stake"
   ],
   [
    "MarketScreener (Reuters): Nasdaq falls 1% at open, 7 Dec 2026",
    "https://www.marketscreener.com/news/nasdaq-falls-1-at-open-as-ai-jitters-linger-tesla-drops-ce7851d3dd8aff2d"
   ],
   [
    "HDFC Sky: Brent rises 1.4% to $92.9 (7 Dec 2026)",
    "https://hdfcsky.com/news/brent-crude-oil-price-today-december-7-2026-brent-rises-1-4percent-to-92-9-wti-at-84-3-supply-concerns-us-economic-outlook-in-focus"
   ],
   [
    "Business Recorder (Reuters): Rupee rises on softer dollar (7 Dec 2026)",
    "https://www.brecorder.com/news/40452450/indian-rupee-rises-on-softer-dollar-indian-stocks-shrug-off-ai-jitters"
   ],
   [
    "TipRanks: Markets turn to Fed decision, CPI (7 Dec 2026)",
    "https://www.tipranks.com/news/stock-market-today-dec-7-markets-turn-to-feds-interest-rate-decision-cpi-report"
   ],
   [
    "Yahoo Finance live: 7 Dec 2026",
    "https://finance.yahoo.com/markets/live/stock-market-today-monday-december-7-dow-sp-500-nasdaq-092820982.html"
   ],
   [
    "Sahi: Ather to host investor meeting on 9 Dec",
    "https://www.sahi.com/news/ather-energy-to-host-investor-meeting-in-bengaluru-on-december-9"
   ],
   [
    "The Library Estate (AP): US closing report, 7 Dec 2026",
    "https://thelibraryestate.com/united-states-markets-closing-report-nasdaq-falls-1-5-as-tesla-and-chipmakers-slide-ahead-of-the-fed-dec-7-2026/"
   ],
   [
    "NBC Palm Springs: Wall Street closes lower, 7 Dec 2026",
    "https://www.nbcpalmsprings.com/business-finance-and-tech/2026/12/07/wall-street-closes-lower-as-dow-sp-500-and-nasdaq-decline"
   ],
   [
    "The Open Press: Stock market today, 8 Dec 2026",
    "https://theopenpress.in/article/stock-market-today-8-december-2026"
   ],
   [
    "TipRanks: Fed decision and CPI dates",
    "https://www.tipranks.com/news/stock-market-today-dec-7-markets-turn-to-feds-interest-rate-decision-cpi-report"
   ],
   [
    "Business Recorder (Reuters): Rupee rises; ING view on RBI",
    "https://www.brecorder.com/news/40452450/indian-rupee-rises-on-softer-dollar-indian-stocks-shrug-off-ai-jitters"
   ],
   [
    "HDFC Sky: Brent +1.4% on tanker attacks (7 Dec)",
    "https://hdfcsky.com/news/brent-crude-oil-price-today-december-7-2026-brent-rises-1-4percent-to-92-9-wti-at-84-3-supply-concerns-us-economic-outlook-in-focus"
   ]
  ]
 },
 "mk": [
  {
   "q": "How did the S&P 500 and Nasdaq close on Monday 7 December 2026?",
   "o": [
    "Both up about 1%",
    "S&P −1.02% to 7,222.54; Nasdaq −1.49% to 23,826.04",
    "S&P −5%, Nasdaq −8%",
    "Flat"
   ],
   "a": 1,
   "e": "The Dow fell 0.67% to 50,420.61. Tech and chips led the decline ahead of the Fed (AP)."
  },
  {
   "q": "What hit Nvidia shares on 7 December?",
   "o": [
    "A stock split",
    "A delayed quarterly filing; the stock fell 5.72%",
    "Record earnings",
    "An antitrust fine"
   ],
   "a": 1,
   "e": "Nvidia, the S&P 500's heaviest weight, fell 5.72%. The semiconductor index fell 3.96% after a 6.40% drop on Friday."
  },
  {
   "q": "Why did Tesla fall about 10% on 7 December?",
   "o": [
    "Weak deliveries",
    "It ended merger talks with SpaceX after failing to agree on terms, including valuation",
    "A recall",
    "A CEO change"
   ],
   "a": 1,
   "e": "Per a company filing, the special committees couldn't agree. A good M&A interview hook: why related-party mergers need independent committees and fairness opinions."
  },
  {
   "q": "How did India's market behave versus Asia on 7 December, and why?",
   "o": [
    "Fell more than Asia",
    "Rose (Nifty +0.87%) while Taiwan fell about 5%, helped by low AI exposure and FPI inflows",
    "Was closed",
    "Moved in line with Taiwan"
   ],
   "a": 1,
   "e": "Nifty IT rose 4.6% as money rotated. Taiwan's TSMC-heavy index was hit by the Nvidia-linked selling."
  },
  {
   "q": "What is the market pricing for this week's Fed decision?",
   "o": [
    "A 25 bp cut",
    "A 25 bp hike to 4.00–4.25% (Kalshi about 97%)",
    "A 100 bp hike",
    "A pause"
   ],
   "a": 1,
   "e": "The meeting runs 8–9 December, with the decision on Wednesday US time. US CPI follows on Thursday 10 December."
  },
  {
   "q": "Which index level is the Nifty's near-term support zone, per analysts this morning?",
   "o": [
    "24,000–24,500",
    "25,700–25,800",
    "27,000",
    "26,500"
   ],
   "a": 1,
   "e": "Support 25,800/25,700; resistance 26,000/26,200. Today is the weekly Nifty expiry."
  },
  {
   "q": "The semiconductor sell-off links most directly to which of your pitch stocks?",
   "o": [
    "Kajaria",
    "Teradyne",
    "Varmora",
    "Ather"
   ],
   "a": 1,
   "e": "Teradyne sells chip test equipment, so its stock trades with AI and semiconductor sentiment. It fell 8% on Friday."
  },
  {
   "q": "What is ING's view on the RBI after the 4 December hike?",
   "o": [
    "Cuts in 2027",
    "One more 25 bp hike to a terminal 6.25%",
    "Two more 50 bp hikes",
    "Hold forever at 6.00%"
   ],
   "a": 1,
   "e": "Swaps are more hawkish, pricing at least 50 bp more. Watch India's November CPI in mid-December."
  },
  {
   "q": "If the Fed hikes and US yields stay near 5%, what is the textbook pressure on India?",
   "o": [
    "Rupee strengthens",
    "FPI outflows and a weaker rupee, as the rate gap narrows",
    "Lower Indian yields",
    "Higher Indian exports to the US automatically"
   ],
   "a": 1,
   "e": "November broke the pattern because of the AI rotation. If that rotation fades, the textbook link reasserts itself."
  },
  {
   "q": "What is the India 10-year minus US 10-year spread, approximately?",
   "o": [
    "5 points",
    "About 2.3 points (7.31% vs about 5.0%)",
    "Negative",
    "About 0.5 points"
   ],
   "a": 1,
   "e": "A narrow spread makes Indian bonds less attractive on a pure carry basis; FAR-eligible bond inflows were about $1.06 bn in November."
  },
  {
   "q": "Brent is near $93. Which force is capping it?",
   "o": [
    "The war ending",
    "IEA warning of a possible Q4 surplus, Gulf loadings near 80% of pre-war, and Saudi price cuts",
    "OPEC+ quitting",
    "US output collapsing"
   ],
   "a": 1,
   "e": "Tanker attacks push oil up, while supply recovery and demand worries push it down."
  },
  {
   "q": "Which statement about the RBI corridor is correct?",
   "o": [
    "SDF 5.75% is the floor, MSF 6.25% the ceiling, repo 6.00%",
    "Reverse repo 3.35% is the floor",
    "MSF is below repo",
    "CRR is 6%"
   ],
   "a": 0,
   "e": "CRR is 3% and SLR 18%. The fixed reverse repo still exists at 3.35% but is not the operative floor."
  }
 ],
 "stocks": [
  {
   "id": "ather",
   "aliases": [
    "ATHERENERG",
    "Ather",
    "EV",
    "electric scooter"
   ],
   "name": "Ather Energy",
   "tag": "Auto / EV two-wheelers · NSE: ATHERENERG",
   "color": "#4da3ff",
   "industry": "India sold 26.6 lakh EVs in FY26 (8.62% of auto sales). Two-wheelers are 55% of EV volumes, and the national target is 80% EV penetration in 2W/3W by 2030 (EV primer, 2026). E-scooter registrations were about 6 lakh in Q2 FY27 (+82% YoY), above 11% of all scooter sales. November 2026 E2W registrations were 223,556 units (Vahan).",
   "share": [
    [
     "TVS Motor",
     26.24
    ],
    [
     "Bajaj Auto",
     23.41
    ],
    [
     "Ather Energy",
     14.65
    ],
    [
     "Hero MotoCorp (Vida)",
     12.53
    ],
    [
     "Greaves Electric",
     5.67
    ],
    [
     "Ola Electric",
     3.92
    ]
   ],
   "shareNote": "E2W registration share, November 2026 (Vahan, via Entrackr).",
   "news": [
    "Tomorrow (9 Dec): Nomura hosts a physical investor and analyst group meeting with Ather in Bengaluru (public information only).",
    "Q2 FY27 (reported 26 Oct 2026): first-ever net profit of ₹1.26 cr against a ₹154 cr loss a year earlier.",
    "Revenue ₹1,464 cr (+63% YoY); wholesale volumes 93,211 (+42%); registrations 92,589 (+60%).",
    "Market share slipped to 15.1% in Q2 from 17.2% a year ago, and to 14.65% in November: demand is ahead of capacity.",
    "AURIC (Maharashtra) plant Phase 1 due in Q4 FY27 with 42,000 units/month, taking total capacity to about 77,000/month.",
    "Stock more than tripled in a year: about ₹1,822 in late November (all-time high ₹1,840 on 4 Nov), market cap about ₹72,300 cr."
   ],
   "pitch": [
    "What it does: a Bengaluru-based premium electric scooter and motorcycle maker. It designs its own vehicles, battery packs and software (AtherStack), runs the Ather Grid fast-charging network, and manufactures in Hosur. Products include the Rizta family scooter and the 450 performance series. It listed in May 2025.",
    "Financials: FY26 revenue ₹3,672 cr. Q2 FY27 revenue ₹1,464 cr (+63%), reported EBITDA ₹74 cr (4.9%), but about ₹63 cr of that is other income, so operating EBITDA is only about 0.8%. Adjusted gross margin is 24% (+160 bp) and ASP is ₹1.64 lakh. Non-vehicle revenue (software, accessories, services) is 15%.",
    "Why it beats rivals: the highest ASPs and gross margins among EV pure-plays, a software and accessories attach rate legacy OEMs lack, and an owned charging network. Pure-play rival Ola Electric has collapsed to under 4% share and is loss-making. Be honest on valuation: about 7.6x FY28E EV/Sales and about 161x FY28E P/E (analyst estimates), against TVS at about 55x P/E. The pitch must rest on growth and margin runway.",
    "Long-term trend: EV penetration in 2W is structurally rising, and the oil shock (Indian crude basket near $120 in October) makes running costs of petrol scooters worse. Pre-orders of about 1.8 lakh (+108%) and unmet demand of 18,000–20,000 units a month show the constraint is supply, not demand.",
    "Next 5–10 years: capacity more than doubles with AURIC; dealer expansion from Q4 FY27; lower-cost platforms widen the market. One analyst projects volumes of 8.5 lakh and a 10% EBITDA margin by FY29E. Key risks: share loss to TVS/Bajaj, subsidy cuts, commodity costs and execution of the AURIC ramp."
   ],
   "src": [
    [
     "Investing.com: Ather Q2 FY27",
     "https://in.investing.com/news/stock-market-news/ather-energy-q2-fy27-slides-first-profit-amid-product-expansion-93CH-5653985"
    ],
    [
     "Equity Essence: Ather Q2 FY27 analysis (estimates)",
     "https://equityessenceindia.substack.com/p/ather-energy-q2-fy27-first-profit"
    ],
    [
     "Entrackr: November 2026 E2W sales",
     "https://entrackr.com/news/ola-electric-drops-out-of-top-five-in-november-ev-sales-12855187"
    ],
    [
     "Sahi: Ather investor meeting on 9 Dec",
     "https://www.sahi.com/news/ather-energy-to-host-investor-meeting-in-bengaluru-on-december-9"
    ]
   ]
  },
  {
   "id": "kajaria",
   "aliases": [
    "KAJARIACER",
    "Kajaria",
    "tiles"
   ],
   "name": "Kajaria Ceramics",
   "tag": "Building materials / tiles · NSE: KAJARIACER",
   "color": "#ffd400",
   "industry": "Management sizes the Indian tile market at about ₹60,000 cr: about ₹48,000 cr domestic and about ₹12,000 cr of Morbi exports. The industry grows about 5–6% in volume. The West Asia war doubled gas costs for Morbi (about ₹48 to ₹86–88 per SCM), and 40–50% of Morbi's 400–500 plants are not operating. That hands share to organised players with better plant economics.",
   "share": null,
   "news": [
    "Q2 FY27 (26 Oct 2026): revenue ₹1,468 cr (+24%), tiles ₹1,291 cr (+23%), tile volume +10%.",
    "EBITDA margin 19.51% (vs 17.94%); PAT ₹190 cr (vs ₹133 cr).",
    "Kajaria raised prices about 12–13% while Morbi raised 35–40% cumulatively since February, narrowing the price gap from about 40% to 20–25%.",
    "Own capacity about 88 MSM going to about 110 MSM; Srikalahasti expansion raised to 12.5 MSM by June 2027.",
    "Guidance: double-digit volume growth for the next two quarters; exit margins around 19.5%."
   ],
   "pitch": [
    "What it does: India's largest ceramic and vitrified tile maker, with bathware (sanitaryware and faucets) and adhesives. It has about 1,800 dealers, about 450 of them exclusive.",
    "Financials: FY26 total income ₹4,830 cr, EPS ₹30.48, RoNW 15.89% (IPO peer table, Sept 2026). Q2 FY27 revenue ₹1,468 cr with a 19.5% EBITDA margin and ₹190 cr PAT. Borrowings are small (about ₹178 cr, mostly working-capital loans at JVs).",
    "Why it beats rivals: brand, distribution and scale give it pricing power; higher margins and RoE than Somany, Orient Bell, Asian Granito or Varmora. The Morbi gas shock is a structural share-gain opportunity: industry grows 5–6%, Kajaria grew 10%.",
    "Long-term trend: housing and real-estate cycles, rising per-capita tile consumption, the shift to premium large-format GVT and the formalisation of an unorganised industry.",
    "Next 5–10 years: capacity to about 110 MSM, less reliance on outsourced Morbi supply, and bathware margins approaching tile margins. Risks: real-estate slowdown, a gas price spike, and Morbi capacity returning if gas costs ease."
   ],
   "src": [
    [
     "GuruFocus: Kajaria Q2 FY27 call highlights",
     "https://www.gurufocus.com/news/9142211/kajaria-ceramics-ltd-bom500233-q2-2027-earnings-call-highlights-24-revenue-surge-margin-expansion-and-market-share-gains-amid-morbi-disruption"
    ],
    [
     "IPO Watch: Varmora IPO peer table",
     "https://ipowatch.in/varmora-granito-ipo/"
    ]
   ]
  },
  {
   "id": "varmora",
   "aliases": [
    "VARMORA",
    "Varmora Granito",
    "tiles"
   ],
   "name": "Varmora Granito",
   "tag": "Building materials / tiles · listed 29 Sep 2026",
   "color": "#ffd400",
   "industry": "Same industry as Kajaria: about a ₹60,000 cr tile market, about 5–6% volume growth, with Morbi under gas-cost stress. Varmora is a Morbi-based player, so it felt the shock directly. Plants were shut from early March to mid-April, then it passed costs on with 18–19% price hikes.",
   "share": null,
   "news": [
    "IPO: ₹708 cr at ₹148 (₹320 cr fresh, ₹388 cr OFS), subscribed 1.60x; listed at ₹155 on NSE (+4.7%).",
    "Q2 FY27 (20 Oct 2026): revenue ₹399 cr (+9% YoY, +27% QoQ), EBITDA ₹68.3 cr (17.0% margin, +226 bp), PAT ₹44 cr (+206%).",
    "H1 FY27 revenue ₹714 cr (+3.3%), PAT ₹53.7 cr. GVT and technical products are 87% of H1 revenue.",
    "₹245 cr of IPO money earmarked for debt repayment, which cuts interest costs.",
    "New plant (Allemby Ceramics, Tezpur, Assam) started production: the first major tile plant in Northeast India."
   ],
   "pitch": [
    "What it does: a Morbi (Gujarat) tile maker with nine plants, focused on glazed vitrified tiles (GVT), PVT and technical products. It has 309 exclusive outlets and 2,000+ multi-brand outlets across 949 cities, and is growing bathware and adhesives.",
    "Financials: FY26 total income ₹1,562.5 cr, EBITDA ₹221.6 cr (14.2%), PAT ₹55.1 cr, RoE 6.8%, borrowings ₹358 cr pre-IPO. At the IPO price it was about 48x FY26 EPS (my calculation: ₹148 ÷ ₹3.08).",
    "Why it can beat rivals: a turnaround and deleveraging story. Margins are already recovering (17% in Q2) and debt repayment lifts PAT further. Its premium GVT mix and the new Northeast plant (my read: a freight advantage in an under-served region) differentiate it. Versus Kajaria it is smaller, lower-RoE and more Morbi-exposed, so the pitch is upside from improvement rather than quality.",
    "Long-term trend: the same housing, premiumisation and formalisation tailwinds as Kajaria, with the Morbi shake-out favouring stronger, listed Morbi players.",
    "Next 5–10 years: margin normalisation towards mid-to-high teens, lower interest, retail expansion in emerging markets. Risks: gas prices, export weakness, its short listed track record and the high multiple."
   ],
   "src": [
    [
     "Equitybulls: Varmora Q2/H1 FY27",
     "https://www.equitybulls.com/news/377296/varmora-granito-reports-debut-post-ipo-results-h1-fy27-net-profit-surges-498-yoy"
    ],
    [
     "IPO Watch: Varmora IPO details",
     "https://ipowatch.in/varmora-granito-ipo/"
    ],
    [
     "5paisa: Varmora listing",
     "https://www.5paisa.com/blog/varmora-granito-ipo-listing"
    ]
   ]
  },
  {
   "id": "teradyne",
   "aliases": [
    "TER",
    "Teradyne",
    "semiconductor test"
   ],
   "name": "Teradyne",
   "tag": "Global semis / test equipment · NASDAQ: TER",
   "color": "#4da3ff",
   "industry": "Automatic test equipment (ATE) tests chips before they ship. Teradyne's own target model raises the ATE market from about $9 bn to $12–14 bn, growing faster than overall semiconductor capex (ATE was about 8% of semi capex in Jan–Aug 2026). AI accelerators and HBM memory need much longer, more complex test times, which drives demand. The main rival is Advantest (Japan).",
   "share": null,
   "news": [
    "7 Dec: the semiconductor index fell another 3.96% (after −6.40% Friday) as Nvidia slid 5.72%. Expect TER to trade with AI-chip sentiment into Broadcom's results this week.",
    "Q3 2026 (28 Oct): revenue $1,306 M (+70% YoY); Semiconductor Test $1,072 M (+77%); Product Test $138 M; Robotics $96 M.",
    "Non-GAAP gross margin 59.1%, operating margin 31.6%, EPS $2.29 (+169%); free cash flow $227 M.",
    "Q4 guide: revenue $1.25–1.35 bn, EPS $1.95–2.25. FY26 is about $5.2 bn revenue (>60% growth) and about $9.41 EPS at the midpoint.",
    "Fell 8% to about $234.86 on 4 Dec in a chip-equipment sell-off (market cap about $36.9 bn; 52-week range $182–$488).",
    "Zacks (4 Dec) puts it at about 21.3x forward P/E."
   ],
   "pitch": [
    "What it does: a US-based leader in semiconductor test equipment (SoC, compute and memory testers), plus product/system test and collaborative robots (Universal Robots, MiR).",
    "Financials: about $5.2 bn FY26 revenue, about 59% gross margin, about 30% operating margin, strong free cash flow and buybacks ($99 M in Q3).",
    "Why it is attractive: one of only two scaled ATE vendors (a duopoly with Advantest), with high switching costs because customers build test programmes on its platforms. After falling about 50% from its 52-week high, it trades near 21x forward earnings despite 60%+ growth.",
    "Long-term trend: every new AI chip generation increases transistor count, chiplets and HBM stacks, so test time and test intensity rise. Teradyne aims to raise its compute share towards 30% in the mid-term.",
    "Next 5–10 years: a structurally larger ATE market ($12–14 bn), share gains in compute, and robotics as an option. Risks: customer concentration, AI capex digestion (the current 'anti-AI trade'), cyclicality and China export controls."
   ],
   "src": [
    [
     "Teradyne Q3 2026 earnings presentation",
     "https://d1io3yog0oux5.cloudfront.net/_72d0b4ca9e4a1a38aea2af8ee1b50286/teradyne/db/938/9658/presentation/Teradyne_Q3'26_Earnings_Presentation.pdf"
    ],
    [
     "GuruFocus: TER falls 8% (4 Dec)",
     "https://www.gurufocus.com/news/9240461/teradyne-ter-stock-falls-8-as-chip-stocks-sell-off-on-friday"
    ],
    [
     "Zacks: Teradyne at 21.34x P/E (4 Dec)",
     "https://www.zacks.com/stock/news/3040009/teradyne-is-overvalued-at-2134x-pe-should-you-still-buy-the-stock"
    ]
   ]
  },
  {
   "id": "tvs",
   "aliases": [
    "TVSMOTOR",
    "TVS Motor",
    "TVS Motors",
    "TVS",
    "iQube"
   ],
   "name": "TVS Motor",
   "tag": "Auto / two- and three-wheelers · NSE: TVSMOTOR",
   "asof": "8 Dec 2026",
   "industry": "India's domestic two-wheeler wholesale volumes hit a record 21.7 million units in FY26 (+10.7%; scooters +18.5%, motorcycles +6.6%). Electric two-wheeler retail sales grew 27% to 1.46 million, and EV penetration in 2W reached about 11.6% in September 2026. In Q2 FY27 the domestic ICE 2W industry grew about 10% and EV 2W about 84%; 3W EV penetration is about 44%. Exports are a second engine: international ICE 2W industry growth was about 27%.",
   "share": [
    [
     "TVS Motor",
     26.24
    ],
    [
     "Bajaj Auto",
     23.41
    ],
    [
     "Ather Energy",
     14.65
    ],
    [
     "Hero MotoCorp (Vida)",
     12.53
    ],
    [
     "Greaves Electric",
     5.67
    ],
    [
     "Ola Electric",
     3.92
    ]
   ],
   "shareNote": "Electric two-wheeler registration share, November 2026 (Vahan, via Entrackr). TVS leads EVs.",
   "news": [
    "November 2026 sales: 581,063 units (+12% YoY); domestic 2W 400,526 (+10%); EV 2W 58,950 (+54%); exports 172,522 (+16%); 3W 25,953 (+20%).",
    "Q2 FY27 (28 Oct): revenue ₹17,103 cr (+44%), EBITDA ₹2,219 cr (13.0% margin, +30 bp), PAT ₹1,377 cr (+52%); volumes 1.9 million (+27%).",
    "Outgrowing the industry: domestic ICE 2W +16% vs industry +10%; EV 2W +129% vs +84%; 3W +47% vs +26%.",
    "Demerging TVS Credit (consumer finance) into a separately listed company, shareholders getting shares pro rata, appointed date July 2027 (8–10 months, subject to NCLT).",
    "One broker (Mata Securities, 27 Nov) has a BUY with a ₹5,550 target (49x FY28E EPS of ₹113.37) against a then price of about ₹4,550. Single source; check live price."
   ],
   "pitch": [
    "What it does: India's third-largest two-wheeler maker and the leader in electric two-wheelers (iQube), plus motorcycles (Apache, Raider), scooters (Jupiter, Ntorq), three-wheelers, a big export business and the Norton premium brand.",
    "Financials: Q2 FY27 revenue ₹17,103 cr (+44%) with a 13.0% EBITDA margin and ₹1,377 cr PAT (+52%). Record exports of 5.39 lakh units (+35%) in the quarter.",
    "Why it beats rivals: consistent share gains across ICE, EV, 3W and exports; a profitable EV business at scale, unlike pure-plays; a dealer and service network legacy OEMs envy; and the TVS Credit demerger should unlock a focused auto valuation.",
    "Long-term trend: two-wheeler premiumisation and scooterisation (scooter share expected to rise from 41% to 45%), EV adoption towards the national 80% 2W/3W target by 2030, and export demand in Africa, Latin America and Southeast Asia.",
    "Next 5–10 years: EV capacity rising (60–65k a month going to about 80k), Norton's global launch, and operating leverage on a larger base. Risks: rich valuation (about 49x FY28E in one target), EV subsidy cuts, commodity costs, Norton losses and demerger execution."
   ],
   "src": [
    [
     "GuruFocus: TVS Q2 FY27 call highlights",
     "https://www.gurufocus.com/news/9149351/tvs-motor-co-ltd-bom532343-q2-2027-earnings-call-highlights-record-revenue-profit-surge-and-consumer-finance-demerger"
    ],
    [
     "Autocar Pro: TVS November 2026 sales",
     "https://www.autocarpro.in/news/tvs-motor-sales-rise-12-percent-to-581-lakh-units-in-november-136270"
    ],
    [
     "Equity Brew (Mata Securities note, 27 Nov)",
     "https://equitybrew.substack.com/p/tvs-motor-market-share-gains-ev-leadership"
    ],
    [
     "Entrackr: November E2W shares",
     "https://entrackr.com/news/ola-electric-drops-out-of-top-five-in-november-ev-sales-12855187"
    ]
   ]
  }
 ],
 "sk": [
  {
   "s": "tvs",
   "q": "TVS Motor's Q2 FY27 revenue and EBITDA margin were:",
   "o": [
    "₹11,905 cr; 10%",
    "₹17,103 cr; 13.0%",
    "₹4,378 cr; 20%",
    "₹33,818 cr; 13%"
   ],
   "a": 1,
   "e": "Revenue +44% and PAT ₹1,377 cr (+52%). ₹33,818 cr is TVS Credit's loan book; ₹4,378 cr is export revenue."
  },
  {
   "s": "tvs",
   "q": "What is happening to TVS Credit?",
   "o": [
    "Being sold to a bank",
    "Being demerged into a separately listed company, with TVS shareholders getting shares pro rata",
    "Being merged into TVS Motor",
    "Being shut down"
   ],
   "a": 1,
   "e": "A spin-off with an appointed date of July 2027, taking 8–10 months and subject to approvals. ₹1,200 cr more will be infused before the demerger."
  },
  {
   "s": "tvs",
   "q": "TVS Motor's November 2026 EV two-wheeler sales grew by:",
   "o": [
    "12%",
    "54% (to 58,950 units)",
    "129%",
    "−10%"
   ],
   "a": 1,
   "e": "Total company sales grew 12% to 581,063. 129% was the Q2 domestic EV 2W growth rate."
  },
  {
   "s": "ather",
   "q": "What is the Ather event on 9 December?",
   "o": [
    "Q3 results",
    "A Nomura-hosted investor and analyst group meeting in Bengaluru",
    "An IPO",
    "A product recall"
   ],
   "a": 1,
   "e": "Discussion is limited to publicly available information. Track any commentary on AURIC ramp-up and pricing."
  },
  {
   "s": "ather",
   "q": "Ather vs TVS in EVs: which is true for November 2026?",
   "o": [
    "Ather leads",
    "TVS leads with 26.24%; Ather is third with 14.65%",
    "They are tied",
    "Ola leads"
   ],
   "a": 1,
   "e": "Bajaj is second at 23.41%. TVS is profitable across a diversified business; Ather is an EV pure-play with higher ASPs."
  },
  {
   "s": "kajaria",
   "q": "Kajaria's Q2 FY27 PAT was:",
   "o": [
    "₹133 cr",
    "₹190 cr",
    "₹44 cr",
    "₹1,468 cr"
   ],
   "a": 1,
   "e": "Up from ₹133 cr a year ago. ₹44 cr was Varmora's Q2 PAT and ₹1,468 cr was Kajaria's revenue."
  },
  {
   "s": "kajaria",
   "q": "About how many dealers does Kajaria have, and how many are exclusive?",
   "o": [
    "500 / 50",
    "About 1,800 / about 450",
    "10,000 / 0",
    "3,063 / 309"
   ],
   "a": 1,
   "e": "Distribution reach is a key moat. 309 exclusive outlets and 2,000+ multi-brand outlets are Varmora's numbers."
  },
  {
   "s": "varmora",
   "q": "Varmora used how much of its IPO money for debt repayment?",
   "o": [
    "₹48 cr",
    "₹245 cr",
    "₹708 cr",
    "₹388 cr"
   ],
   "a": 1,
   "e": "₹245 cr of the ₹320 cr fresh issue. ₹388 cr was the OFS (to selling shareholders, not the company)."
  },
  {
   "s": "teradyne",
   "q": "How much did the semiconductor index fall on 7 December, after Friday's drop?",
   "o": [
    "0.5%",
    "3.96% (after −6.40% Friday)",
    "10%",
    "It rose"
   ],
   "a": 1,
   "e": "Chip-equipment names like Teradyne trade with this index. Broadcom's results this week are the next catalyst."
  },
  {
   "s": "teradyne",
   "q": "Teradyne's FY2026 revenue outlook (midpoint) is about:",
   "o": [
    "$1.3 bn",
    "$5.2 bn (>60% growth)",
    "$12–14 bn",
    "$36.9 bn"
   ],
   "a": 1,
   "e": "$12–14 bn is its ATE market (TAM) target; $36.9 bn was its market cap after Friday's fall; $1.3 bn is quarterly revenue."
  }
 ]
};
