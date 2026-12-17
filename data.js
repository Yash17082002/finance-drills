/* Daily content for the Finance Drills page. */
window.DAY = {
 "date": "Thursday, 17 December 2026",
 "ticker": [
  "Nifty 25,667 (−0.90%) · Sensex 83,537 (−1.09%) (Wed close)",
  "S&P 500 6,974 (+1.2%) · Chips index +6% · Brent $86.18 (+3.6%) · ECB/BoE today"
 ],
 "tracked": [
  "ather",
  "kajaria",
  "varmora",
  "teradyne",
  "tvs"
 ],
 "asof": "US close on Wed 16 Dec; Indian close on Wed 16 Dec; built at about 8 am IST on 17 Dec, before the Indian open. Sections 1–10 below were verified on 7 Dec; the top sections supersede them where they differ.",
 "ib": [
  {
   "l": "Interview classics",
   "q": "'Walk me through a DCF' — which order is right?",
   "o": [
    "WACC, then revenue, then TV",
    "Project unlevered FCF (5–10 yrs) → terminal value → discount both at WACC → EV → less net debt → equity value per share",
    "Start with P/E",
    "Discount net income at cost of debt"
   ],
   "a": 1,
   "e": "Interviewers want structure first; then they probe each step."
  },
  {
   "l": "Interview classics",
   "q": "D&A rises by ₹10 (tax 25%). Walk it through the statements.",
   "o": [
    "NI −10, cash −10",
    "NI −7.5; CFO: NI −7.5 + D&A 10 = cash +2.5; BS: PP&E −10, cash +2.5, RE −7.5",
    "No effect",
    "Cash −10"
   ],
   "a": 1,
   "e": "The extra cash is the tax shield (10 × 25%). Assets −7.5 = equity −7.5."
  },
  {
   "l": "Interview classics",
   "q": "Inventory is written down by ₹10 (tax 25%). Cash effect?",
   "o": [
    "−10",
    "+2.5 (tax saving), assuming deductible",
    "0",
    "−7.5"
   ],
   "a": 1,
   "e": "NI −7.5; add back the non-cash 10 in CFO; cash +2.5. BS: inventory −10, cash +2.5, RE −7.5."
  },
  {
   "l": "Interview classics",
   "q": "A company issues ₹100 of debt and buys ₹100 of PP&E. Immediate effect on the three statements?",
   "o": [
    "NI changes",
    "No IS effect; CFF +100, CFI −100; BS: PP&E +100, debt +100",
    "Cash +100",
    "Equity +100"
   ],
   "a": 1,
   "e": "Later years: interest and depreciation hit the IS."
  },
  {
   "l": "Interview classics",
   "q": "Can a company have positive EBITDA but go bankrupt?",
   "o": [
    "No",
    "Yes: heavy interest, capex, working capital needs or debt maturities can drain cash despite positive EBITDA",
    "Only if EBITDA is falling",
    "Only banks"
   ],
   "a": 1,
   "e": "EBITDA ignores all of those. Liquidity, not accounting profit, causes default."
  },
  {
   "l": "Interview classics",
   "q": "Why might two firms with the same EV/EBITDA have very different P/E multiples?",
   "o": [
    "They can't",
    "Different leverage, interest costs, tax rates and D&A intensity",
    "Same P/E always",
    "Only share count"
   ],
   "a": 1,
   "e": "P/E sits below all of these; EV/EBITDA sits above them."
  },
  {
   "l": "Interview classics",
   "q": "What's the most important driver of an LBO's returns, usually?",
   "o": [
    "Fees",
    "Entry price (multiple) and the business's ability to grow EBITDA and generate cash",
    "Tax",
    "Location"
   ],
   "a": 1,
   "e": "Leverage amplifies but can't rescue a bad entry price."
  },
  {
   "l": "Interview classics",
   "q": "If you could pick one metric to judge a business quickly, many PE investors choose:",
   "o": [
    "Revenue",
    "Free cash flow conversion and ROIC",
    "Share price",
    "Employee count"
   ],
   "a": 1,
   "e": "Cash generation and returns on capital together show quality."
  },
  {
   "l": "Banks: capital",
   "q": "CET1 ratio is:",
   "o": [
    "Loans / deposits",
    "Common equity tier 1 capital / risk-weighted assets",
    "NPAs / loans",
    "Equity / total assets"
   ],
   "a": 1,
   "e": "The core solvency measure under Basel III. RBI minimum CET1 is 5.5% plus a 2.5% conservation buffer."
  },
  {
   "l": "Banks: capital",
   "q": "Why are risk-weighted assets (RWA) lower than total assets?",
   "o": [
    "Errors",
    "Each asset is weighted by risk: government bonds near 0%, home loans lower, unsecured loans higher",
    "They exclude loans",
    "Regulators allow 50% off"
   ],
   "a": 1,
   "e": "Shifting the mix to lower-risk-weight assets raises capital ratios without new equity."
  },
  {
   "l": "Banks: capital",
   "q": "The leverage ratio differs from CET1 because it:",
   "o": [
    "Uses risk weights",
    "Uses total exposure (not risk-weighted), as a backstop against risk-weight gaming",
    "Ignores capital",
    "Only counts deposits"
   ],
   "a": 1,
   "e": "Basel III minimum is 3%; RBI requires higher for Indian banks."
  },
  {
   "l": "Banks: liquidity",
   "q": "The Liquidity Coverage Ratio (LCR) requires banks to hold:",
   "o": [
    "Loans worth 100% of deposits",
    "High-quality liquid assets at least equal to 30 days of stressed net cash outflows",
    "Gold reserves",
    "Equity of 30%"
   ],
   "a": 1,
   "e": "The NSFR covers the longer, one-year funding horizon."
  },
  {
   "l": "Banks: valuation",
   "q": "Why is a DCF on 'free cash flow' unsuitable for banks?",
   "o": [
    "Banks have no cash",
    "Debt and deposits are operating items, not financing, so FCF is undefined; use DDM or excess-return models on equity",
    "It's illegal",
    "Banks don't grow"
   ],
   "a": 1,
   "e": "Excess return model: value = book equity + PV of (ROE − Ke) × book equity."
  },
  {
   "l": "Banks: valuation",
   "q": "Bank: ROE 18%, Ke 13%, g 8%. Justified P/B?",
   "o": [
    "1.0x",
    "2.0x",
    "1.4x",
    "3.6x"
   ],
   "a": 1,
   "e": "(ROE − g)/(Ke − g) = 10/5 = 2.0x."
  },
  {
   "l": "Banks: credit",
   "q": "Credit cost of 1.2% on a loan book means:",
   "o": [
    "Interest rate",
    "Annual provisions charged equal 1.2% of average loans",
    "NPA ratio",
    "Capital ratio"
   ],
   "a": 1,
   "e": "For a bank with ~3% NIM, credit costs eat a big share of pre-provision profit."
  },
  {
   "l": "Banks: rates",
   "q": "Why did PSU bank stocks fall hardest on 16 December when global rate fears rose?",
   "o": [
    "Fewer branches",
    "Large bond portfolios lose value as yields rise (treasury losses), and they're higher-beta to rate/macro fears",
    "They lack deposits",
    "Taxes"
   ],
   "a": 1,
   "e": "Nifty PSU Bank fell 3.8% that day."
  },
  {
   "l": "Insurance",
   "q": "An insurer's 'float' is:",
   "o": [
    "Its share price",
    "Premiums collected but not yet paid out as claims, which it invests for its own benefit",
    "Its reinsurance",
    "Its tax"
   ],
   "a": 1,
   "e": "Buffett's model: cheap float plus underwriting discipline."
  },
  {
   "l": "Options",
   "q": "Which input does NOT enter Black-Scholes?",
   "o": [
    "Volatility",
    "Risk-free rate",
    "Expected return of the stock",
    "Time to expiry"
   ],
   "a": 2,
   "e": "Risk-neutral pricing makes the expected stock return irrelevant."
  },
  {
   "l": "Options",
   "q": "Rising implied volatility, all else equal:",
   "o": [
    "Lowers call and put prices",
    "Raises both call and put prices",
    "Raises calls, lowers puts",
    "No effect"
   ],
   "a": 1,
   "e": "Vega is positive for long options. That's why options got pricier when VIX jumped."
  },
  {
   "l": "Options",
   "q": "Theta for a long option position is usually:",
   "o": [
    "Positive",
    "Negative: the option loses time value as expiry approaches",
    "Zero",
    "Equal to delta"
   ],
   "a": 1,
   "e": "Option sellers collect theta; buyers pay it."
  },
  {
   "l": "Options",
   "q": "Why do employee stock options get valued with option models for accounting (Ind AS 102)?",
   "o": [
    "Tax",
    "They have real fair value at grant even with no intrinsic value, so the cost is expensed over vesting",
    "Regulators like math",
    "They're liabilities"
   ],
   "a": 1,
   "e": "Inputs: volatility, term, risk-free rate, dividends, strike."
  },
  {
   "l": "M&A India",
   "q": "Under the Income Tax Act, a slump sale is taxed:",
   "o": [
    "Asset by asset",
    "As a lump sum on the undertaking: net worth vs consideration, as long- or short-term capital gains",
    "Not at all",
    "As dividend"
   ],
   "a": 1,
   "e": "Used to transfer a business unit as a going concern."
  },
  {
   "l": "M&A India",
   "q": "Why do Indian mergers often prefer an amalgamation that qualifies as 'tax-neutral'?",
   "o": [
    "Faster",
    "Meeting Section 2(1B) conditions avoids capital gains for the companies and shareholders and allows carry-forward of losses (subject to §72A)",
    "Required by SEBI",
    "Lower stamp duty only"
   ],
   "a": 1,
   "e": "Conditions include all assets/liabilities transferring and ≥75% shareholder continuity."
  },
  {
   "l": "M&A India",
   "q": "Stamp duty on Indian court-approved schemes is:",
   "o": [
    "Zero always",
    "Levied by states, often on the share value or assets transferred, which can be a material deal cost",
    "Paid by SEBI",
    "Fixed at ₹100"
   ],
   "a": 1,
   "e": "Rates differ by state, so structuring choices matter."
  },
  {
   "l": "M&A",
   "q": "An 'acqui-hire' is mainly done to:",
   "o": [
    "Buy revenue",
    "Acquire a team's talent, with the product often shut down",
    "Cut taxes",
    "Delist"
   ],
   "a": 1,
   "e": "Valuation is per engineer, not on earnings."
  },
  {
   "l": "M&A",
   "q": "Why do buyers worry about 'key-person risk' in founder-led targets?",
   "o": [
    "Tax",
    "Value may depend on a few people who could leave after the deal; earn-outs, retention bonuses and non-competes address it",
    "Regulation",
    "Debt"
   ],
   "a": 1,
   "e": "Common in Indian mid-market and start-up deals."
  },
  {
   "l": "Restructuring",
   "q": "A distressed exchange offer swaps old bonds for:",
   "o": [
    "Cash at par",
    "New securities with lower principal, lower coupon or longer maturity, avoiding a court process",
    "Equity only",
    "Nothing"
   ],
   "a": 1,
   "e": "Rating agencies usually treat it as a selective default."
  },
  {
   "l": "Restructuring",
   "q": "Liquidation value versus going-concern value:",
   "o": [
    "Always equal",
    "Going-concern assumes the business keeps operating (usually higher); liquidation assumes a forced sale of assets",
    "Liquidation is higher",
    "Neither used"
   ],
   "a": 1,
   "e": "Creditors compare both to decide on restructuring vs selling off assets."
  },
  {
   "l": "Restructuring",
   "q": "Why do distressed investors buy bonds at 40 cents on the dollar?",
   "o": [
    "Charity",
    "If recovery value exceeds 40 (or they control the fulcrum class and end up owning the equity), returns can be large",
    "Regulation",
    "For coupons only"
   ],
   "a": 1,
   "e": "Loan-to-own strategy."
  },
  {
   "l": "Credit",
   "q": "A credit spread widening while Treasury yields fall usually signals:",
   "o": [
    "Strong growth",
    "Rising default fears: a flight to safety into government bonds while risky credit sells off",
    "Higher inflation",
    "Nothing"
   ],
   "a": 1,
   "e": "Watch spreads alongside yields to read risk appetite."
  },
  {
   "l": "Markets",
   "q": "Why can airline stocks fall when oil rises 3.6% in a day?",
   "o": [
    "Ticket prices fall",
    "Fuel is often their largest cost, so margins are squeezed until fares adjust",
    "Rates rise",
    "No reason"
   ],
   "a": 1,
   "e": "That's what happened in the US on 16 Dec."
  },
  {
   "l": "Markets",
   "q": "Why can the same day see US stocks up 1.2% and Indian stocks down 0.9%?",
   "o": [
    "Error",
    "Time zones and different drivers: India traded on Tuesday's US sell-off and PPI worries, while the US rallied later on China chip-export hopes",
    "India is closed",
    "Same index"
   ],
   "a": 1,
   "e": "India's 16 Dec session ended before the US rally began."
  },
  {
   "l": "Valuation",
   "q": "A sum-of-the-parts discount for a conglomerate exists mainly because:",
   "o": [
    "Errors",
    "Complexity, capital allocation doubts and limited focus, so markets value the whole below its parts",
    "Tax law",
    "Index rules"
   ],
   "a": 1,
   "e": "Demergers like TVS Credit aim to close this discount."
  },
  {
   "l": "Valuation",
   "q": "Equity value ₹1,000 cr; 50 cr diluted shares. If the company does a 1:1 bonus, the target price per share should:",
   "o": [
    "Double",
    "Halve to reflect 100 cr shares (value unchanged)",
    "Stay the same",
    "Fall 25%"
   ],
   "a": 1,
   "e": "Always restate per-share numbers after splits and bonuses."
  }
 ],
 "brief": {
  "title": "Overnight: chips surge 6% on China export hopes; oil jumps 3.6%. India fell 1% earlier on rate fears",
  "lead": "Good morning. Wednesday flipped Tuesday. In India, stocks fell about 1% as global rate worries hit IT and PSU banks. Then Wall Street rallied: the chip index jumped 6% after Trump signalled after meeting Xi that the US is willing to export more computing chips to China. Oil rebounded 3.6% on new Gulf security alerts. The ECB and Bank of England decide today. Sections 1–10 below hold the full connected picture.",
  "sections": [
   {
    "h": "Overnight and today (about 8 am IST, Thursday 17 December)",
    "p": [
     "**India, Wednesday:** a broad sell-off. The Sensex fell 922.59 points (−1.09%) to 83,537.32 and the Nifty 233.90 (−0.90%) to 25,666.70. PSU banks fell 3.8% and IT 2.7%; autos and oil & gas also fell more than 1%. FMCG was the only sector up. HCL Tech (−4.3%), SBI (−3.9%), Infosys (−3.5%) and Bajaj Auto (−2.4%) were the biggest Nifty losers; Nestle and Sun Pharma gained. The trigger was Tuesday's US sell-off and firm core producer prices, which raised fears of more Fed hikes. Foreign investors still bought about ₹10,680 crore on Tuesday (provisional). [96][97]",
     "**US, Wednesday:** the biggest gain since late November. The S&P 500 rose 1.16% (+80.62) to 6,974.08, the Nasdaq 1.48% to 23,448.50 and the Dow 0.43% to 47,916.42. The Philadelphia semiconductor index jumped 5.99%, with all 30 members up: AMD +9.3%, Micron +7.9% (also on an expanded $8.5 bn Apple deal) and Nvidia +3.4%. [93][94][95]",
     "*Why chips rallied:* after meeting Xi at the G20, Trump reportedly said the US is willing to export more computing chips to China, according to Chinese disclosures. No chip models, volumes or policy details were given, so treat this as a hope, not a policy. [94][95]",
     "*US consumers:* retail sales were flat in November, as expected, because gasoline prices fell about 11%. But core retail sales rose 0.7%, well above the 0.4% forecast, so underlying demand is strong. Treasury yields rose. [98][93]",
     "*Oil:* Brent jumped $3.01 (+3.6%) to $86.18 and WTI 3% to $78.34, rebounding from four-month lows after new US State Department security alerts for Saudi Arabia, Bahrain and Kuwait, and reports of drone strikes on tankers off Iraq. US airline stocks fell. [99][100]",
     "*Today:* the ECB and Bank of England decide, with quarter-point hikes largely priced in. Bank of Japan on Friday. For India, expect a firmer open after the US chip rally, especially for IT, but higher oil is a headwind for OMCs, airlines and paints."
    ]
   },
   {
    "h": "Week ahead (14–18 December)",
    "p": [
     "*Three central banks:* the ECB decides on Thursday 17 December, where a quarter-point hike is almost fully priced. The Bank of England also decides on Thursday, with a hike about 90% priced, the day after UK CPI. The Bank of Japan decides on Friday, with about an 80% chance of a hike to 1.5%. [68][69] The world is in a synchronised tightening phase because the oil shock pushed inflation up everywhere. That supports the dollar and global yields, which is a headwind for the rupee and for foreign flows into India.",
     "*US data:* PPI on Tuesday; retail sales, industrial production and flash PMIs on Wednesday. Strong numbers would push markets towards a third Fed hike in 2027. [68]",
     "*India's buffers:* forex reserves dipped $802 M to $698.59 bn in the week to 4 December. Gold rose $4.74 bn on higher prices, while foreign currency assets fell $5.46 bn, likely including RBI dollar sales to support the rupee. Foreign investors bought about ₹12,733 crore of Indian shares in the first four trading days of December. [67]",
     "*What to watch for your stocks:* autos (TVS, Ather) gain from cheaper fuel and softer rates; tile makers (Kajaria, Varmora) gain from lower gas costs; Teradyne trades on AI-chip sentiment."
    ]
   },
   {
    "h": "Last week in review (to Friday 11 December)",
    "p": [
     "**Friday's big move: oil.** Brent settled down $5.41 (−6%) at $84.77 and WTI down 5.75% at $77.20, both their lowest closes since August. For the week Brent fell 7.5%, its second weekly loss in a row. Two events cut the war-risk premium. The US House voted 213–208 for a resolution to end US involvement in the Iran war unless Congress authorises it (the White House opposes it, and it has no legal force on its own). And Gadi Eisenkot replaced Benjamin Netanyahu as Israel's prime minister, which analysts expect to mean less pressure for new strikes on Iran. A 2.4-million-barrel rise in US crude stocks and demand worries added to the fall. [61][62]",
     "*Why it matters for India:* India imports more than 85% of its oil, so a $5–6 drop in Brent improves the current account, supports the rupee and eases imported inflation. That gives the RBI more room after its 50 bp hike. Section 10's chain (oil → import bill → rupee → CPI → RBI → G-secs) now runs in India's favour. The risk is that the peace signals fade.",
     "**India, Friday:** the Sensex rose 765.42 points (+0.91%) to 84,605.19 and the Nifty 202.35 (+0.79%) to 25,921.80, recovering from an early fall to 83,317. Oil-sensitive sectors led: Nifty Auto +1.6%, Financial Services +1.4%, Bank +1.1%. TVS Motor (+3.7%), Tata Motors PV (+3.4%), IndiGo (+2.8%, since jet fuel is its biggest cost), BPCL (+3.1%) and Axis Bank (+3.1%) were among the gainers, while IT (−0.9%) and pharma lagged. The rupee firmed to about 92.35 per dollar (single source). On Thursday, foreign investors bought nearly ₹5,000 crore and domestic funds ₹3,944 crore. [64][65]",
     "**US, Friday:** a partial rebound after Thursday's rout. The S&P 500 rose 0.28% to 7,066.17 and the Nasdaq 1.09% to 23,587.96, while the Dow slipped 0.31% to 48,993.88. Broadcom and Micron rose more than 6% intraday. The 10-year yield fell to about 4.88%. Nvidia's 10-Q warned that funding constraints at 'neoclouds' (AI cloud start-ups) could slow AI infrastructure sales: the same theme as Nscale's paused data centre. [63][66]",
     "*The week in one line:* the Fed hiked to 4.00–4.25% and signalled two more hikes in 2027; US CPI stayed at 3.7%; AI stocks were hit by financing doubts but Broadcom showed demand is still strong; oil fell sharply on de-escalation hopes. India ended the week near where it started (Nifty 25,922 versus 25,921 on 7 December)."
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
     "To sum up: Fed now 4.00–4.25% after the 9 Dec hike; US 10-year about 4.9%; Brent about $85 (after Friday's 6% fall); RBI repo 6.00% after a 50 bp hike; CPI 6.17% (Nov); GDP 7.9%; rupee about 92.4; reserves about $698.6 billion; Sensex 84,603 and Nifty 25,932 (14 Dec close). The key risks to watch are the Fed's 2027 hike path, December CPI on 12 January, and any escalation around Hormuz. Any jump in oil cascades straight into the rupee, bond yields and the RBI's next move."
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
    "India CPI (Nov)",
    "6.17%",
    "Food 9.04%; Dec CPI due 12 Jan"
   ],
   [
    "India GDP (Q2 FY27)",
    "7.9%",
    "FY27 RBI forecast 7.5%"
   ],
   [
    "USD/INR",
    "~92.4–92.5",
    "Fri 11 Dec (sources differ)"
   ],
   [
    "Forex reserves",
    "$698.59 bn",
    "Week to 4 Dec (−$802 M)"
   ],
   [
    "India 10Y G-sec",
    "~7.31%",
    "7 Dec"
   ],
   [
    "Fed funds",
    "4.00–4.25%",
    "+25 bp on 9 Dec (12–0); 2027 median dot 4.6%"
   ],
   [
    "US 10Y",
    "~4.88%",
    "11 Dec"
   ],
   [
    "Brent",
    "$86.18",
    "Settle, 16 Dec (+3.6%); WTI $78.34"
   ],
   [
    "Sensex / Nifty",
    "83,537 / 25,667",
    "Close, 16 Dec (−1.09% / −0.90%)"
   ],
   [
    "Next big events",
    "ECB/BoE today 17 Dec · BoJ 18 Dec",
    ""
   ],
   [
    "US CPI (Nov)",
    "3.7% y/y · core 2.9%",
    "Headline −0.1% m/m"
   ],
   [
    "India–Canada CEPA",
    "Concluded 12 Dec",
    "Signing in 2027; CAD 70 bn trade target by 2030"
   ],
   [
    "India–US interim deal",
    "17% tariff",
    "Concluded 14–15 Dec; 1,850+ exemptions; not yet signed"
   ],
   [
    "S&P 500 / Nasdaq (Wed close)",
    "6,974 / 23,449",
    "+1.16% / +1.48%"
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
   ],
   [
    "VistaP Global: Daily market summary, Tue 8 Dec 2026",
    "https://vistapglobal.com/wall-street-closes-higher-as-tech-rebounds-ahead-of-wednesdays-fed-decision-daily-market-summary-for-tuesday-december-8-2026-amzn-ant-bug-eprx-gs-googl-modd-nvda-okta-panw-sail-ser/"
   ],
   [
    "Eurasia Business News: US stocks edge higher before the Fed, 8 Dec 2026",
    "https://eurasiabusinessnews.com/2026/12/08/stock-market-today-december-8-2026-u-s-stocks-edge-higher-before-the-fed-as-teslas-slide-deepens-oil-price-at-82/"
   ],
   [
    "HDFC Sky: Market close report, 8 Dec 2026",
    "https://hdfcsky.com/news/market-close-report-today-december-8-2026-benchmarks-end-flat-ahead-of-fed"
   ],
   [
    "Business Today: Closing bell, 8 Dec 2026",
    "https://www.businesstoday.in/markets/stocks/story/bt-closing-bell-sensex-nifty-close-flat-on-weekly-expiry-heres-what-analysts-says-571953-2026-12-08"
   ],
   [
    "ETV Bharat (PTI): Rupee rises 18 paise to 92.54",
    "https://www.etvbharat.com/en/business/rupee-vs-us-dollar-exchange-rate-on-december-8-2026-enn26120801048"
   ],
   [
    "The Circuitry: WTI settles at $82.29, Brent at $90.75",
    "https://thecircuitry.to/article/oil-rises-as-wti-settles-at-8229-and-brent-at-9075-mxf7uxcc"
   ],
   [
    "vlsi.kr: FOMC December 2026 (statement, dots, SEP)",
    "https://www.vlsi.kr/en/fomc-december-2026-en/"
   ],
   [
    "Eurasia Business News: Fed raises rates to 4.00–4.25%, 9 Dec 2026",
    "https://eurasiabusinessnews.com/2026/12/09/stock-market-today-december-9-2026-fed-raises-rates-to-4-00-4-25-and-stocks-slip-as-warsh-speaks/"
   ],
   [
    "Yahoo Finance (AP): How major US stock indexes fared, 9 Dec 2026",
    "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-211912648.html"
   ],
   [
    "Saxo: Asia market quick take, 10 Dec 2026",
    "https://www.home.saxo/en-sg/content/articles/macro/asia-market-quick-take-10-december-2026-10122026"
   ],
   [
    "Yahoo Finance: Futures rise after Nvidia files delayed 10-Q",
    "https://finance.yahoo.com/markets/stocks/articles/u-stock-futures-rise-nvidia-004018960.html"
   ],
   [
    "StockTitan: Broadcom Q4 FY2026 results",
    "https://www.stocktitan.net/news/AVGO/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2026-financial-lwpc49w5bb65.html"
   ],
   [
    "GuruFocus: Broadcom Q4 call highlights (FY27 AI guidance)",
    "https://www.gurufocus.com/news/9249090/broadcom-inc-avgo-q4-2026-earnings-call-highlights-record-354-billion-revenue-ai-semiconductor-sales-surge-245-and-fy2027-ai-guidance-raised-to-125-billion"
   ],
   [
    "HDFC Sky: Market close report, 9 Dec 2026",
    "https://hdfcsky.com/news/market-close-report-today-december-9-2026-sensex-nifty-end-marginally-higher-ahead-of-fed-rate-decision"
   ],
   [
    "Kotak Neo: Closing bell, 9 Dec 2026",
    "https://www.kotakneo.com/news/market-news/closing-bell-9-december-2026-markets-witness-choppy-session-bse-sensex-and-nifty-50-end-in-green/"
   ],
   [
    "Business Recorder (Reuters): Rupee ends flat, 9 Dec 2026",
    "https://www.brecorder.com/news/40452806/indian-rupee-ends-flat-forward-premiums-slip-with-focus-turning-to-fed-decision"
   ],
   [
    "PrimeXBT: Brent settles at $90.10",
    "https://primexbt.com/news/brent-settles-0-7-lower-at-90-10-as-u-s-crude-build-outweighs-hormuz-tanker-atta/"
   ],
   [
    "Nation Thailand: Brent falls 1.16% on 9 Dec",
    "https://www.nationthailand.com/news/world/40074465"
   ],
   [
    "The Reader: Asian markets after the Fed hike, 10 Dec 2026",
    "https://thereader.ai/news/market/asian-markets-surge-after-us-fed-rate-hike-kospi-leads-with-250-jump-6b1a01d05f7d57f352b38f46"
   ],
   [
    "US BLS: Consumer Price Index, November 2026",
    "https://www.bls.gov/news.release/cpi.nr0.htm"
   ],
   [
    "Yahoo Finance (AP): How major US stock indexes fared, 10 Dec 2026",
    "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-214633896.html"
   ],
   [
    "VistaP Global: Dow falls 1,587 points, 10 Dec 2026",
    "https://vistapglobal.com/stock-market-today-december-10-2026-dow-falls-1587-points-as-sticky-cpi-a-hawkish-fed-and-ai-funding-worries-rattle-wall-street-aapl-ant-avgo-bmy-cat-cost-eprx-googl-modd-nvda-psky/"
   ],
   [
    "Yahoo Finance: Caterpillar sinks 6% as Nscale pauses data centre",
    "https://finance.yahoo.com/markets/stocks/articles/caterpillar-sinks-6-nscale-pauses-163444161.html"
   ],
   [
    "HDFC Sky: Market close report, 10 Dec 2026",
    "https://hdfcsky.com/news/market-close-report-today-december-10-2026-nifty-sensex-slide-as-fed-fear-grips-markets"
   ],
   [
    "The Library Estate: India closing report, 10 Dec 2026",
    "https://thelibraryestate.com/india-markets-closing-report-sensex-and-nifty-snap-four-day-gain-as-it-and-reliance-drag-after-hawkish-fed-hike-dec-10-2026/"
   ],
   [
    "StockTitan: Stock market today, 10 Dec 2026",
    "https://www.stocktitan.net/articles/stock-market-today-live-december-10-2026"
   ],
   [
    "Yahoo Finance: November CPI, inflation sticks at 3.7%",
    "https://finance.yahoo.com/economy/articles/november-cpi-inflation-sticks-3-164318033.html"
   ],
   [
    "Nation Thailand: Brent falls 6% on 11 Dec",
    "https://www.nationthailand.com/news/world/40074539"
   ],
   [
    "Euronext (Reuters): Oil falls on House vote, Netanyahu departure",
    "https://live.euronext.com/en/financial-news/oil-falls-us-house-vote-curb-iran-war-netanyahu-departure"
   ],
   [
    "VistaP Global: Weekly market summary, 11 Dec 2026",
    "https://vistapglobal.com/weekly-market-summary-wall-street-ends-a-turbulent-week-as-the-feds-rate-hike-ai-funding-worries-and-an-oil-plunge-dominate-friday-december-11-2026-aglt-amzn-ant-eprx-gme-googl-meta/"
   ],
   [
    "The Library Estate (PTI): India closing report, 11 Dec 2026",
    "https://thelibraryestate.com/india-markets-closing-report-sensex-surges-765-points-to-84605-as-a-crude-slide-fuels-an-auto-and-bank-rebound-dec-11-2026/"
   ],
   [
    "HDFC Sky: Market close report, 11 Dec 2026",
    "https://hdfcsky.com/news/market-close-report-today-december-11-2026-sensex-nifty-stage-strong-recovery-amid-ai-rotation-oil-slide"
   ],
   [
    "Eurasia Business News: Wall Street rebounds, 11 Dec 2026",
    "https://eurasiabusinessnews.com/2026/12/11/stock-market-today-december-11-wall-street-rebounds-after-the-years-broadest-selloff-gold-at-3726/"
   ],
   [
    "Business Standard: Forex reserves fall $802 M to $698.59 bn",
    "https://www.business-standard.com/finance/news/india-s-forex-kitty-drops-by-802-million-to-698-59-billion-rbi-data-126121100874_1.html"
   ],
   [
    "FXStreet: Week ahead, BoE, ECB and BoJ after the Fed hike",
    "https://www.fxstreet.com/analysis/week-ahead-boe-ecb-and-boj-take-the-spotlight-after-fed-hike-202612110905"
   ],
   [
    "Trading Economics: Week ahead, 14 Dec 2026",
    "https://tradingeconomics.com/articles/12112026162654.htm"
   ],
   [
    "Lapaas Voice: India CPI may hit 6.3% in November",
    "https://lapaasvoice.com/india-cpi-inflation-may-hit-6-3-in-november-as-food-prices-rise"
   ],
   [
    "MadeForTrade: India CPI is due Monday",
    "https://madefortrade.in/t/india-cpi-is-due-monday-which-chart-would-you-check-first-after-the-release/97415"
   ],
   [
    "Government of Canada: Joint statement on conclusion of the Canada–India CEPA, 12 Dec 2026",
    "https://www.international.gc.ca/trade-commerce/trade-agreements-accords-commerciaux/agr-acc/india-inde/cepa-apeg/2026-12-12-joint-statement.aspx?lang=eng"
   ],
   [
    "The Tribune: India, Canada seal mega trade pact",
    "https://www.tribuneindia.com/news/world/modi-carney-talks-india-canada-seal-mega-trade-pact-decide-expansion-of-strategic-ties/"
   ],
   [
    "The Defense Post: Iran's Guards say tankers struck mines in Hormuz",
    "https://thedefensepost.com/2026/12/13/irans-guards-say-us-escorted-tankers-struck-sea-mines-in-hormuz/"
   ],
   [
    "NewsLantern: Trump opens G20 Miami summit as Xi arrives",
    "https://newslantern.com/news/27905/2026-12-13/trump-opens-g20-miami-summit-as-xi-arrives-for-us-china-trade-truce"
   ],
   [
    "The Reader: Nifty outlook for 14 December",
    "https://thereader.ai/news/market/nifty-outlook-for-december-14-26000-back-in-sight-trade-deal-sectors-in-the-spotlight-6b1e2e9603f851664fd01332"
   ],
   [
    "Business News Week: Retail inflation 6.17% in Nov 2026 (MoSPI data)",
    "https://businessnewsweek.in/business/retail-inflation-rises-to-6-17-pc-in-november-2026-food-inflation-at-9-04-pc/"
   ],
   [
    "Morung Express (PTI): Retail inflation inches up to 6.17%",
    "https://www.morungexpress.com/indias-retail-inflation-inches-up-to-617-pc-in-november"
   ],
   [
    "Business Today: Closing bell, 14 Dec 2026",
    "https://www.businesstoday.in/markets/stocks/story/bt-closing-bell-sensex-nifty-close-on-flat-note-trent-itc-infosys-among-top-losers-573177-2026-12-14"
   ],
   [
    "Yahoo Finance (AP): How major US stock indexes fared, 14 Dec 2026",
    "https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-212215163.html"
   ],
   [
    "Bloomingbit: Oracle OCI revenue doubles, shares +3% after hours",
    "https://en.bloomingbit.io/feed/news/126579"
   ],
   [
    "FinanceFeeds: Oracle $2.04 EPS, $22.1 bn revenue",
    "https://financefeeds.com/oracle-stock-jumps-5-after-2-04-eps-22-1b-revenue/"
   ],
   [
    "Nation Thailand: Brent holds at $84.78 on 14 Dec",
    "https://www.nationthailand.com/news/world/40074640"
   ],
   [
    "NewsBreak: Brent as US denies Iran mine claims",
    "https://www.newsbreak.com/news/5068544486569-oil-price-today-brent-85-71-as-us-denies-iran-mine-claims"
   ],
   [
    "Yahoo Finance: G20 kicks off in Miami",
    "https://ca.finance.yahoo.com/news/g20-summit-kicks-off-in-miami-with-a-vietnam-trade-deal-expected-and-another-trump-xi-meeting-100000131.html"
   ],
   [
    "Business Standard: From penalties to proposed 17%, a timeline of US tariffs on India",
    "https://www.business-standard.com/economy/news/from-penalties-to-proposed-17-rate-a-timeline-of-us-tariffs-on-india-126121500208_1.html"
   ],
   [
    "Indian Republic: India and US conclude interim trade talks with 17% tariff plan",
    "https://www.indianrepublic.in/2026/12/india-us-interim-trade-agreement-17-percent-tariff-miami-g20.html"
   ],
   [
    "HDFC Sky: Market close report, 15 Dec 2026",
    "https://hdfcsky.com/news/market-close-report-today-december-15-2026-nifty-sensex-edge-lower-as-inflation-offsets-us-trade-deal-ai-rotation"
   ],
   [
    "TradingKey: Dow drops nearly 800 points, Nvidia hits new low, Oracle surges",
    "https://tradingkey.com/analysis/stocks/us-stocks/262350149-dow-falls-800-points-nvidia-hits-year-low-oracle-jumps-10-percent-tradingkey"
   ],
   [
    "Piq Markets: S&P 500 and Dow post lowest closes since April",
    "https://piqmarkets.com/story/s-p-500-and-dow-post-lowest-closes-since-april-on-tuesday"
   ],
   [
    "Yahoo Finance (Reuters): US producer prices ease in November",
    "https://finance.yahoo.com/economy/articles/us-producer-prices-ease-november-134604969.html"
   ],
   [
    "US News (Reuters): US trade chief eyes short-term China truce extension",
    "https://www.usnews.com/news/world/articles/2026-12-15/us-trade-chief-eyes-short-term-china-truce-extension-ahead-of-trump-xi-dinner"
   ],
   [
    "Beloud (AP): How major US stock indexes fared, 16 Dec 2026",
    "https://www.beloud.com/news/152814649"
   ],
   [
    "TradingKey: Philadelphia Semiconductor Index surges 6%",
    "https://www.tradingkey.com/analysis/stocks/us-stocks/262351752-nasdaq-rebounds-chip-stocks-rally-amd-micron-nvidia-tradingkey"
   ],
   [
    "Yahoo Finance: Nvidia rises after Beijing readout on chip exports",
    "https://finance.yahoo.com/markets/stocks/articles/stock-market-today-dec-16-221653070.html"
   ],
   [
    "HDFC Sky: Market close report, 16 Dec 2026",
    "https://hdfcsky.com/news/market-close-report-today-december-16-2026-nifty-sensex-crash-as-it-psu-banks-drag"
   ],
   [
    "Business Standard: Stock market close, 16 Dec 2026",
    "https://www.business-standard.com/amp/markets/news/stock-market-live-december-16-nse-bse-sensex-today-nifty50-gift-nifty-crude-oil-prices-ipo-today-126121600094_1.html"
   ],
   [
    "WHBL (Reuters): US retail sales unchanged in November",
    "https://whbl.com/2026/12/16/us-retail-sales-unchanged-in-november-as-expected/"
   ],
   [
    "GlobalEye24: Oil jumps more than 3%, Brent at $86.18",
    "https://globaleye24.com/news/oil-jumps-more-than-3-pct-with-brent-at-86-18-5723"
   ],
   [
    "Piq Markets: Brent above $86 after drones hit tankers off Iraq",
    "https://piqmarkets.com/story/brent-rises-above-86-after-drones-hit-tankers-off-iraq-for-a-second-day"
   ]
  ],
  "chain": [
   "Oil ~$86 (Gulf alerts)",
   "Import bill ↑ CAD ↑",
   "Rupee pressure",
   "CPI 6.17%",
   "RBI repo 6.00%",
   "G-sec ~7.31%",
   "Equities: FPI rotation"
  ],
  "chainNote": "Oil fell 7.5% this week, so the chain now eases pressure on the rupee, CPI and yields"
 },
 "mk": [
  {
   "l": "Markets",
   "q": "Nifty and Sensex on 16 December:",
   "o": [
    "Rose 1%",
    "Nifty −0.90% to 25,667; Sensex −1.09% to 83,537",
    "Flat",
    "Fell 5%"
   ],
   "a": 1,
   "e": "PSU banks (−3.8%) and IT (−2.7%) led the fall."
  },
  {
   "l": "Markets",
   "q": "Which was the only Indian sector index to rise on 16 December?",
   "o": [
    "IT",
    "FMCG",
    "PSU banks",
    "Auto"
   ],
   "a": 1,
   "e": "Defensive sectors hold up in risk-off sessions."
  },
  {
   "l": "Markets",
   "q": "The Philadelphia semiconductor index on 16 December:",
   "o": [
    "Fell 6%",
    "Rose 5.99%, with all 30 members up",
    "Was flat",
    "Rose 0.5%"
   ],
   "a": 1,
   "e": "AMD +9.3%, Micron +7.9%, Nvidia +3.4%."
  },
  {
   "l": "Markets",
   "q": "What triggered the chip rally?",
   "o": [
    "Nvidia results",
    "Reports that Trump, after meeting Xi, said the US is willing to export more computing chips to China",
    "A Fed cut",
    "Oil falling"
   ],
   "a": 1,
   "e": "No details were announced, so it's a hope rather than a policy."
  },
  {
   "l": "Markets",
   "q": "Why did Micron get an extra boost?",
   "o": [
    "A buyback",
    "An expanded partnership with Apple worth about $8.5 bn, including memory made in Virginia",
    "A merger",
    "A CEO change"
   ],
   "a": 1,
   "e": "Micron also plans more than $1 bn of capacity expansion."
  },
  {
   "l": "Markets",
   "q": "US retail sales in November:",
   "o": [
    "Fell 2%",
    "Flat headline; core +0.7% (vs 0.4% forecast)",
    "Rose 3%",
    "Weren't released"
   ],
   "a": 1,
   "e": "Lower gasoline prices hid strong spending elsewhere."
  },
  {
   "l": "Markets",
   "q": "Why does strong core retail spending matter for the Fed?",
   "o": [
    "It doesn't",
    "Strong demand makes it easier for the Fed to keep hiking without fearing a sharp slowdown",
    "It forces cuts",
    "It lowers oil"
   ],
   "a": 1,
   "e": "Yields rose after the data."
  },
  {
   "l": "Markets",
   "q": "Brent on 16 December:",
   "o": [
    "Fell to $80",
    "Rose 3.6% to $86.18",
    "Was flat",
    "Hit $100"
   ],
   "a": 1,
   "e": "Gulf security alerts and tanker drone reports revived the risk premium."
  },
  {
   "l": "Markets",
   "q": "Who is hurt first when oil jumps?",
   "o": [
    "Upstream producers",
    "Airlines, oil marketers and paint makers (crude-linked costs)",
    "Gold miners",
    "Software firms"
   ],
   "a": 1,
   "e": "US airlines fell on 16 Dec."
  },
  {
   "l": "Markets",
   "q": "Why did Indian markets fall while US markets later rallied on the same date?",
   "o": [
    "Data error",
    "India closed before the US chip rally; it traded on Tuesday's US sell-off and rate fears",
    "India was closed",
    "Different holidays"
   ],
   "a": 1,
   "e": "Expect a catch-up at today's Indian open."
  },
  {
   "l": "Markets",
   "q": "Which central banks decide today (17 December)?",
   "o": [
    "Fed and RBI",
    "ECB and Bank of England",
    "BoJ only",
    "None"
   ],
   "a": 1,
   "e": "BoJ is Friday."
  },
  {
   "l": "Markets",
   "q": "Foreign investors' provisional flow into Indian equities on 15 December was about:",
   "o": [
    "−₹10,680 crore",
    "+₹10,680 crore",
    "Zero",
    "+₹1 lakh crore"
   ],
   "a": 1,
   "e": "Foreign buying continued even as markets fell."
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
    "8 Dec: the stock hit a record high of about ₹2,029 intraday, up about 5%, on a flat market (MarketsMojo, single source and intraday: check the close). It is up roughly 199% over one year.",
    "Q2 FY27 (reported 26 Oct 2026): first-ever net profit of ₹1.26 cr against a ₹154 cr loss a year earlier.",
    "Revenue ₹1,464 cr (+63% YoY); wholesale volumes 93,211 (+42%); registrations 92,589 (+60%).",
    "Market share slipped to 15.1% in Q2 from 17.2% a year ago, and to 14.65% in November: demand is ahead of capacity.",
    "AURIC (Maharashtra) plant Phase 1 due in Q4 FY27 with 42,000 units/month, taking total capacity to about 77,000/month.",
    "Stock more than tripled in a year: about ₹1,822 in late November (all-time high ₹1,840 on 4 Nov), market cap about ₹72,300 cr.",
    "Macro (11 Dec): Brent fell 6% to $84.77. Cheaper petrol slightly narrows the running-cost advantage of EVs over petrol scooters, but it lifts consumer sentiment and the rupee (cheaper imported cells)."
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
    ],
    [
     "MarketsMojo: Ather hits all-time high",
     "https://www.marketsmojo.com/news/stocks-in-action/ather-energy-ltd-stock-hits-all-time-high-amid-strong-market-performance-4287640"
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
    "Guidance: double-digit volume growth for the next two quarters; exit margins around 19.5%.",
    "Macro (11 Dec): Brent's fall helps tile makers, since gas and fuel are big kiln and freight costs. Morbi players, on spot gas, feel it fastest."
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
    "16 Dec: the Philadelphia semiconductor index jumped 5.99% (all 30 members up; AMD +9.3%, Micron +7.9%, Nvidia +3.4%) after Trump reportedly signalled willingness to export more computing chips to China. Easier China access would be a positive for chip-test demand, but no policy details exist yet. 15 Dec: Nvidia hit a 2026 low. No verified TER close is available.",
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
    ],
    [
     "MarketBeat: TER shares down 5.9%",
     "https://www.marketbeat.com/instant-alerts/price-teradyne-nasdaq-ter-shares-down-59-whats-next-2026-12-07/"
    ],
    [
     "StockTitan: Broadcom Q4 FY2026 results",
     "https://www.stocktitan.net/news/AVGO/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2026-financial-lwpc49w5bb65.html"
    ],
    [
     "Yahoo Finance: Nscale pauses data centre",
     "https://finance.yahoo.com/markets/stocks/articles/caterpillar-sinks-6-nscale-pauses-163444161.html"
    ],
    [
     "TradingKey: Nvidia new low, Oracle surges (15 Dec)",
     "https://tradingkey.com/analysis/stocks/us-stocks/262350149-dow-falls-800-points-nvidia-hits-year-low-oracle-jumps-10-percent-tradingkey"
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
    "16 Dec: auto stocks fell more than 1% in a broad Indian sell-off (Bajaj Auto −2.4%); Brent rebounded 3.6% to $86.18 later that day.",
    "15 Dec: the India–US interim trade deal (17% US tariff, 1,850+ product exemptions; not yet signed) lowers trade uncertainty for exporters. TVS's exports (172,522 units in November) go mostly to Africa, Latin America and Asia, so the direct US impact is limited, but auto components and a firmer rupee matter. Nifty Auto rose 0.8%.",
    "11 Dec: TVS was among the top Sensex/Nifty-universe gainers, up 3.7% to about ₹4,480 (PTI via The Library), as autos led a rally on lower crude (Nifty Auto +1.6%).",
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
    ],
    [
     "The Library Estate (PTI): India closing report, 11 Dec",
     "https://thelibraryestate.com/india-markets-closing-report-sensex-surges-765-points-to-84605-as-a-crude-slide-fuels-an-auto-and-bank-rebound-dec-11-2026/"
    ],
    [
     "Business Standard: Timeline of US tariffs on India",
     "https://www.business-standard.com/economy/news/from-penalties-to-proposed-17-rate-a-timeline-of-us-tariffs-on-india-126121500208_1.html"
    ]
   ]
  }
 ],
 "sk": [
  {
   "s": "teradyne",
   "q": "If US chip exports to China are eased, the likely effect on Teradyne is:",
   "o": [
    "Negative",
    "Positive: more chip production for China means more test demand, and fewer restrictions on Teradyne's own China sales",
    "None",
    "Only robots"
   ],
   "a": 1,
   "e": "But treat it as a hope: no models, volumes or policy were announced."
  },
  {
   "s": "teradyne",
   "q": "Memory makers like Micron rallying matters for Teradyne because:",
   "o": [
    "They compete",
    "HBM and advanced memory require extensive testing; Teradyne sells memory testers",
    "Micron owns Teradyne",
    "No link"
   ],
   "a": 1,
   "e": "Micron's expanded Apple deal points to more memory volume."
  },
  {
   "s": "tvs",
   "q": "Bajaj Auto fell 2.4% on 16 Dec. In a pitch, how would you frame peer moves like this?",
   "o": [
    "Ignore them",
    "Distinguish sector-wide moves (macro, rates, oil) from company-specific ones before drawing conclusions",
    "Sell immediately",
    "Buy immediately"
   ],
   "a": 1,
   "e": "Daily moves rarely change a long-term thesis."
  },
  {
   "s": "tvs",
   "q": "Higher oil (Brent $86) affects TVS mainly through:",
   "o": [
    "Exports",
    "Commodity and fuel costs, and consumer running costs for petrol bikes",
    "Rates only",
    "No effect"
   ],
   "a": 1,
   "e": "It also slightly improves the EV running-cost case, which helps its iQube."
  },
  {
   "s": "ather",
   "q": "Higher oil prices strengthen which part of Ather's pitch?",
   "o": [
    "Valuation",
    "The running-cost advantage of EVs over petrol scooters",
    "Debt",
    "Dividends"
   ],
   "a": 1,
   "e": "It reverses the point from the week when Brent fell."
  },
  {
   "s": "ather",
   "q": "Ather's main competitors by November 2026 EV share are:",
   "o": [
    "Ola and Hero only",
    "TVS (26.24%) and Bajaj (23.41%)",
    "Tesla",
    "Maruti"
   ],
   "a": 1,
   "e": "Ather was third at 14.65%."
  },
  {
   "s": "kajaria",
   "q": "Why does a broad market sell-off matter less for a long-term Kajaria pitch?",
   "o": [
    "It doesn't matter at all",
    "The thesis rests on brand, distribution, capacity and share gains from Morbi; daily moves are noise unless fundamentals change",
    "Kajaria is immune",
    "Tiles don't trade"
   ],
   "a": 1,
   "e": "Separate price from value."
  },
  {
   "s": "kajaria",
   "q": "Higher oil and gas affects Kajaria by:",
   "o": [
    "Lowering costs",
    "Raising kiln fuel and freight costs, a margin risk",
    "Increasing exports",
    "No effect"
   ],
   "a": 1,
   "e": "The opposite of last week's oil fall."
  },
  {
   "s": "varmora",
   "q": "Varmora's ₹245 cr debt repayment helps most in a rising-rate world because:",
   "o": [
    "It lowers revenue",
    "Less debt means less interest cost and less refinancing risk when rates rise",
    "It raises tax",
    "No reason"
   ],
   "a": 1,
   "e": "Deleveraging is valuable when the RBI and Fed are hiking."
  },
  {
   "s": "varmora",
   "q": "Varmora's IPO size was:",
   "o": [
    "₹148 cr",
    "₹708 cr (₹320 cr fresh + ₹388 cr OFS)",
    "₹245 cr",
    "₹1,000 cr"
   ],
   "a": 1,
   "e": "₹148 was the issue price per share."
  }
 ]
};
