/* Daily content for the Finance Drills page. */
window.DAY = {
 "date": "Friday, 11 December 2026",
 "ticker": [
  "Nifty 25,719 (−0.94%) · Sensex 83,840 (−0.80%) (Thu close)",
  "S&P 500 7,047 (−2.9%) · Dow −1,587 · US CPI 3.7% · Fed 4.00–4.25% · USD/INR ~92.67"
 ],
 "tracked": [
  "ather",
  "kajaria",
  "varmora",
  "teradyne",
  "tvs"
 ],
 "asof": "US close on Thu 10 Dec; Indian close on Thu 10 Dec; built at about 8 am IST on 11 Dec, before the Indian open. Sections 1–10 below were verified on 7 Dec; today's update at the top supersedes them where they differ.",
 "ib": [
  {
   "l": "Fundamentals",
   "q": "Under Ind AS 16's revaluation model, an upward revaluation of land goes to:",
   "o": [
    "Revenue",
    "Other comprehensive income (revaluation surplus in equity), not profit",
    "Cash flow from operations",
    "Goodwill"
   ],
   "a": 1,
   "e": "It raises book value but not EPS. Analysts often strip revaluation surplus out when comparing ROE and P/B."
  },
  {
   "l": "Fundamentals",
   "q": "Translating a foreign subsidiary's accounts into rupees creates an FX difference. Where does it go?",
   "o": [
    "P&L",
    "OCI (foreign currency translation reserve)",
    "Capex",
    "Deferred tax only"
   ],
   "a": 1,
   "e": "It recycles to P&L only when the subsidiary is sold. Transaction FX gains and losses, on receivables for example, do go through P&L."
  },
  {
   "l": "Fundamentals",
   "q": "A company owns 80% of a subsidiary. Its consolidated income statement shows:",
   "o": [
    "Only 80% of revenue",
    "100% of revenue and costs, then splits net income between owners of the parent and non-controlling interest",
    "Only dividends received",
    "Nothing"
   ],
   "a": 1,
   "e": "EPS uses NI attributable to the parent. That's why minority interest is added in the EV bridge."
  },
  {
   "l": "Fundamentals",
   "q": "NI ₹100 cr, 50 cr shares. Buys back 10 cr shares at ₹20 using cash earning 5% pre-tax (tax 25%). New EPS?",
   "o": [
    "₹2.00",
    "About ₹2.31",
    "₹2.50",
    "₹1.85"
   ],
   "a": 1,
   "e": "Lost interest = 200 × 5% × 0.75 = ₹7.5 cr, so NI = ₹92.5 cr over 40 cr shares = ₹2.31. A buyback is accretive when the earnings yield (10% here, at P/E 10x) beats the after-tax return on cash."
  },
  {
   "l": "Fundamentals",
   "q": "A 1:2 stock split (each share becomes two). Effect on market cap and EPS?",
   "o": [
    "Market cap doubles",
    "Market cap unchanged (in theory); share count doubles, EPS and price halve",
    "EPS doubles",
    "Cash falls"
   ],
   "a": 1,
   "e": "No value change, just more, cheaper shares. Restate per-share history for comparability."
  },
  {
   "l": "Fundamentals",
   "q": "In India, a bonus issue:",
   "o": [
    "Raises cash",
    "Moves reserves into share capital and issues free shares pro rata; no cash changes hands",
    "Is a dividend paid in cash",
    "Reduces equity"
   ],
   "a": 1,
   "e": "Like a split economically. Total equity is unchanged; only its composition changes."
  },
  {
   "l": "Corporate finance",
   "q": "Share price ₹100. Rights issue: 1 new share for every 4 held, at ₹80. Theoretical ex-rights price (TERP)?",
   "o": [
    "₹96",
    "₹90",
    "₹80",
    "₹100"
   ],
   "a": 0,
   "e": "TERP = (4 × 100 + 1 × 80) / 5 = ₹96. Shareholders who take up their rights lose no value. Those who don't should sell the rights."
  },
  {
   "l": "Valuation basics",
   "q": "What distinguishes tangible book value from book value?",
   "o": [
    "Nothing",
    "Tangible BV excludes goodwill and intangibles, a stricter measure of loss-absorbing capital",
    "It includes off-balance-sheet items",
    "It uses market prices"
   ],
   "a": 1,
   "e": "Used for banks and acquisitive companies. P/TBV is common in bank M&A."
  },
  {
   "l": "Valuation basics",
   "q": "ROIC versus ROE: which is true?",
   "o": [
    "They're identical",
    "ROIC = NOPAT / invested capital (debt + equity), capital-structure neutral; ROE = NI / equity, inflated by leverage",
    "ROE ignores net income",
    "ROIC includes interest expense"
   ],
   "a": 1,
   "e": "Compare ROIC with WACC to judge value creation. Compare ROE with the cost of equity."
  },
  {
   "l": "Valuation basics",
   "q": "ROIC 15% and a reinvestment rate (net investment / NOPAT) of 40%. Sustainable NOPAT growth?",
   "o": [
    "6%",
    "15%",
    "40%",
    "9%"
   ],
   "a": 0,
   "e": "g = ROIC × reinvestment rate = 15% × 40% = 6%. Growth has to be paid for with reinvestment."
  },
  {
   "l": "Valuation basics",
   "q": "Value-driver formula: NOPAT next year ₹100 cr, g 5%, ROIC on new investment 10%, WACC 9%. Terminal value?",
   "o": [
    "₹2,500 cr",
    "₹1,250 cr",
    "₹1,111 cr",
    "₹2,000 cr"
   ],
   "a": 1,
   "e": "TV = NOPAT × (1 − g/ROIC) / (WACC − g) = 100 × 0.5 / 0.04 = ₹1,250 cr. It ties growth to the reinvestment it needs."
  },
  {
   "l": "Valuation basics",
   "q": "If ROIC on new investment equals WACC, faster growth:",
   "o": [
    "Always adds value",
    "Adds no value: the return only covers the cost of capital",
    "Destroys value",
    "Doubles value"
   ],
   "a": 1,
   "e": "Growth creates value only when ROIC > WACC. Below WACC, growing faster destroys value."
  },
  {
   "l": "Valuation basics",
   "q": "Adjusted present value (APV) values a firm as:",
   "o": [
    "Equity minus debt",
    "Unlevered firm value plus the PV of financing side effects (mainly interest tax shields)",
    "EBITDA × multiple",
    "Book value"
   ],
   "a": 1,
   "e": "Useful when the capital structure changes over time, as in LBOs, where a constant-WACC DCF is awkward."
  },
  {
   "l": "Valuation basics",
   "q": "Unlevered value ₹1,000 cr; permanent debt ₹400 cr; tax 25%. APV (ignoring distress costs)?",
   "o": [
    "₹1,000 cr",
    "₹1,100 cr",
    "₹1,400 cr",
    "₹1,025 cr"
   ],
   "a": 1,
   "e": "PV of a perpetual tax shield = t × D = 25% × 400 = ₹100 cr, so APV = ₹1,100 cr."
  },
  {
   "l": "Valuation basics",
   "q": "Why add a size premium to the cost of equity for a small private company?",
   "o": [
    "Regulation",
    "Small firms historically showed higher returns and risk than CAPM predicts, so a build-up method adds a premium",
    "They have lower beta",
    "Tax"
   ],
   "a": 1,
   "e": "It's debated, but common in valuation practice alongside company-specific risk premiums."
  },
  {
   "l": "Valuation basics",
   "q": "DLOM in a private-company valuation stands for:",
   "o": [
    "Debt limit on margin",
    "Discount for lack of marketability: shares that can't easily be sold are worth less than listed equivalents",
    "Dividend levy",
    "Deferred loss"
   ],
   "a": 1,
   "e": "Typical DLOMs are 10–30%, depending on how long until an exit."
  },
  {
   "l": "Valuation basics",
   "q": "A minority-interest discount is the mirror image of a:",
   "o": [
    "Liquidity premium",
    "Control premium",
    "Tax shield",
    "Size premium"
   ],
   "a": 1,
   "e": "A minority stake can't direct strategy or cash flows, so it's worth less per share than control."
  },
  {
   "l": "Equity research",
   "q": "Target price ₹1,200, current price ₹1,000, expected dividend ₹20. Expected 12-month total return?",
   "o": [
    "20%",
    "22%",
    "2%",
    "12%"
   ],
   "a": 1,
   "e": "(1,200 − 1,000 + 20) / 1,000 = 22%. Brokers rate BUY when this exceeds a threshold, often 10–15%."
  },
  {
   "l": "ECM",
   "q": "What is a greenshoe option in an IPO?",
   "o": [
    "A discount for retail",
    "An over-allotment option (usually up to 15% more shares) that lets the stabilising agent support the price after listing",
    "A lock-up",
    "A dividend"
   ],
   "a": 1,
   "e": "If the price falls, the bank buys shares in the market to cover the short. If it rises, it exercises the option."
  },
  {
   "l": "ECM",
   "q": "In India, anchor investors in an IPO have shares locked in:",
   "o": [
    "None",
    "50% for 30 days and 50% for 90 days after allotment",
    "1 year",
    "5 years"
   ],
   "a": 1,
   "e": "SEBI extended the lock-in for the remaining 50% to 90 days in 2022, to limit early selling."
  },
  {
   "l": "ECM",
   "q": "Why are IPOs often priced at a discount to fair value ('underpricing')?",
   "o": [
    "Mistakes",
    "To ensure demand and a good debut, compensate investors for information asymmetry, and build after-market support",
    "Regulation",
    "Taxes"
   ],
   "a": 1,
   "e": "The cost falls on the selling shareholders ('money left on the table'), but a broken issue is worse."
  },
  {
   "l": "ECM",
   "q": "A QIP (qualified institutions placement) in India is:",
   "o": [
    "A retail IPO",
    "A fast equity raise by a listed company from qualified institutional buyers only, priced off a formula floor based on recent prices",
    "A bond",
    "A rights issue"
   ],
   "a": 1,
   "e": "It's quick because there is no pre-issue SEBI filing. Banks and NBFCs use it often to raise growth capital."
  },
  {
   "l": "ECM",
   "q": "Offer for sale (OFS) versus fresh issue in an IPO:",
   "o": [
    "Both raise money for the company",
    "OFS proceeds go to selling shareholders; a fresh issue raises money for the company",
    "OFS is debt",
    "Identical"
   ],
   "a": 1,
   "e": "Investors look at the mix. A heavy OFS can signal promoters or PE cashing out, as in Varmora's ₹388 cr OFS."
  },
  {
   "l": "DCM",
   "q": "Why would a company issue a convertible bond instead of straight debt?",
   "o": [
    "Higher coupon",
    "Lower coupon in exchange for an equity option; potential dilution only if the stock rises",
    "No dilution ever",
    "Required by banks"
   ],
   "a": 1,
   "e": "Popular with growth companies and when volatility is high, because the option is worth more."
  },
  {
   "l": "DCM",
   "q": "Credit spreads widen by 100 bp on a bond with duration 5. Approximate price change?",
   "o": [
    "+5%",
    "−5%",
    "−1%",
    "0%"
   ],
   "a": 1,
   "e": "−duration × Δspread = −5 × 1% = −5%. Thursday's AI-financing scare widened spreads for some tech and data-centre borrowers."
  },
  {
   "l": "DCM",
   "q": "A credit default swap (CDS) is:",
   "o": [
    "An equity derivative",
    "Insurance-like protection: the buyer pays a periodic premium; the seller compensates if the reference borrower defaults",
    "A currency swap",
    "A bond"
   ],
   "a": 1,
   "e": "CDS spreads are a real-time read on default risk. On Thursday, Bloomberg data showed it costs more to insure Oracle's debt than the average junk-bond spread."
  },
  {
   "l": "DCM",
   "q": "A high-yield bond is 'NC3'. This means:",
   "o": [
    "No coupon for 3 years",
    "Non-callable for 3 years, after which the issuer can redeem at set call premiums",
    "3-year maturity",
    "3x leverage"
   ],
   "a": 1,
   "e": "Call protection compensates investors for reinvestment risk. Typical structures are NC3 on a 7- or 8-year bond."
  },
  {
   "l": "Advanced",
   "q": "Which target is most suitable for an LBO?",
   "o": [
    "A high-growth, cash-burning startup",
    "A mature business with stable cash flows, low capex, strong market position and cost-cutting room",
    "A company with heavy cyclical capex",
    "A bank"
   ],
   "a": 1,
   "e": "Stable FCF services debt. Assets that lenders value support borrowing."
  },
  {
   "l": "Advanced",
   "q": "All else equal, a higher entry multiple in an LBO:",
   "o": [
    "Raises IRR",
    "Lowers IRR, unless the exit multiple also rises",
    "Has no effect",
    "Lowers leverage needed"
   ],
   "a": 1,
   "e": "More equity per unit of EBITDA. Sponsors model exit = entry to avoid relying on multiple expansion."
  },
  {
   "l": "Advanced",
   "q": "A dividend recap in year 2 of an LBO usually:",
   "o": [
    "Lowers IRR",
    "Raises IRR (cash comes back earlier) while MOIC may be similar or lower",
    "Has no effect",
    "Reduces debt"
   ],
   "a": 1,
   "e": "Time value: early distributions lift IRR. It also raises leverage and risk, and lenders' appetite depends on the market."
  },
  {
   "l": "Advanced",
   "q": "Why do LPs push for monitoring and transaction fees to offset management fees?",
   "o": [
    "Tax",
    "Fees charged to portfolio companies are paid out of the LPs' own investment, so offsets (often 100%) prevent the GP being paid twice",
    "Regulation in India",
    "They raise IRR for GPs"
   ],
   "a": 1,
   "e": "The ILPA principles recommend a full offset. It is common now."
  },
  {
   "l": "Advanced",
   "q": "Recycling provisions in a PE fund allow the GP to:",
   "o": [
    "Charge extra fees",
    "Reinvest early proceeds (e.g. from quick exits) up to a limit, so more of the LP commitment ends up invested",
    "Avoid the hurdle",
    "Extend the fund forever"
   ],
   "a": 1,
   "e": "This raises total invested capital and potential MOIC. The limit is usually up to around 100–120% of commitments."
  },
  {
   "l": "Advanced",
   "q": "A NAV loan in private equity is:",
   "o": [
    "A loan to an LP",
    "Fund-level borrowing secured on the portfolio's net asset value, used for liquidity, follow-ons or early distributions",
    "A mortgage",
    "A bridge to an IPO"
   ],
   "a": 1,
   "e": "It has grown as exits slowed. LPs worry about adding leverage on top of leveraged portfolio companies."
  },
  {
   "l": "Restructuring",
   "q": "Under India's Insolvency and Bankruptcy Code, a resolution plan needs approval from:",
   "o": [
    "A simple majority of shareholders",
    "At least 66% of the committee of creditors (by voting share), with resolution targeted within 330 days",
    "The RBI only",
    "All creditors unanimously"
   ],
   "a": 1,
   "e": "Financial creditors run the process. In practice timelines often stretch, and haircuts vary widely."
  },
  {
   "l": "Restructuring",
   "q": "DIP (debtor-in-possession) financing in a US Chapter 11 typically:",
   "o": [
    "Ranks last",
    "Gets super-priority (often priming existing liens) to attract new money into a bankrupt company",
    "Is equity",
    "Is illegal"
   ],
   "a": 1,
   "e": "It funds operations during the case. Lenders often use 'roll-ups' to elevate their old claims."
  }
 ],
 "brief": {
  "title": "Overnight: Wall Street's worst day in weeks; inflation, a hawkish Fed and an AI financing scare hit together",
  "lead": "Good morning. The US had a rough Thursday: the Dow lost almost 1,600 points and the S&P 500 fell about 3%. US inflation came in as expected, but at 3.7% it is too high for a Fed that has just signalled more hikes. Then an AI data-centre project tied to a $45 bn deal paused for lack of financing, which spooked AI stocks. India had already fallen on Thursday and is likely to open under pressure today. Sections 1–10 below hold the full connected picture (verified on 7 December); today's update at the top supersedes them where they differ.",
  "sections": [
   {
    "h": "Overnight and today (about 8 am IST, Friday 11 December)",
    "p": [
     "**US inflation, November:** headline CPI fell 0.1% on the month, as gasoline dropped 8.6%. The annual rate eased to 3.7% from 4.1% in October. Core CPI rose 0.2% on the month and 2.9% on the year, in line with forecasts. Food (+0.5% m/m) and shelter (+0.4%) are still rising, and energy is up 13.9% from a year ago. So inflation is cooling only because of oil, which gives the Fed little comfort after it signalled two more hikes in 2027. [53][60]",
     "**Wall Street's worst day in weeks:** the S&P 500 fell 2.91% to 7,046.57, the Dow 3.13% (−1,586.58) to 49,148.59, the Nasdaq 3.03% to 23,334.34 and the Russell 2000 2.99%. Nearly 95% of S&P 500 stocks fell. The S&P is now about 9.9% below its record and down 3.4% this week, and the VIX jumped about 27% to 26.2. Futures price roughly an 80% chance of another hike in January (single source). [54][55][59]",
     "*The AI financing scare:* Nscale said it is doing a 'managed ramp-down' at its West Virginia data-centre campus while it arranges project financing, expected to close in Q1 2027. The campus underpins Anthropic's roughly $45 bn compute deal. Caterpillar, which is supplying generators, fell about 6%; neocloud stocks fell, and Nvidia neared a 2026 low. Bloomberg data showed insuring Oracle's debt now costs more than the average junk-bond spread. The lesson: AI capex depends on credit markets staying open. Broadcom still rose about 2% after its strong results. [55][56][59]",
     "*India, Thursday:* the Nifty fell 0.94% (−243.90) to 25,719.45, ending a four-day winning streak, and the Sensex fell 0.80% (−672.68) to 83,839.77. All 16 sectoral indices were red. Reliance (about −3.5%), JSW Steel (−3.3%) and HCL Tech (−2.4%) dragged; IT fell 1.9% after an 8.8% four-day rally. BEL, Grasim and M&M rose. The rupee weakened about 0.15% to roughly 92.67 per dollar (single source). [57][58]",
     "*Oil:* Brent traded around $89.5–90 on Thursday, set for a weekly loss as supply forecasts outweigh tanker attacks. Settlement not confirmed by two sources. *Today:* expect pressure at the Indian open after the US sell-off. India's November CPI is due on Monday 15 December, the next test for the RBI after its 50 bp hike."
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
     "To sum up: Fed now 4.00–4.25% after the 9 Dec hike; US 10-year near 5%; Brent about $91; RBI repo 6.00% after a 50 bp hike; CPI 6.09%; GDP 7.9%; rupee about 92.5; reserves about $699 billion; Sensex 84,407 and Nifty 25,935 (8 Dec close). The key risks to watch are the Fed decision on 9 December (US time), India's November CPI print in mid-December, and any escalation around Hormuz. Any jump in oil cascades straight into the rupee, bond yields and the RBI's next move."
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
    "~92.67",
    "Close, 10 Dec (−0.15%; single source)"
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
    "4.00–4.25%",
    "+25 bp on 9 Dec (12–0); 2027 median dot 4.6%"
   ],
   [
    "US 10Y",
    "~4.93%",
    "Close, 10 Dec"
   ],
   [
    "Brent",
    "~$89.5–90",
    "10 Dec (settle unconfirmed)"
   ],
   [
    "Sensex / Nifty",
    "83,840 / 25,719",
    "Close, 10 Dec (−0.80% / −0.94%)"
   ],
   [
    "Next big events",
    "India CPI 15 Dec · FOMC 26–27 Jan",
    ""
   ],
   [
    "US CPI (Nov)",
    "3.7% y/y · core 2.9%",
    "Headline −0.1% m/m"
   ],
   [
    "S&P 500 / Nasdaq (Thu close)",
    "7,047 / 23,334",
    "−2.91% / −3.03%"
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
   ]
  ],
  "chain": [
   "Oil ~$90 (Iran war)",
   "Import bill ↑ CAD ↑",
   "Rupee pressure",
   "CPI 6.09%",
   "RBI repo 6.00%",
   "G-sec ~7.31%",
   "Equities: FPI rotation"
  ]
 },
 "mk": [
  {
   "l": "Markets",
   "q": "US November CPI (year on year) was:",
   "o": [
    "4.1%",
    "3.7% (core 2.9%)",
    "2.0%",
    "5%"
   ],
   "a": 1,
   "e": "Down from 4.1% in October, but almost entirely because gasoline fell 8.6%. Core rose 0.2% on the month."
  },
  {
   "l": "Markets",
   "q": "Why didn't a falling headline CPI calm markets?",
   "o": [
    "It rose",
    "The drop came from volatile energy; food and shelter kept rising, and 3.7% is still far above the 2% target, right after a hawkish Fed",
    "CPI was delayed",
    "The Fed cut rates"
   ],
   "a": 1,
   "e": "Markets look through energy to core and services. Energy is still up 13.9% from a year ago."
  },
  {
   "l": "Markets",
   "q": "How much did the S&P 500 fall on 10 December?",
   "o": [
    "0.3%",
    "2.91% (to 7,046.57)",
    "10%",
    "It rose"
   ],
   "a": 1,
   "e": "The Dow fell 1,586.58 points (−3.13%) and the Nasdaq 3.03%. About 95% of S&P stocks declined."
  },
  {
   "l": "Markets",
   "q": "What triggered the AI-stock sell-off on 10 December?",
   "o": [
    "Nvidia results",
    "Nscale pausing its West Virginia data-centre build (linked to a $45 bn Anthropic deal) while it seeks project financing",
    "A chip export ban",
    "Broadcom's guidance"
   ],
   "a": 1,
   "e": "It raised doubts about how AI capex will be funded. Caterpillar (generator supplier) fell about 6%."
  },
  {
   "l": "Markets",
   "q": "What does a VIX jump from about 21 to 26 signal?",
   "o": [
    "Lower volatility expected",
    "Higher expected S&P 500 volatility over the next 30 days (more fear and option demand)",
    "Higher bond yields",
    "A weaker dollar"
   ],
   "a": 1,
   "e": "The VIX is derived from S&P 500 option prices. Above 25–30 usually marks stressed markets."
  },
  {
   "l": "Markets",
   "q": "The cost of insuring Oracle's debt (CDS) exceeding the average junk-bond spread suggests:",
   "o": [
    "Oracle is AAA",
    "Markets see rising credit risk from Oracle's heavy, debt-funded AI build-out",
    "Oil is rising",
    "Rates will be cut"
   ],
   "a": 1,
   "e": "Credit markets often flag stress before equity markets. Watch CDS and bond spreads."
  },
  {
   "l": "Markets",
   "q": "Nifty and Sensex on 10 December:",
   "o": [
    "Rose 1%",
    "Nifty −0.94% to 25,719; Sensex −0.80% to 83,840; all sectors red",
    "Flat",
    "Nifty −5%"
   ],
   "a": 1,
   "e": "It snapped a four-day winning streak after the hawkish Fed. Reliance and IT dragged."
  },
  {
   "l": "Markets",
   "q": "Nifty IT fell 1.9% on 10 December after rising how much over the previous four sessions?",
   "o": [
    "1%",
    "About 8.8%",
    "20%",
    "0%"
   ],
   "a": 1,
   "e": "Profit-taking after a sharp rally. AI headlines move Indian IT in both directions."
  },
  {
   "l": "Markets",
   "q": "Which falling US index measures small caps?",
   "o": [
    "Dow",
    "Russell 2000 (−2.99%)",
    "Nasdaq 100",
    "S&P 500"
   ],
   "a": 1,
   "e": "Small caps are more sensitive to rates, because more of their debt is floating-rate."
  },
  {
   "l": "Markets",
   "q": "After CPI and the Fed, futures priced roughly what chance of another hike in January?",
   "o": [
    "0%",
    "About 80% (single source)",
    "10%",
    "100% cut"
   ],
   "a": 1,
   "e": "Markets now expect the Fed to keep hiking into 2027, in line with the new dots."
  },
  {
   "l": "Markets",
   "q": "Gasoline fell 8.6% in November, yet energy CPI is up 13.9% year on year. Why both?",
   "o": [
    "Data error",
    "Month-on-month falls can follow a big earlier spike: prices are lower than October but still far above a year ago (the Iran war shock)",
    "Tax changes",
    "Seasonal adjustment only"
   ],
   "a": 1,
   "e": "Always separate m/m momentum from y/y base effects."
  },
  {
   "l": "Markets",
   "q": "For India, the main channel from a US sell-off and a firmer dollar is usually:",
   "o": [
    "Higher exports",
    "Foreign outflows and rupee weakness, which also make the RBI more cautious",
    "Lower inflation",
    "Higher GDP"
   ],
   "a": 1,
   "e": "The rupee eased to about 92.67 on Thursday. India's November CPI on 15 December is the next domestic test."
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
    "Macro (10 Dec): Nifty Auto fell with the market (all 16 sectors red); the rupee eased to ~92.67. A firm dollar raises imported battery-cell costs for EV makers."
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
    "10 Dec: AI stocks sold off after Nscale paused its West Virginia data-centre build (behind Anthropic's ~$45 bn compute deal) pending financing, and Nvidia neared a 2026 low. Expect semiconductor-test names like TER to trade with this sentiment. 9 Dec: Broadcom's AI revenue of $22.3 bn (+245%) and $26 bn guide is a positive read-across for test demand. No verified TER close is available for 10 Dec.",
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
    "One broker (Mata Securities, 27 Nov) has a BUY with a ₹5,550 target (49x FY28E EPS of ₹113.37) against a then price of about ₹4,550. Single source; check live price.",
    "Macro (10 Dec): Nifty Auto fell with the market (all 16 sectors red); the rupee eased to ~92.67. A firm dollar raises imported battery-cell costs for EV makers."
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
   "s": "teradyne",
   "q": "How does an AI data-centre financing scare reach Teradyne?",
   "o": [
    "It doesn't",
    "Fewer or delayed data centres could mean fewer AI chips ordered, and so less chip testing; the stock trades on that sentiment",
    "Teradyne builds data centres",
    "Through oil prices"
   ],
   "a": 1,
   "e": "Counterpoint for a pitch: Broadcom just guided AI revenue up to $26 bn next quarter, so demand is still growing."
  },
  {
   "s": "teradyne",
   "q": "Teradyne's Q3 2026 non-GAAP operating margin was:",
   "o": [
    "10%",
    "31.6%",
    "59.1%",
    "5%"
   ],
   "a": 1,
   "e": "59.1% was the gross margin. EPS was $2.29 (+169%)."
  },
  {
   "s": "teradyne",
   "q": "Teradyne's Robotics segment revenue in Q3 2026 was:",
   "o": [
    "$1,072 M",
    "$96 M",
    "$138 M",
    "$500 M"
   ],
   "a": 1,
   "e": "Robotics (Universal Robots, MiR) is small versus Semiconductor Test ($1,072 M). Product Test was $138 M."
  },
  {
   "s": "ather",
   "q": "Ather's Q2 FY27 revenue was:",
   "o": [
    "₹1,464 cr (+63%)",
    "₹17,103 cr",
    "₹399 cr",
    "₹1,468 cr"
   ],
   "a": 0,
   "e": "₹17,103 cr is TVS, ₹399 cr is Varmora, ₹1,468 cr is Kajaria. Watch the near-identical Ather and Kajaria numbers."
  },
  {
   "s": "ather",
   "q": "Ather's Q2 wholesale volume was:",
   "o": [
    "58,950",
    "93,211 (+42%)",
    "581,063",
    "223,556"
   ],
   "a": 1,
   "e": "Registrations were 92,589 (+60%). 223,556 was total November E2W industry registrations."
  },
  {
   "s": "tvs",
   "q": "When is TVS Credit's demerger expected to take effect?",
   "o": [
    "Already done",
    "Appointed date July 2027, subject to NCLT (8–10 months)",
    "Never",
    "2030"
   ],
   "a": 1,
   "e": "Shareholders receive TVS Credit shares pro rata: a spin-off."
  },
  {
   "s": "tvs",
   "q": "TVS's November domestic two-wheeler sales grew by:",
   "o": [
    "54%",
    "10% (to 400,526)",
    "129%",
    "20%"
   ],
   "a": 1,
   "e": "EV 2W grew 54% and 3W 20%."
  },
  {
   "s": "kajaria",
   "q": "Kajaria's guidance for the next two quarters is:",
   "o": [
    "Volume decline",
    "Double-digit volume growth with exit margins around 19.5%",
    "No guidance",
    "Price cuts of 30%"
   ],
   "a": 1,
   "e": "Q2 tile volume grew 10%."
  },
  {
   "s": "varmora",
   "q": "What share of Varmora's H1 FY27 revenue came from GVT and technical products?",
   "o": [
    "20%",
    "87%",
    "50%",
    "100%"
   ],
   "a": 1,
   "e": "Glazed vitrified tiles are higher value than ceramic wall tiles, which supports margins."
  },
  {
   "s": "varmora",
   "q": "Varmora's IPO subscription was:",
   "o": [
    "50x",
    "1.60x",
    "0.9x (undersubscribed)",
    "10x"
   ],
   "a": 1,
   "e": "Modest demand, and it listed only 4.7% above the issue price of ₹148."
  }
 ]
};
