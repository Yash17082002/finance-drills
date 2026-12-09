/* Daily content for the Finance Drills page. */
window.DAY = {
 "date": "Wednesday, 9 December 2026",
 "ticker": [
  "Nifty 25,935 · Sensex 84,407 (Tue close)",
  "S&P 500 7,257 (+0.5%) · Nasdaq 24,026 (+0.8%) · Repo 6.00% · USD/INR 92.54"
 ],
 "tracked": [
  "ather",
  "kajaria",
  "varmora",
  "teradyne",
  "tvs"
 ],
 "asof": "US close on Tue 8 Dec; Indian close on Tue 8 Dec; built at about 8 am IST on 9 Dec, before the Indian open. Sections 1–10 below were verified on 7 Dec and still stand; today's update is at the top.",
 "ib": [
  {
   "l": "Fundamentals",
   "q": "A company records ₹30 of stock-based compensation. Which is true?",
   "o": [
    "It reduces cash by ₹30",
    "It lowers EBIT and net income, is added back in CFO as non-cash, and dilutes shareholders instead of using cash",
    "It has no effect on the income statement",
    "It is recorded only in financing cash flow"
   ],
   "a": 1,
   "e": "SBC is a real economic cost paid in shares. Many analysts subtract it from 'adjusted' EBITDA or FCF rather than ignore it, and count the dilution in the share count."
  },
  {
   "l": "Fundamentals",
   "q": "Under Ind AS 116 / IFRS 16, a lessee's operating-style lease moves on balance sheet. Effect on EBITDA?",
   "o": [
    "EBITDA falls",
    "EBITDA rises, because rent is replaced by depreciation (below EBITDA) and interest",
    "No change",
    "EBITDA rises only for short leases"
   ],
   "a": 1,
   "e": "So when comparing EV/EBITDA across firms, include lease liabilities in EV consistently, or use pre-Ind AS 116 EBITDA with leases excluded from EV."
  },
  {
   "l": "Fundamentals",
   "q": "Accrued expenses rise by ₹10 during the year. Effect on cash flow from operations?",
   "o": [
    "−₹10",
    "+₹10",
    "No effect",
    "+₹10 in CFF"
   ],
   "a": 1,
   "e": "An increase in a current liability means an expense was recorded but not yet paid in cash, so CFO adds it back."
  },
  {
   "l": "Fundamentals",
   "q": "Prepaid expenses rise by ₹10. Effect on CFO?",
   "o": [
    "+₹10",
    "−₹10",
    "Nil",
    "−₹10 in CFI"
   ],
   "a": 1,
   "e": "An increase in a current asset uses cash: you paid now for a benefit later."
  },
  {
   "l": "Fundamentals",
   "q": "A company pays a ₹20 dividend. Walk it through the three statements.",
   "o": [
    "NI −20, cash −20",
    "No IS effect; CFF −20; cash −20; retained earnings −20",
    "IS expense of 20 and CFO −20",
    "Only the balance sheet changes, no cash flow"
   ],
   "a": 1,
   "e": "Dividends are a distribution of profit, not an expense. The balance sheet balances: cash (asset) −20 = retained earnings (equity) −20."
  },
  {
   "l": "Fundamentals",
   "q": "Why does capitalising interest during construction flatter reported profit?",
   "o": [
    "It increases revenue",
    "Interest is added to the asset's cost instead of being expensed, so interest expense is lower now (and the cash outflow sits in capex/CFI)",
    "It reduces tax to zero",
    "It is not allowed under Ind AS"
   ],
   "a": 1,
   "e": "The cost comes back later as higher depreciation. Check interest coverage using total interest paid, not just expensed interest."
  },
  {
   "l": "Valuation basics",
   "q": "Why add non-controlling (minority) interest when going from equity value to EV?",
   "o": [
    "It is debt",
    "Consolidated EBITDA includes 100% of subsidiaries, so EV must include the share owned by outsiders too",
    "It is a tax adjustment",
    "Regulators require it"
   ],
   "a": 1,
   "e": "Consistency rule: whatever earnings the multiple's denominator includes, the numerator must pay for."
  },
  {
   "l": "Valuation basics",
   "q": "Why subtract equity-method (associate) investments in the EV bridge?",
   "o": [
    "They are liabilities",
    "Their earnings are not in EBITDA (only a share of net income below EBIT), so their value should not sit in EV",
    "They are always worth zero",
    "They are cash"
   ],
   "a": 1,
   "e": "Alternatively value them separately and add them in a sum-of-the-parts. Same consistency logic as minority interest, in reverse."
  },
  {
   "l": "Valuation basics",
   "q": "100 basic shares, share price ₹100, 10 options with strike ₹50. Diluted shares by the treasury stock method?",
   "o": [
    "110",
    "105",
    "100",
    "95"
   ],
   "a": 1,
   "e": "Exercise proceeds = 10 × 50 = ₹500, which buys back 500/100 = 5 shares. Net new shares = 10 − 5 = 5, so 105 diluted shares."
  },
  {
   "l": "Valuation basics",
   "q": "A convertible bond converts into 20 shares (conversion price ₹50). The share price is ₹80. How do you treat it in diluted shares?",
   "o": [
    "Ignore it",
    "It is in the money: add 20 shares (if-converted) and add back its after-tax interest to earnings for diluted EPS",
    "Add it to debt only",
    "Count 12 shares"
   ],
   "a": 1,
   "e": "Out of the money (price below ₹50), treat it as debt. In the money, treat it as equity, and don't double count it in debt."
  },
  {
   "l": "Valuation basics",
   "q": "Levered beta 1.2, D/E 0.5, tax 25%. Unlevered beta (Hamada)?",
   "o": [
    "0.80",
    "0.87",
    "1.05",
    "1.65"
   ],
   "a": 1,
   "e": "βu = βL / (1 + (1 − t) × D/E) = 1.2 / (1 + 0.75 × 0.5) = 1.2 / 1.375 ≈ 0.87. Unlever peers, take the median, then relever at your target's structure."
  },
  {
   "l": "Valuation basics",
   "q": "Relever an unlevered beta of 0.87 at a target D/E of 1.0 (tax 25%).",
   "o": [
    "0.87",
    "1.53",
    "1.74",
    "1.09"
   ],
   "a": 1,
   "e": "βL = βu × (1 + (1 − t) × D/E) = 0.87 × 1.75 ≈ 1.53. More debt means more equity risk."
  },
  {
   "l": "Valuation basics",
   "q": "What does the mid-year convention do in a DCF?",
   "o": [
    "Discounts each year's cash flow by a full year",
    "Discounts each year's cash flow as if received mid-year (t = 0.5, 1.5 …), which slightly raises value",
    "Removes the terminal value",
    "Changes WACC"
   ],
   "a": 1,
   "e": "Cash comes in through the year, not on 31 March. Be consistent with how you discount the terminal value."
  },
  {
   "l": "Valuation basics",
   "q": "Exit-multiple terminal value is ₹1,000. Next year's FCF after the forecast is ₹60 and WACC is 10%. Implied perpetual growth?",
   "o": [
    "2%",
    "4%",
    "6%",
    "10%"
   ],
   "a": 1,
   "e": "1,000 = 60 / (0.10 − g), so 0.10 − g = 0.06 and g = 4%. Always cross-check your exit multiple against a sensible implied growth rate."
  },
  {
   "l": "Valuation basics",
   "q": "EBIT 200, tax 25%, D&A 50, capex 70, increase in NWC 20. Unlevered FCF?",
   "o": [
    "160",
    "110",
    "130",
    "90"
   ],
   "a": 1,
   "e": "UFCF = EBIT(1 − t) + D&A − capex − ΔNWC = 150 + 50 − 70 − 20 = 110. No interest, since it belongs to all capital providers."
  },
  {
   "l": "Valuation basics",
   "q": "Pre-tax cost of debt 10%, tax rate 25%. After-tax cost of debt for WACC?",
   "o": [
    "10%",
    "7.5%",
    "2.5%",
    "12.5%"
   ],
   "a": 1,
   "e": "Kd × (1 − t) = 7.5%. Interest is tax-deductible, which is the debt tax shield."
  },
  {
   "l": "Intermediate",
   "q": "All-stock deal: acquirer P/E 20x, it pays 15x the target's earnings. First-cut verdict?",
   "o": [
    "Dilutive",
    "Accretive: it issues 'expensive' paper (5% earnings yield) to buy earnings yielding 6.7%",
    "Neutral",
    "Can't say anything"
   ],
   "a": 1,
   "e": "Rule of thumb: in a stock deal, buying at a lower P/E than your own is accretive (ignoring synergies, fees and purchase-accounting changes)."
  },
  {
   "l": "Intermediate",
   "q": "Which synergies do buyers and banks usually trust more?",
   "o": [
    "Revenue synergies",
    "Cost synergies (procurement, overlapping SG&A, plants), because they're more within management's control",
    "Both equally",
    "Neither"
   ],
   "a": 1,
   "e": "Revenue synergies depend on customers' behaviour. Integration costs come first, and synergies are usually phased in over 2–3 years."
  },
  {
   "l": "Intermediate",
   "q": "What is an earn-out?",
   "o": [
    "A break fee",
    "Part of the price paid later only if the target hits agreed targets (e.g. EBITDA)",
    "A financing covenant",
    "A management bonus pool"
   ],
   "a": 1,
   "e": "It bridges a valuation gap between an optimistic seller and a cautious buyer, but disputes over how targets are measured are common."
  },
  {
   "l": "Intermediate",
   "q": "A reverse termination (break) fee is paid by:",
   "o": [
    "The target to the buyer",
    "The buyer to the target, if the deal fails for reasons like financing or regulatory approval",
    "The bank",
    "Shareholders"
   ],
   "a": 1,
   "e": "A regular break fee is paid by the target, for example if it accepts a better offer. Big antitrust-risk deals often carry large reverse fees."
  },
  {
   "l": "Intermediate",
   "q": "Under SEBI's takeover code (SAST 2011), acquiring 25% or more of voting rights in a listed company triggers:",
   "o": [
    "Nothing",
    "A mandatory open offer for at least 26% more of the shares",
    "Delisting",
    "An automatic merger"
   ],
   "a": 1,
   "e": "The idea is to give public shareholders an exit at a fair price when control changes. The open offer price has rules based on recent prices."
  },
  {
   "l": "Intermediate",
   "q": "In a stock deal with a fixed exchange ratio, who bears the risk of the acquirer's share price moving before closing?",
   "o": [
    "The acquirer",
    "The target's shareholders: the value they receive moves with the acquirer's price",
    "Nobody",
    "The bank"
   ],
   "a": 1,
   "e": "With a fixed value (floating ratio), the acquirer bears it through dilution. A collar caps the movement within a range."
  },
  {
   "l": "Advanced",
   "q": "An LBO makes 2.0x MOIC. Approximate IRR over 3 years versus 5 years?",
   "o": [
    "26% vs 15%",
    "15% vs 26%",
    "20% vs 20%",
    "33% vs 20%"
   ],
   "a": 0,
   "e": "2^(1/3) ≈ 1.26 → 26%; 2^(1/5) ≈ 1.149 → 15%. The same multiple over a longer hold means a lower IRR, which is why sponsors care about timing."
  },
  {
   "l": "Advanced",
   "q": "3.0x money in 5 years is roughly what IRR?",
   "o": [
    "20%",
    "25%",
    "30%",
    "60%"
   ],
   "a": 1,
   "e": "3^(1/5) ≈ 1.246, so about 25%. Handy table: 2x/3y ≈ 26%, 2x/5y ≈ 15%, 3x/5y ≈ 25%."
  },
  {
   "l": "Advanced",
   "q": "The three classic levers in an LBO value-creation bridge are:",
   "o": [
    "Fees, taxes, FX",
    "EBITDA growth, multiple expansion, and debt paydown (deleveraging)",
    "Dividends, buybacks, splits",
    "Revenue, capex, NWC"
   ],
   "a": 1,
   "e": "Investors prefer returns from EBITDA growth (operational) over multiple expansion (market luck)."
  },
  {
   "l": "Advanced",
   "q": "Term Loan A versus Term Loan B. Which is correct?",
   "o": [
    "Both are bullet bonds",
    "TLA amortises meaningfully and is held by banks; TLB has minimal amortisation (about 1% a year) with a bullet, and is sold to institutional investors",
    "TLB is always secured second-lien",
    "TLA has the highest rate"
   ],
   "a": 1,
   "e": "TLB carries a higher spread for its longer, back-ended profile. It is the workhorse of sponsor-backed LBOs."
  },
  {
   "l": "Advanced",
   "q": "PE fund with an 8% hurdle, 20% carry and a full GP catch-up. Once LPs pass the hurdle and the catch-up completes, the GP has received:",
   "o": [
    "8% of profits",
    "20% of total profits",
    "20% of profits above 8% only",
    "Nothing"
   ],
   "a": 1,
   "e": "The catch-up sends most or all distributions to the GP until it has 20% of all profits to date. Then the split is 80/20."
  },
  {
   "l": "Advanced",
   "q": "What is a GP clawback?",
   "o": [
    "A fee rebate",
    "A requirement for the GP to return carry it was paid early if, at the end of the fund, it received more than its agreed share",
    "A management fee",
    "A type of covenant"
   ],
   "a": 1,
   "e": "Most relevant under deal-by-deal (American) waterfalls, where early winners can over-pay carry."
  },
  {
   "l": "Advanced",
   "q": "Why do LP-led secondary buyers often pay a discount to NAV?",
   "o": [
    "NAV is always overstated",
    "They provide liquidity to sellers, take on unfunded commitments, and price in time and valuation risk",
    "Regulation",
    "It is tax-free"
   ],
   "a": 1,
   "e": "Discounts widen when markets are stressed. GP-led continuation vehicles are the other big part of the secondaries market."
  },
  {
   "l": "Advanced",
   "q": "A VC invests ₹30 cr for 30% with a 1x non-participating liquidation preference. The company is sold for ₹60 cr. The VC gets?",
   "o": [
    "₹18 cr",
    "₹30 cr",
    "₹48 cr",
    "₹60 cr"
   ],
   "a": 1,
   "e": "It chooses the better of converting (30% × 60 = ₹18 cr) or taking its preference (₹30 cr). At a ₹200 cr exit it would convert and take ₹60 cr."
  },
  {
   "l": "Advanced",
   "q": "An investor puts in ₹20 cr for 20% of a startup. Pre-money valuation?",
   "o": [
    "₹100 cr",
    "₹80 cr",
    "₹120 cr",
    "₹20 cr"
   ],
   "a": 1,
   "e": "Post-money = 20 / 20% = ₹100 cr. Pre-money = post-money − new money = ₹80 cr."
  },
  {
   "l": "Advanced",
   "q": "EBIT ₹120 cr, interest expense ₹30 cr. Interest coverage?",
   "o": [
    "0.25x",
    "4.0x",
    "3.0x",
    "150x"
   ],
   "a": 1,
   "e": "EBIT / interest = 4.0x. Lenders also look at (EBITDA − capex) / interest and fixed-charge coverage."
  },
  {
   "l": "Advanced",
   "q": "Debt ₹500 cr, cash ₹100 cr, EBITDA ₹200 cr. Net leverage?",
   "o": [
    "2.5x",
    "2.0x",
    "3.0x",
    "0.5x"
   ],
   "a": 1,
   "e": "Net debt / EBITDA = 400 / 200 = 2.0x. Covenants usually define 'EBITDA' with add-backs, so read the credit agreement."
  },
  {
   "l": "Advanced",
   "q": "Net margin 10%, asset turnover 1.5x, equity multiplier (assets/equity) 2.0x. ROE (DuPont)?",
   "o": [
    "15%",
    "30%",
    "20%",
    "3%"
   ],
   "a": 1,
   "e": "ROE = 10% × 1.5 × 2.0 = 30%. DuPont shows whether ROE comes from profitability, efficiency or leverage."
  },
  {
   "l": "Advanced",
   "q": "A bond has modified duration 7. Yields rise 50 bp. Approximate price change?",
   "o": [
    "+3.5%",
    "−3.5%",
    "−7%",
    "−0.5%"
   ],
   "a": 1,
   "e": "ΔP/P ≈ −duration × Δy = −7 × 0.5% = −3.5%. Convexity makes the actual fall slightly smaller. Relevant with US 10-year yields near 5%."
  }
 ],
 "brief": {
  "title": "Overnight: Wall Street steadies before the Fed's expected hike; India flat, rupee firmer",
  "lead": "Good morning. After Monday's AI and chip slide, US stocks bounced on Tuesday, led by software and cybersecurity. The Fed's decision lands tonight US time, which is just after midnight in India. India finished flat on expiry day, the rupee gained, and oil steadied around $90. Sections 1–10 below hold the full connected picture (verified on 7 December).",
  "sections": [
   {
    "h": "Overnight and today (about 8 am IST, Wednesday 9 December)",
    "p": [
     "Wall Street recovered on Tuesday. The S&P 500 rose 0.48% to 7,257.08, the Nasdaq 0.84% to 24,026.11 and the Dow 0.63% to 50,738.80. The leaders were software and cybersecurity: SailPoint and Okta rose about 10–11%, CrowdStrike about 6% and Palo Alto almost 5%. Chips did not join in. Nvidia slipped about 0.9% ahead of a Wednesday deadline to file its delayed quarterly report, and Micron fell about 1.9%. [34][35]",
     "*The Fed:* the two-day meeting began on Tuesday. The decision is due Wednesday afternoon in Washington, which is about 12:30 am Thursday in India. Futures price roughly a 95% chance of a quarter-point hike to 4.00–4.25%. The new dot plot matters more than the hike itself: it shows whether more hikes are coming in 2027. The 10-year Treasury yield is about 5.0%; one source has 5.03%, another unchanged at 5.00%. [34][35]",
     "*India:* a flat expiry day. The Nifty edged up 14 points (+0.05%) to 25,935.35, and the Sensex slipped 71 points (−0.08%) to 84,406.94. Banks dragged (Bank Nifty −110 to 64,156), while consumer durables (+2.3%, led by Titan, up about 3%), realty, defence and midcaps (Nifty Midcap +0.8%) found buyers. Analysts say a sustained move above 26,000 is the trigger for the next leg up, with support at 25,500–25,800. [36][37]",
     "*Rupee and oil:* the rupee rose 18 paise to 92.54 per dollar, helped by foreign inflows. HDFC Sky reports foreign investors net bought about $1.36 bn of Indian shares so far in December. [38][36] Brent settled up $0.86 (+0.96%) at $90.75, and WTI at $82.29. **Correction:** yesterday's page said Brent rose to about $92.9 on Monday. Settlement data implies it actually closed near $89.9, so that figure was likely an intraday level. [35][39]",
     "*Coming up:* the Fed decision (early Thursday IST), then US November CPI on Thursday 10 December. Broadcom's results this week are the next read on AI-chip demand, and so on Teradyne. In India, Ather meets investors at a Nomura event in Bengaluru today."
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
     "To sum up: Fed 3.75–4.00% heading to 4.00–4.25% this week; US 10-year near 5%; Brent about $91; RBI repo 6.00% after a 50 bp hike; CPI 6.09%; GDP 7.9%; rupee about 92.5; reserves about $699 billion; Sensex 84,407 and Nifty 25,935 (8 Dec close). The key risks to watch are the Fed decision on 9 December (US time), India's November CPI print in mid-December, and any escalation around Hormuz. Any jump in oil cascades straight into the rupee, bond yields and the RBI's next move."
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
    "92.54",
    "Close, 8 Dec (+18 paise)"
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
    "Decision 9 Dec US (~12:30 am IST 10 Dec); +25 bp ~95% priced"
   ],
   [
    "US 10Y",
    "~5.0%",
    "Close, 8 Dec (5.00–5.03% by source)"
   ],
   [
    "Brent",
    "$90.75",
    "Settle, 8 Dec (+0.96%); WTI $82.29"
   ],
   [
    "Sensex / Nifty",
    "84,407 / 25,935",
    "Close, 8 Dec"
   ],
   [
    "Next big events",
    "Fed 9 Dec · CPI 10 Dec",
    "US dates"
   ],
   [
    "S&P 500 / Nasdaq (Tue close)",
    "7,257 / 24,026",
    "+0.48% / +0.84%"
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
   ]
  ],
  "chain": [
   "Oil ~$91 (Iran war)",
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
   "q": "How did US indices close on Tuesday 8 December?",
   "o": [
    "All fell more than 1%",
    "All rose: S&P 500 +0.48%, Nasdaq +0.84%, Dow +0.63%",
    "Only the Dow rose",
    "They were closed"
   ],
   "a": 1,
   "e": "A rebound after Monday's AI and chip sell-off, led by software and cybersecurity rather than chips."
  },
  {
   "l": "Markets",
   "q": "Which group led Tuesday's US rebound?",
   "o": [
    "Semiconductors",
    "Cybersecurity and software (SailPoint, Okta, CrowdStrike, Palo Alto)",
    "Energy",
    "Banks"
   ],
   "a": 1,
   "e": "Chips lagged: Nvidia −0.9%, Micron −1.9%. That rotation matters for semiconductor-test names like Teradyne."
  },
  {
   "l": "Markets",
   "q": "What is the market pricing for the Fed decision this week?",
   "o": [
    "A 25 bp cut",
    "About a 95% chance of a 25 bp hike to 4.00–4.25%",
    "No change",
    "A 50 bp cut"
   ],
   "a": 1,
   "e": "The Fed has turned from cuts to hikes because inflation has re-accelerated with oil. Watch the dot plot for 2027."
  },
  {
   "l": "Markets",
   "q": "When will Indian investors know the Fed decision?",
   "o": [
    "Wednesday 9 am IST",
    "About 12:30 am IST on Thursday (Wednesday 2 pm Washington time)",
    "Friday",
    "It has already happened"
   ],
   "a": 1,
   "e": "So Thursday's Indian open is the first session to react. US CPI follows on Thursday."
  },
  {
   "l": "Markets",
   "q": "How did the Nifty and Sensex close on 8 December?",
   "o": [
    "Both up more than 1%",
    "Nifty +0.05% at 25,935; Sensex −0.08% at 84,407",
    "Both down 1%",
    "Nifty down 300 points"
   ],
   "a": 1,
   "e": "A flat expiry day: banks fell, consumer durables, realty and midcaps rose."
  },
  {
   "l": "Markets",
   "q": "Which Nifty level do analysts call the trigger for the next leg up?",
   "o": [
    "24,000",
    "A sustained move above 26,000",
    "27,500",
    "25,000"
   ],
   "a": 1,
   "e": "Support is cited at 25,500–25,800 (Religare)."
  },
  {
   "l": "Markets",
   "q": "The rupee on 8 December:",
   "o": [
    "Fell to a record low of 94",
    "Rose 18 paise to 92.54 per dollar",
    "Was unchanged",
    "Fell 50 paise"
   ],
   "a": 1,
   "e": "Foreign equity inflows (about $1.36 bn so far in December, per HDFC Sky) are supporting it despite a strong dollar."
  },
  {
   "l": "Markets",
   "q": "Brent settled where on 8 December?",
   "o": [
    "$96.55",
    "$90.75 (+0.96%)",
    "$82.29",
    "$60"
   ],
   "a": 1,
   "e": "$82.29 was WTI. $96.55 was the 2 December high. Oil is torn between tanker attacks (risk) and surplus forecasts for 2027."
  },
  {
   "l": "Markets",
   "q": "Brent at $90.75 and WTI at $82.29 implies a Brent–WTI spread of about:",
   "o": [
    "$2",
    "$8.5",
    "$15",
    "$0"
   ],
   "a": 1,
   "e": "90.75 − 82.29 = $8.46. Brent is the benchmark for India's crude basket, so it is the one that drives India's import bill."
  },
  {
   "l": "Markets",
   "q": "A rate hike by the Fed while the RBI is also hiking. The main channel to the rupee is:",
   "o": [
    "None",
    "The rate differential: a higher US rate narrows India's yield advantage, which can pull debt flows out and weaken the rupee",
    "Higher Indian exports immediately",
    "Gold prices only"
   ],
   "a": 1,
   "e": "The RBI's 50 bp hike on 4 Dec partly offsets this. Equity inflows have been the bigger support recently."
  },
  {
   "l": "Markets",
   "q": "US 10-year Treasury yield is about 5%. For a 10-year bond with modified duration about 8, a further 25 bp rise means roughly:",
   "o": [
    "+2% price",
    "−2% price",
    "−8% price",
    "No change"
   ],
   "a": 1,
   "e": "−8 × 0.25% ≈ −2%. High yields also raise the discount rate for long-duration growth stocks."
  },
  {
   "l": "Markets",
   "q": "Why did Titan lead Nifty gainers on 8 December?",
   "o": [
    "Results day",
    "Buying in consumer durables and gold/jewellery stocks (Nifty Consumer Durables +2.3%)",
    "A merger",
    "It was added to the Sensex"
   ],
   "a": 1,
   "e": "Rotation into domestic consumption names on a day banks were weak."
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
    "Today (9 Dec): Nomura hosts a physical investor and analyst group meeting with Ather in Bengaluru (public information only).",
    "8 Dec: the stock hit a record high of about ₹2,029 intraday, up about 5%, on a flat market (MarketsMojo, single source and intraday: check the close). It is up roughly 199% over one year.",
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
    "7 Dec: TER fell about 5.9% to about $221.8 (prior close $235.60) in the chip sell-off (MarketBeat). On 8 Dec chips lagged the rebound (Nvidia −0.9%, Micron −1.9%). Broadcom's results this week are the next catalyst. Analyst consensus is 'Moderate Buy' with an average target of about $398 (MarketBeat).",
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
   "s": "ather",
   "q": "What did Ather's stock do on 8 December?",
   "o": [
    "Fell 5%",
    "Hit a record high, around ₹2,029 intraday (up about 5%)",
    "Was suspended",
    "Was flat"
   ],
   "a": 1,
   "e": "It moved on a flat market day. The 1-year gain is about 199%, so valuation is the bear case to prepare for in interviews."
  },
  {
   "s": "ather",
   "q": "Ather's Q2 FY27 was its first quarter with:",
   "o": [
    "Revenue over ₹10,000 cr",
    "A net profit (₹1.26 cr)",
    "A dividend",
    "Exports above 50%"
   ],
   "a": 1,
   "e": "The first-ever net profit, against a ₹154 cr loss a year earlier, on revenue of ₹1,464 cr (+63%)."
  },
  {
   "s": "ather",
   "q": "Ather's AURIC plant Phase 1 adds about how much capacity?",
   "o": [
    "5,000 units/month",
    "42,000 units/month (total about 77,000)",
    "1 lakh/month",
    "None"
   ],
   "a": 1,
   "e": "Due in Q4 FY27. Capacity is the main constraint on market share, which slipped to 14.65% in November."
  },
  {
   "s": "teradyne",
   "q": "Roughly where did TER trade after the 7 December fall?",
   "o": [
    "$400",
    "About $222",
    "$150",
    "$300"
   ],
   "a": 1,
   "e": "Down about 5.9% from $235.60. The analyst consensus target is about $398, so the gap shows how sentiment-driven the stock is."
  },
  {
   "s": "teradyne",
   "q": "Which segment is most of Teradyne's revenue?",
   "o": [
    "Robotics",
    "Semiconductor Test ($1,072 M of $1,306 M in Q3)",
    "Product Test",
    "Software"
   ],
   "a": 1,
   "e": "AI accelerators and HBM memory need more complex testing, which drives the demand."
  },
  {
   "s": "tvs",
   "q": "TVS Motor's November 2026 total sales were:",
   "o": [
    "400,526",
    "581,063 (+12%)",
    "58,950",
    "172,522"
   ],
   "a": 1,
   "e": "400,526 = domestic 2W; 58,950 = EV 2W; 172,522 = exports."
  },
  {
   "s": "tvs",
   "q": "TVS's share of India's electric two-wheeler market in November 2026 was about:",
   "o": [
    "14.65%",
    "26.24% (leader)",
    "5.67%",
    "50%"
   ],
   "a": 1,
   "e": "Bajaj 23.41%, Ather 14.65%. TVS uses ICE profits to fund its EV push."
  },
  {
   "s": "kajaria",
   "q": "Why is the Kajaria–Morbi price gap narrowing?",
   "o": [
    "Kajaria cut prices",
    "Morbi makers raised prices about 35–40% (gas and costs) while Kajaria raised 12–13%",
    "Government price caps",
    "Imports"
   ],
   "a": 1,
   "e": "The gap fell from about 40% to 20–25%, which helps branded players win share."
  },
  {
   "s": "varmora",
   "q": "Where is Varmora's new tile plant?",
   "o": [
    "Morbi",
    "Tezpur, Assam (Allemby Ceramics), the first major tile plant in Northeast India",
    "Chennai",
    "Abroad"
   ],
   "a": 1,
   "e": "Being close to the Northeast market saves freight on heavy tiles."
  },
  {
   "s": "varmora",
   "q": "Varmora's Q2 FY27 EBITDA margin was:",
   "o": [
    "9%",
    "17.0% (+226 bp)",
    "25%",
    "19.5%"
   ],
   "a": 1,
   "e": "19.5% is Kajaria's exit-margin guidance. Varmora's PAT tripled to ₹44 cr."
  }
 ]
};
