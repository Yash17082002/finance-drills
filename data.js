/* Daily content for the Finance Drills page. */
window.DAY = {
 "date": "Thursday, 10 December 2026",
 "ticker": [
  "Nifty 25,963 · Sensex 84,512 (Wed close)",
  "Fed 4.00–4.25% (+25 bp) · S&P 500 7,258 (flat) · Repo 6.00% · USD/INR 92.53"
 ],
 "tracked": [
  "ather",
  "kajaria",
  "varmora",
  "teradyne",
  "tvs"
 ],
 "asof": "US close on Wed 9 Dec (after the Fed); Indian close on Wed 9 Dec; built at about 8 am IST on 10 Dec, before the Indian open. Sections 1–10 below were verified on 7 Dec; today's update at the top supersedes them where they differ.",
 "ib": [
  {
   "l": "Fundamentals",
   "q": "Which inventory method is NOT allowed under Ind AS / IFRS?",
   "o": [
    "FIFO",
    "Weighted average",
    "LIFO",
    "Specific identification"
   ],
   "a": 2,
   "e": "LIFO is allowed under US GAAP but not IFRS/Ind AS. In inflation, LIFO gives higher COGS, lower profit and lower tax, so watch it when comparing US and Indian peers."
  },
  {
   "l": "Fundamentals",
   "q": "A customer prepays ₹100 for a service to be delivered next year. Today's effect?",
   "o": [
    "Revenue +100",
    "Cash +100 and deferred revenue (liability) +100; no revenue yet",
    "Receivables +100",
    "No entry"
   ],
   "a": 1,
   "e": "Revenue is recognised when the service is delivered (Ind AS 115). Growing deferred revenue boosts CFO ahead of earnings, which is common in SaaS."
  },
  {
   "l": "Fundamentals",
   "q": "A machine with book value ₹80 is sold for ₹100. Cash flow statement treatment?",
   "o": [
    "CFO +100",
    "CFO −20 (remove the non-cash gain) and CFI +100",
    "CFI +20 only",
    "CFF +100"
   ],
   "a": 1,
   "e": "The ₹20 gain is in net income, but the cash belongs in investing. Subtract it in CFO so it isn't counted twice."
  },
  {
   "l": "Fundamentals",
   "q": "What are the five steps of revenue recognition under Ind AS 115 / IFRS 15?",
   "o": [
    "Bill, ship, collect, book, audit",
    "Identify the contract → identify performance obligations → set the transaction price → allocate it to obligations → recognise revenue as each obligation is satisfied",
    "Order, invoice, cash, profit, tax",
    "Only cash received counts"
   ],
   "a": 1,
   "e": "It matters for bundles (hardware plus service), long contracts and variable consideration like discounts and rebates."
  },
  {
   "l": "Fundamentals",
   "q": "A lawsuit is possible but not probable. Accounting treatment?",
   "o": [
    "Recognise a provision",
    "Disclose it as a contingent liability in the notes; no provision",
    "Ignore it entirely",
    "Write down equity"
   ],
   "a": 1,
   "e": "Provision if probable and reliably measurable; disclose if possible; ignore if remote. In diligence, read the notes for these."
  },
  {
   "l": "Fundamentals",
   "q": "A marketplace sells ₹1,000 of third-party goods and keeps a 10% commission. As an agent, it reports revenue of:",
   "o": [
    "₹1,000",
    "₹100",
    "₹900",
    "₹1,100"
   ],
   "a": 1,
   "e": "Agents report net (the commission). Principals that control the goods report gross. GMV ≠ revenue, a classic trap with internet companies such as Eternal (Zomato)."
  },
  {
   "l": "Fundamentals",
   "q": "Why do companies report 'adjusted EPS' excluding amortisation of acquired intangibles?",
   "o": [
    "It is a cash cost",
    "It is a non-cash charge created by past acquisitions (purchase accounting), so it makes serial acquirers comparable",
    "It is required by law",
    "It increases tax"
   ],
   "a": 1,
   "e": "Be sceptical: the acquisitions cost real money. Compare adjusted and GAAP numbers and check what else gets added back."
  },
  {
   "l": "Valuation basics",
   "q": "Nifty 50 weights its stocks by:",
   "o": [
    "Total market cap",
    "Free-float market cap",
    "Revenue",
    "Equal weights"
   ],
   "a": 1,
   "e": "Promoter and locked-in holdings are excluded. That's why large promoter-held companies have lower index weights than their total size suggests."
  },
  {
   "l": "Valuation basics",
   "q": "Company: market cap ₹1,000 cr, debt ₹100 cr, cash ₹300 cr. Enterprise value?",
   "o": [
    "₹1,400 cr",
    "₹800 cr",
    "₹1,200 cr",
    "₹1,000 cr"
   ],
   "a": 1,
   "e": "EV = 1,000 + 100 − 300 = ₹800 cr. Net cash makes EV smaller than market cap."
  },
  {
   "l": "Valuation basics",
   "q": "Why did analysts use EV/EBITDAR for airlines and retailers (before Ind AS 116)?",
   "o": [
    "It's required",
    "It adds back rent, so companies that lease and companies that own assets can be compared (with capitalised leases added to EV)",
    "It's simpler",
    "Rent is not a real cost"
   ],
   "a": 1,
   "e": "Since Ind AS 116 most leases sit on the balance sheet anyway. Either way, the numerator and denominator must be consistent."
  },
  {
   "l": "Valuation basics",
   "q": "Which multiple is standard for valuing banks?",
   "o": [
    "EV/EBITDA",
    "P/B (and P/E), often tied to ROE",
    "EV/Sales",
    "EV/EBIT"
   ],
   "a": 1,
   "e": "For a bank, debt is raw material, not financing, so EV is meaningless. Justified P/B = (ROE − g) / (Ke − g)."
  },
  {
   "l": "Valuation basics",
   "q": "Life insurers in India are usually valued on:",
   "o": [
    "EV/EBITDA",
    "Price to embedded value (P/EV) and value of new business (VNB) margin",
    "P/Sales",
    "Dividend yield only"
   ],
   "a": 1,
   "e": "Embedded value = net worth plus the present value of profits from in-force policies. VNB measures how profitable each year's new sales are."
  },
  {
   "l": "Valuation basics",
   "q": "Why are precedent transaction multiples usually higher than trading comps?",
   "o": [
    "Errors",
    "They include a control premium and, often, expected synergies",
    "Old data is always higher",
    "Taxes"
   ],
   "a": 1,
   "e": "Buying control lets the acquirer change strategy and capture synergies, so buyers pay up. Market timing also matters: precedents done at peak valuations inflate the range."
  },
  {
   "l": "Valuation basics",
   "q": "Undisturbed share price ₹100; offer ₹120. Control premium?",
   "o": [
    "16.7%",
    "20%",
    "120%",
    "2%"
   ],
   "a": 1,
   "e": "(120 − 100) / 100 = 20%. Use the 'undisturbed' price from before any leak or rumour."
  },
  {
   "l": "Valuation basics",
   "q": "What does a 'football field' chart show?",
   "o": [
    "Sports stats",
    "Valuation ranges from several methods (comps, precedents, DCF, 52-week range) side by side, for a pitch or fairness opinion",
    "Only DCF output",
    "A deal timeline"
   ],
   "a": 1,
   "e": "The overlap of the bars guides the recommended range. The 52-week range is a reference point, not a valuation method."
  },
  {
   "l": "Valuation basics",
   "q": "In a DCF, terminal value is often what share of EV?",
   "o": [
    "5–10%",
    "About 60–80% or more",
    "Exactly 50%",
    "Under 1%"
   ],
   "a": 1,
   "e": "That's why TV assumptions (g, exit multiple) dominate. Always show sensitivity tables on WACC and g."
  },
  {
   "l": "Valuation basics",
   "q": "An Indian company's FY ends in March. FY26 (to Mar-26) EBITDA ₹100 cr, FY27E ₹120 cr. Calendarised CY26 EBITDA?",
   "o": [
    "₹110 cr",
    "₹115 cr",
    "₹120 cr",
    "₹105 cr"
   ],
   "a": 1,
   "e": "CY26 = Jan–Mar 26 (¼ of FY26) + Apr–Dec 26 (¾ of FY27) = 25 + 90 = ₹115 cr. Calendarise before comparing with December-year-end peers."
  },
  {
   "l": "Intermediate",
   "q": "Acquirer borrows at 8% (25% tax) to buy a target priced at 14.3x earnings. Debt-funded: accretive or dilutive?",
   "o": [
    "Dilutive",
    "Accretive: after-tax cost of debt 6% is below the target's 7% earnings yield",
    "Neutral",
    "Depends only on revenue"
   ],
   "a": 1,
   "e": "For a cash or debt deal, compare the after-tax cost of funds with the target's earnings yield (1/P/E). For a stock deal, compare with the acquirer's own earnings yield."
  },
  {
   "l": "Intermediate",
   "q": "Price ₹500 cr; target's book net assets ₹300 cr; asset write-up ₹50 cr; tax 25% (creates a DTL). Goodwill?",
   "o": [
    "₹150 cr",
    "₹162.5 cr",
    "₹200 cr",
    "₹212.5 cr"
   ],
   "a": 1,
   "e": "Fair value of net assets = 300 + 50 − 12.5 (DTL) = 337.5. Goodwill = 500 − 337.5 = ₹162.5 cr."
  },
  {
   "l": "Intermediate",
   "q": "Acquirer NI ₹100 cr, 50 cr shares (EPS ₹2). Target NI ₹20 cr. Acquirer issues 10 cr new shares. Pro forma EPS?",
   "o": [
    "₹1.83",
    "₹2.00",
    "₹2.40",
    "₹1.67"
   ],
   "a": 1,
   "e": "(100 + 20) / (50 + 10) = 120 / 60 = ₹2.00: EPS-neutral before synergies and deal effects."
  },
  {
   "l": "Intermediate",
   "q": "Acquirer NI ₹100 cr, 50 cr shares. Target NI ₹10 cr; 10 cr new shares issued. Pre-tax synergies needed to break even on EPS (tax 25%)?",
   "o": [
    "₹10 cr",
    "About ₹13.3 cr",
    "₹20 cr",
    "₹7.5 cr"
   ],
   "a": 1,
   "e": "To keep EPS at ₹2 you need NI of 2 × 60 = ₹120 cr, so ₹10 cr after tax, or 10 / 0.75 ≈ ₹13.3 cr pre-tax."
  },
  {
   "l": "Intermediate",
   "q": "Why do acquirers value a target's tax losses (NOLs) with caution?",
   "o": [
    "They're worthless",
    "They can shield future profits, but tax rules (US §382, India §72A and continuity tests) limit their use after a change of control",
    "They count as cash",
    "They're always fully usable"
   ],
   "a": 1,
   "e": "Value them separately: the PV of tax savings within the limits, probability-weighted."
  },
  {
   "l": "Intermediate",
   "q": "A 'bear hug' is:",
   "o": [
    "A defence tactic",
    "An unsolicited offer to the board at a big premium, often made public, to pressure it to negotiate",
    "A break fee",
    "A form of debt"
   ],
   "a": 1,
   "e": "It sits between friendly and hostile. It is often followed by a tender offer if the board refuses."
  },
  {
   "l": "Intermediate",
   "q": "A 'go-shop' clause lets the target:",
   "o": [
    "Never talk to other bidders",
    "Actively solicit better offers for a set period after signing, usually with a lower break fee",
    "Cancel for free",
    "Reprice the deal"
   ],
   "a": 1,
   "e": "It's common in sponsor take-privates, to show the board met its fiduciary duty. A no-shop clause prohibits soliciting."
  },
  {
   "l": "Intermediate",
   "q": "A MAC (material adverse change) clause lets the buyer:",
   "o": [
    "Cut the price whenever it likes",
    "Walk away if the target suffers a significant, lasting adverse event between signing and closing (as defined in the agreement)",
    "Get a break fee",
    "Delay forever"
   ],
   "a": 1,
   "e": "Courts set a high bar. Industry-wide events are usually carved out unless they hit the target disproportionately."
  },
  {
   "l": "Advanced",
   "q": "Buy at 10x EBITDA of ₹100 cr with 60% debt. Exit in 5 years at 10x EBITDA of ₹150 cr, with net debt down to ₹400 cr. MOIC?",
   "o": [
    "1.5x",
    "2.75x",
    "3.75x",
    "2.0x"
   ],
   "a": 1,
   "e": "Equity in = 1,000 × 40% = 400. Exit equity = 1,500 − 400 = 1,100. MOIC = 1,100/400 = 2.75x (IRR about 22%). Returns come from EBITDA growth and deleveraging, with no multiple expansion."
  },
  {
   "l": "Advanced",
   "q": "What is a cash sweep in an LBO?",
   "o": [
    "A dividend to the sponsor",
    "A requirement to use excess free cash flow to prepay debt (often a % of excess cash), speeding up deleveraging",
    "A fee",
    "An equity cure"
   ],
   "a": 1,
   "e": "In models, it sits after mandatory amortisation. Faster paydown boosts equity value at exit but limits flexibility."
  },
  {
   "l": "Advanced",
   "q": "Why do mezzanine lenders often get warrants?",
   "o": [
    "Regulation",
    "An 'equity kicker' that boosts their return in exchange for subordination",
    "To vote on the board",
    "To avoid tax"
   ],
   "a": 1,
   "e": "Mezz target returns sit between senior debt and equity, roughly the mid-teens, from cash interest plus PIK plus warrants."
  },
  {
   "l": "Advanced",
   "q": "A secondary buyout is:",
   "o": [
    "An IPO",
    "A sale of a PE-owned company to another PE firm",
    "A share buyback",
    "A carve-out"
   ],
   "a": 1,
   "e": "Common exits. Critics ask how much value is left for the second sponsor, so buyers focus on operational upside."
  },
  {
   "l": "Advanced",
   "q": "What is 'sweet equity' in a buyout?",
   "o": [
    "Preferred stock",
    "Ordinary shares offered to management at a low entry price, so they share in upside above the sponsor's preferred instruments",
    "Bank debt",
    "Bonus cash"
   ],
   "a": 1,
   "e": "It aligns management with the exit value. The sponsor usually holds most of its money in loan notes or preference shares that rank ahead."
  },
  {
   "l": "Advanced",
   "q": "Typical GP commitment to its own fund is about:",
   "o": [
    "0%",
    "1–3% (sometimes more)",
    "50%",
    "25%"
   ],
   "a": 1,
   "e": "Skin in the game aligns the GP with LPs. Some GPs fund it through management fee waivers."
  },
  {
   "l": "Advanced",
   "q": "VC owns 30% with a 1x participating preferred on a ₹30 cr investment. Exit ₹200 cr. VC receives?",
   "o": [
    "₹60 cr",
    "₹81 cr",
    "₹30 cr",
    "₹90 cr"
   ],
   "a": 1,
   "e": "It takes its ₹30 cr first, then 30% of the remaining 170 (₹51 cr), for ₹81 cr in total: the 'double dip'. Non-participating would have converted for ₹60 cr."
  },
  {
   "l": "Advanced",
   "q": "How does growth equity typically differ from a buyout?",
   "o": [
    "More leverage",
    "Minority stakes in growing, often profitable firms, with little or no leverage and returns driven by growth",
    "Always majority control",
    "Only distressed companies"
   ],
   "a": 1,
   "e": "It uses protective rights (board seat, vetoes, liquidation preference) instead of control."
  },
  {
   "l": "Advanced",
   "q": "A callable bond trades above par. Which yield should you quote to be conservative?",
   "o": [
    "Yield to maturity",
    "Yield to worst (the lowest of yield to call and yield to maturity)",
    "Current yield",
    "Coupon rate"
   ],
   "a": 1,
   "e": "Above par, the issuer is likely to call when rates fall, so yield to call is usually the worst case."
  },
  {
   "l": "Advanced",
   "q": "What is an equity cure in a credit agreement?",
   "o": [
    "Converting debt to equity",
    "The sponsor injecting equity that counts as EBITDA (or debt paydown) to fix a covenant breach",
    "A dividend",
    "A refinancing"
   ],
   "a": 1,
   "e": "It is usually limited, for example to 2 times in 4 quarters and not consecutive quarters, so sponsors can't paper over deep problems."
  }
 ],
 "brief": {
  "title": "Overnight: the Fed hikes to 4.00–4.25% and signals two more in 2027; Broadcom's AI blowout lifts chips after hours",
  "lead": "Good morning. The Fed did what was expected, but the message was hawkish. Officials now see two more hikes next year, yet Wall Street finished flat after erasing a 1.4% drop. After the close, Broadcom's AI numbers and Nvidia's long-delayed filing lifted tech in after-hours trading, and Asia is opening higher. US inflation (CPI) comes out tonight. Sections 1–10 below hold the full connected picture (verified on 7 December); where they differ, today's update at the top is the latest.",
  "sections": [
   {
    "h": "Overnight and today (about 8 am IST, Thursday 10 December)",
    "p": [
     "**The Fed hiked, as expected, and turned more hawkish on 2027.** The FOMC raised the funds rate by 25 bp to 4.00–4.25%, its second hike this cycle, by a unanimous 12–0 vote. The new dot plot moved the median for end-2027 up to 4.6% from 4.1%, which implies two more quarter-point hikes next year; 17 of 18 officials see rates higher than today by end-2027. Officials see PCE inflation at 3.7% this year, easing to 2.4% in 2027, and raised their growth forecasts (GDP 2.9% in 2026). Chair Kevin Warsh said inflation is still too high and the Fed is ready to act. The next meeting is 26–27 January. [40][41]",
     "*How markets took it:* stocks erased a 1.4% intraday fall to finish flat. The S&P 500 closed at 7,258.07 (+0.01%), the Dow at 50,735.17 (−0.01%), the Nasdaq at 24,063.38 (+0.16%) and the Russell 2000 at +0.68%. Micron jumped about 11%, while Microsoft fell about 4%. Treasuries rallied: the 10-year is near 4.97%. Saxo reports markets now price about 75 bp more tightening by June 2027 (single source). [42][43]",
     "*After the bell:* **Broadcom** reported fiscal Q4 revenue of $35.4 bn (+97% YoY), with AI chip revenue of $22.3 bn (+245%). It guided Q1 AI revenue to $26.0 bn and total revenue to about $38.7 bn, and the shares rose about 3% after hours. **Nvidia** finally filed its delayed 10-Q. It disclosed SEC and DOJ investigations into flows of its chips to restricted Chinese buyers, and a material weakness in internal controls. The shares still rose about 3% after hours, because the filing itself removed a big uncertainty. Adobe fell about 5% on weak guidance. [43][44][45][46]",
     "*Why it matters for India and our stocks:* Broadcom's numbers say AI-chip demand is still accelerating. That supports test-equipment makers like **Teradyne**, but it can also pull foreign money back towards AI-heavy markets: Korea's KOSPI opened up 2.5–3.1% this morning. India has been the 'non-AI' destination, so watch foreign flows. One report has GIFT Nifty pointing to a roughly 50-point lower open (single source). [43][52]",
     "*India, Wednesday:* the Nifty rose 0.11% to 25,963.35, its third straight gain, and the Sensex rose 0.13% to 84,512.45. Both gave up most of their intraday gains. IT led (+1.4%; HCL Tech +3.0%, Infosys +2.1%) and PSU banks rose 1.2%. Eternal (Zomato) was the top Nifty gainer at +6.2%. Consumer durables and realty fell about 1.5% each. [47][48] The rupee was flat at 92.53. [49]",
     "*Oil:* Brent fell on a larger-than-expected US crude stock build (+2.4 million barrels), despite fresh tanker incidents near Hormuz. Sources differ on the settlement, at $90.10 (−0.7%) or $89.70 (−1.16%), so call it about $90. The EIA sees Brent averaging $85 in 2027, against about $96 this year. [50][51]",
     "*Today:* US November CPI. A hot print would back the Fed's hawkish dots; a soft one would revive hopes that December's hike is the last for a while. In India, watch whether IT keeps leading after Broadcom."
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
    "92.53",
    "Close, 9 Dec (flat)"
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
    "~4.97%",
    "After the Fed, 9 Dec"
   ],
   [
    "Brent",
    "~$90",
    "Settle, 9 Dec ($89.70–90.10 by source)"
   ],
   [
    "Sensex / Nifty",
    "84,512 / 25,963",
    "Close, 9 Dec"
   ],
   [
    "Next big events",
    "US CPI 10 Dec · FOMC 26–27 Jan",
    "US dates"
   ],
   [
    "S&P 500 / Nasdaq (Wed close)",
    "7,258 / 24,063",
    "+0.01% / +0.16%"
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
   "q": "What did the Fed decide on 9 December 2026?",
   "o": [
    "Held at 3.75–4.00%",
    "Hiked 25 bp to 4.00–4.25%, unanimously (12–0)",
    "Cut 25 bp",
    "Hiked 50 bp"
   ],
   "a": 1,
   "e": "It was the second hike of the cycle. October's meeting had two dissents, both wanting a hike."
  },
  {
   "l": "Markets",
   "q": "The Fed's new median dot for end-2027 is:",
   "o": [
    "4.1%, no more hikes",
    "4.6%, implying two more 25 bp hikes",
    "3.6%, implying cuts",
    "5.5%"
   ],
   "a": 1,
   "e": "It was 4.1% in September. 17 of 18 officials see rates higher than today by end-2027: a hawkish shift."
  },
  {
   "l": "Markets",
   "q": "How did the S&P 500 end on Fed day?",
   "o": [
    "−2%",
    "Flat (+0.01% at 7,258) after erasing a 1.4% intraday drop",
    "+2%",
    "−1.4%"
   ],
   "a": 1,
   "e": "Markets had fully priced the hike. The dots caused the dip, and bargain-hunting in tech caused the recovery."
  },
  {
   "l": "Markets",
   "q": "Broadcom's AI semiconductor revenue in fiscal Q4 2026 was:",
   "o": [
    "$2.2 bn",
    "$22.3 bn (+245% YoY)",
    "$35.4 bn",
    "$125 bn"
   ],
   "a": 1,
   "e": "$35.4 bn was total revenue (+97%). It guided $26.0 bn of AI revenue for Q1, a read-across for AI test demand at Teradyne."
  },
  {
   "l": "Markets",
   "q": "What did Nvidia's delayed 10-Q disclose?",
   "o": [
    "A share split",
    "SEC/DOJ investigations into chip flows to restricted Chinese buyers, and a material weakness in internal controls",
    "A dividend cut",
    "A merger"
   ],
   "a": 1,
   "e": "The shares still rose about 3% after hours because the filing removed the deadline risk. A good example of 'uncertainty is worse than bad news'."
  },
  {
   "l": "Markets",
   "q": "What is a 'material weakness' in internal controls?",
   "o": [
    "A sales decline",
    "A deficiency that creates a reasonable possibility that a material misstatement of the financial statements won't be prevented or caught in time",
    "A bond default",
    "A tax dispute"
   ],
   "a": 1,
   "e": "Auditors and investors take it seriously: it raises the risk of future restatements and usually costs a valuation discount until it is fixed."
  },
  {
   "l": "Markets",
   "q": "Indian markets on 9 December:",
   "o": [
    "Fell 1%",
    "Nifty +0.11% to 25,963 and Sensex +0.13% to 84,512, led by IT",
    "Were shut",
    "Nifty fell below 25,500"
   ],
   "a": 1,
   "e": "The Nifty's third straight gain. Eternal (+6.2%) and HCL Tech (+3.0%) led."
  },
  {
   "l": "Markets",
   "q": "Why can strong Broadcom results be a mixed signal for Indian equities?",
   "o": [
    "They aren't related",
    "They revive the AI trade, which can pull foreign money back to Korea and Taiwan, after India gained as the 'non-AI' market",
    "They raise Indian interest rates",
    "They lower oil prices"
   ],
   "a": 1,
   "e": "Indian IT services can still benefit from AI spending. Watch foreign flows and the KOSPI versus Nifty spread."
  },
  {
   "l": "Markets",
   "q": "Why did Brent fall on 9 December despite tanker incidents near Hormuz?",
   "o": [
    "OPEC cut output",
    "US crude inventories rose more than expected (+2.4 million barrels), and supply forecasts are ample",
    "The Fed cut rates",
    "China banned imports"
   ],
   "a": 1,
   "e": "The EIA sees Brent averaging $85 in 2027, against about $96 this year. Settlement reports differ ($89.70–90.10)."
  },
  {
   "l": "Markets",
   "q": "The Fed hiking while the US 10-year yield fell to about 4.97%. Most likely reading?",
   "o": [
    "The market expects higher long-term inflation",
    "The market believes tighter policy now will cool inflation and growth later, so long yields fall (a bull flattening)",
    "An error",
    "QE has started"
   ],
   "a": 1,
   "e": "Short yields rise or hold on hikes, long yields fall on credibility, so the curve flattens."
  },
  {
   "l": "Markets",
   "q": "What data comes out in the US today (10 December)?",
   "o": [
    "Jobs report",
    "November CPI",
    "GDP",
    "Fed minutes"
   ],
   "a": 1,
   "e": "A hot CPI supports the hawkish 2027 dots; a soft one revives 'one and done' hopes."
  },
  {
   "l": "Markets",
   "q": "The rupee on 9 December:",
   "o": [
    "Fell 1%",
    "Was flat at about 92.53 per dollar",
    "Rose to 90",
    "Hit 95"
   ],
   "a": 1,
   "e": "Dollar sales by a foreign bank were offset by outflows linked to an equity block deal."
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
    "9 Dec: Ather met investors at a Nomura group meeting in Bengaluru (public information only; no new disclosures reported).",
    "8 Dec: the stock hit a record high of about ₹2,029 intraday, up about 5%, on a flat market (MarketsMojo, single source and intraday: check the close). It is up roughly 199% over one year.",
    "Q2 FY27 (reported 26 Oct 2026): first-ever net profit of ₹1.26 cr against a ₹154 cr loss a year earlier.",
    "Revenue ₹1,464 cr (+63% YoY); wholesale volumes 93,211 (+42%); registrations 92,589 (+60%).",
    "Market share slipped to 15.1% in Q2 from 17.2% a year ago, and to 14.65% in November: demand is ahead of capacity.",
    "AURIC (Maharashtra) plant Phase 1 due in Q4 FY27 with 42,000 units/month, taking total capacity to about 77,000/month.",
    "Stock more than tripled in a year: about ₹1,822 in late November (all-time high ₹1,840 on 4 Nov), market cap about ₹72,300 cr.",
    "Macro: the Fed's hawkish 2027 dots keep the dollar firm and the rupee near 92.5, which raises the cost of imported battery cells for EV makers."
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
    "9 Dec: Broadcom, a bellwether for AI chips, reported AI semiconductor revenue of $22.3 bn (+245% YoY) and guided $26.0 bn for next quarter. More AI chips need more test capacity, a direct read-across for Teradyne's Semiconductor Test business (about 82% of Q3 revenue). Nvidia's 10-Q filing removed a sector overhang. Earlier: TER fell about 5.9% to about $222 on 7 Dec in the chip sell-off (MarketBeat).",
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
    "Macro: the Fed's hawkish 2027 dots keep the dollar firm and the rupee near 92.5, which raises the cost of imported battery cells for EV makers."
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
   "q": "Why are Broadcom's results relevant to Teradyne?",
   "o": [
    "Broadcom owns Teradyne",
    "Every AI chip (custom accelerators, networking) must be tested; higher AI chip volumes and complexity mean more demand for Teradyne's testers",
    "They compete in robots",
    "No link"
   ],
   "a": 1,
   "e": "Broadcom's AI revenue rose 245% to $22.3 bn, with $26.0 bn guided for next quarter. Teradyne's Semiconductor Test business grew 77% in Q3."
  },
  {
   "s": "teradyne",
   "q": "Teradyne's Q4 2026 revenue guidance is:",
   "o": [
    "$5.2 bn",
    "$1.25–1.35 bn",
    "$0.5 bn",
    "$3 bn"
   ],
   "a": 1,
   "e": "$5.2 bn is the FY26 total. Q4 EPS is guided at $1.95–2.25."
  },
  {
   "s": "teradyne",
   "q": "Which risk to a Teradyne pitch does the Nvidia 10-Q highlight?",
   "o": [
    "Robot recalls",
    "Export-control and China exposure in the AI chip supply chain",
    "Rising oil",
    "India tariffs"
   ],
   "a": 1,
   "e": "Restrictions on chip flows to China can reduce demand for test equipment there, so mention it as a key risk in your pitch."
  },
  {
   "s": "ather",
   "q": "How does a stronger dollar affect EV makers like Ather?",
   "o": [
    "No effect",
    "It raises the rupee cost of imported battery cells, a big part of the bill of materials, squeezing margins unless prices rise",
    "It boosts exports only",
    "It lowers interest rates"
   ],
   "a": 1,
   "e": "Localising cells (PLI-ACC scheme) reduces this risk over time."
  },
  {
   "s": "ather",
   "q": "Ather's November 2026 EV market share was:",
   "o": [
    "26.24%",
    "14.65% (third)",
    "5%",
    "40%"
   ],
   "a": 1,
   "e": "TVS 26.24%, Bajaj 23.41%. Capacity, through AURIC Phase 1 in Q4 FY27, is the main bottleneck."
  },
  {
   "s": "tvs",
   "q": "TVS's Q2 FY27 PAT and growth were:",
   "o": [
    "₹1,377 cr (+52%)",
    "₹190 cr",
    "₹2,219 cr",
    "₹44 cr"
   ],
   "a": 0,
   "e": "₹2,219 cr was EBITDA (13.0% margin). Revenue was ₹17,103 cr (+44%)."
  },
  {
   "s": "tvs",
   "q": "TVS's November exports were:",
   "o": [
    "58,950",
    "172,522 (+16%)",
    "400,526",
    "25,953"
   ],
   "a": 1,
   "e": "Exports help diversify demand, mainly to Africa, Latin America and Southeast Asia. A weaker rupee also lifts their rupee value."
  },
  {
   "s": "kajaria",
   "q": "Kajaria's Q2 FY27 EBITDA margin was:",
   "o": [
    "17.0%",
    "19.51%",
    "13%",
    "25%"
   ],
   "a": 1,
   "e": "It was 17.94% a year earlier. Management guides exit margins of about 19.5%."
  },
  {
   "s": "kajaria",
   "q": "Kajaria's capacity plan is to go from about 88 MSM to about:",
   "o": [
    "90 MSM",
    "110 MSM",
    "200 MSM",
    "60 MSM"
   ],
   "a": 1,
   "e": "The Srikalahasti expansion was raised to 12.5 MSM, due by June 2027."
  },
  {
   "s": "varmora",
   "q": "Varmora's IPO was priced at:",
   "o": [
    "₹155",
    "₹148 (it listed at ₹155, +4.7%)",
    "₹708",
    "₹245"
   ],
   "a": 1,
   "e": "₹708 cr was the issue size; ₹245 cr of the fresh money is for debt repayment."
  }
 ]
};
