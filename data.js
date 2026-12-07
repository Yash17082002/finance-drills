/* Daily content for the Finance Drills page. Replace this file each day; index.html stays the same. */
window.DAY = {
 "date": "Monday, 7 December 2026 · evening edition",
 "ticker": [
  "Nifty 25,921 · Sensex 84,478",
  "Repo 6.00% · USD/INR 92.72 · Brent ~$92.9 · UST 10Y ~5.0%"
 ],
 "tracked": [
  "ather",
  "kajaria",
  "varmora",
  "teradyne"
 ],
 "asof": "Indian close on 7 Dec 2026 (3:30 pm IST); US market open on 7 Dec (about 8 pm IST); oil as of 7 Dec. Built at about 9:30 pm IST.",
 "ib": [
  {
   "l": "Fundamentals",
   "q": "Inventory worth ₹10 is written down (tax-deductible, tax rate 25%). What happens to cash?",
   "o": [
    "Falls by ₹10",
    "Falls by ₹7.5",
    "Rises by ₹2.5",
    "No change"
   ],
   "a": 2,
   "e": "P&L: pre-tax −10, tax −2.5, NI −7.5. CFS: start at −7.5, add back the non-cash write-down of 10, so cash +2.5 (the tax saving). BS: inventory −10, cash +2.5, so assets −7.5 = retained earnings −7.5."
  },
  {
   "l": "Fundamentals",
   "q": "A company repays ₹50 of debt principal. Which statement shows it, and where?",
   "o": [
    "IS as interest expense",
    "CFF −50; BS cash −50 and debt −50; no IS effect",
    "CFO −50",
    "CFI −50"
   ],
   "a": 1,
   "e": "Principal repayment is a financing outflow. Only interest touches the P&L. Both sides of the balance sheet shrink by 50."
  },
  {
   "l": "Fundamentals",
   "q": "A customer pays ₹40 it owed (accounts receivable). Effect on net income and CFO?",
   "o": [
    "NI +40, CFO +40",
    "NI 0, CFO +40",
    "NI +40, CFO 0",
    "NI 0, CFO 0"
   ],
   "a": 1,
   "e": "The revenue was already booked earlier. Collecting it reduces AR (a current asset), which adds to CFO. BS: cash +40, AR −40."
  },
  {
   "l": "Fundamentals",
   "q": "Prepaid expenses rise by ₹20 (rent paid in advance). Effect on CFO?",
   "o": [
    "+20",
    "−20",
    "0",
    "Only affects CFI"
   ],
   "a": 1,
   "e": "Prepaids are an operating asset. An increase means cash went out before the expense hit the P&L, so it is subtracted in CFO."
  },
  {
   "l": "Fundamentals",
   "q": "A ₹30 dividend is paid. Which is correct?",
   "o": [
    "IS expense of 30",
    "CFF −30, retained earnings −30, no IS effect",
    "CFO −30",
    "CFI −30"
   ],
   "a": 1,
   "e": "Dividends are a distribution of profit, not an expense. They reduce retained earnings and are a financing outflow."
  },
  {
   "l": "Fundamentals",
   "q": "A deferred tax LIABILITY typically arises when:",
   "o": [
    "Tax depreciation is faster than book depreciation",
    "Book depreciation is faster than tax depreciation",
    "The company has tax losses",
    "Dividends exceed profits"
   ],
   "a": 0,
   "e": "Accelerated tax depreciation means lower taxes paid today than book tax expense; the difference is owed later, so a DTL builds up. Tax losses usually create a DTA."
  },
  {
   "l": "Fundamentals",
   "q": "Prices are rising. Compared with LIFO, FIFO gives:",
   "o": [
    "Higher COGS, lower profit",
    "Lower COGS, higher profit and higher taxes",
    "Same profit",
    "Lower inventory on the BS"
   ],
   "a": 1,
   "e": "FIFO expenses the oldest (cheapest) units first, so COGS is lower and profit and taxes are higher; ending inventory is closer to current cost. Ind AS / IFRS do not allow LIFO; US GAAP does."
  },
  {
   "l": "Fundamentals",
   "q": "An asset with book value ₹100 is sold for ₹120. How is the ₹20 gain treated in the CFS?",
   "o": [
    "Added in CFO",
    "Subtracted in CFO, and the full ₹120 shown in CFI",
    "Shown only in CFF",
    "Ignored"
   ],
   "a": 1,
   "e": "The gain is in net income but is not operating cash, so it is subtracted in CFO; the full ₹120 proceeds are an investing inflow. Otherwise you would count the gain twice."
  },
  {
   "l": "Fundamentals",
   "q": "Accrued expenses (e.g. unpaid salaries) rise by ₹15. Effect on CFO?",
   "o": [
    "+15",
    "−15",
    "0",
    "Only on CFF"
   ],
   "a": 0,
   "e": "The expense was booked but not paid, so an increase in an operating liability is added back in CFO."
  },
  {
   "l": "Valuation basics",
   "q": "Unlevered beta 0.9; the target's D/E is 1.0; tax 25%. Relevered beta?",
   "o": [
    "0.90",
    "1.35",
    "1.575",
    "1.80"
   ],
   "a": 2,
   "e": "βL = βu × [1 + (1 − t)·D/E] = 0.9 × (1 + 0.75 × 1.0) = 1.575. More leverage means more equity risk."
  },
  {
   "l": "Valuation basics",
   "q": "A low-leverage company adds a moderate amount of debt. What usually happens to WACC?",
   "o": [
    "Rises immediately",
    "Falls at first (cheaper after-tax debt), then rises as distress risk lifts Ke and Kd",
    "Unchanged in all cases",
    "Falls forever"
   ],
   "a": 1,
   "e": "Trade-off theory: the tax shield lowers WACC up to an optimal structure; beyond it, financial distress costs dominate. (Under MM with no taxes, WACC would not change.)"
  },
  {
   "l": "Valuation basics",
   "q": "The perpetual growth rate in a DCF should generally NOT exceed:",
   "o": [
    "The company's recent growth",
    "Long-run nominal GDP growth of the economy",
    "Its WACC minus 1%",
    "10%"
   ],
   "a": 1,
   "e": "No company can outgrow the economy forever. In practice many analysts cap g near long-run inflation plus real GDP, or the risk-free rate."
  },
  {
   "l": "Valuation basics",
   "q": "Final-year (year 5) EBITDA ₹200 cr, exit multiple 8x, WACC 10%. Present value of the terminal value?",
   "o": [
    "₹1,600 cr",
    "₹1,455 cr",
    "₹993 cr",
    "₹800 cr"
   ],
   "a": 2,
   "e": "TV = 200 × 8 = 1,600 at year 5. PV = 1,600 / 1.10^5 = 1,600 / 1.6105 ≈ 993. Always cross-check the implied perpetual growth rate."
  },
  {
   "l": "Valuation basics",
   "q": "ROIC is 20% and the firm reinvests 30% of NOPAT. Sustainable growth in NOPAT?",
   "o": [
    "3%",
    "6%",
    "14%",
    "20%"
   ],
   "a": 1,
   "e": "g = reinvestment rate × ROIC = 30% × 20% = 6%. This links growth to the capital needed to fund it."
  },
  {
   "l": "Valuation basics",
   "q": "A company's ROIC equals its WACC. What does faster growth do to its value?",
   "o": [
    "Increases it a lot",
    "Nothing: growth only creates value when ROIC > WACC",
    "Always destroys value",
    "Doubles it"
   ],
   "a": 1,
   "e": "Each extra rupee reinvested earns exactly its cost of capital, so NPV of growth is zero. If ROIC < WACC, growth destroys value."
  },
  {
   "l": "Valuation basics",
   "q": "A bank has ROE 16%, sustainable growth 6% and cost of equity 12%. Justified P/B?",
   "o": [
    "1.33x",
    "1.67x",
    "2.00x",
    "1.00x"
   ],
   "a": 1,
   "e": "P/B = (ROE − g) / (Ke − g) = (16 − 6) / (12 − 6) = 10/6 ≈ 1.67x. Banks trade on P/B because book value is close to the value of their financial assets."
  },
  {
   "l": "Valuation basics",
   "q": "Net margin 5%, asset turnover 2.0x, equity multiplier 1.5x. ROE (DuPont)?",
   "o": [
    "10%",
    "15%",
    "7.5%",
    "20%"
   ],
   "a": 1,
   "e": "ROE = margin × turnover × leverage = 5% × 2 × 1.5 = 15%. DuPont shows whether ROE comes from profitability, efficiency or leverage."
  },
  {
   "l": "Valuation basics",
   "q": "Moving from enterprise value to equity value, what do you do with an equity-method investment (associate)?",
   "o": [
    "Subtract it",
    "Add it, because its income is not in EBITDA (so it is not in EV)",
    "Ignore it",
    "Multiply it by the EV/EBITDA multiple"
   ],
   "a": 1,
   "e": "Equity value = EV − net debt − NCI − preferred + associates. Conversely, when computing EV from market cap you subtract associates. Keep numerator and denominator consistent."
  },
  {
   "l": "Valuation basics",
   "q": "A target has large accumulated tax losses (NOLs). Why is their value to an acquirer usually below face value?",
   "o": [
    "They expire immediately",
    "Their use is often restricted after a change of control, and they are worth only the PV of future tax savings",
    "They are taxed twice",
    "They must be paid back"
   ],
   "a": 1,
   "e": "Value NOLs as the present value of tax actually saved, given limits on annual use (e.g. Section 382 in the US) and the timing of future profits."
  },
  {
   "l": "Valuation basics",
   "q": "Which company is the best fit for a sum-of-the-parts (SOTP) valuation?",
   "o": [
    "A single-product SaaS company",
    "A conglomerate with unrelated businesses, such as telecom, retail and energy",
    "A start-up",
    "A savings bank"
   ],
   "a": 1,
   "e": "SOTP values each segment with its own peers and multiples, then subtracts net debt and holdco costs. Conglomerates often trade at a 'holding-company discount' to SOTP."
  },
  {
   "l": "Intermediate",
   "q": "An in-the-money convertible bond under the if-converted method. Which adjustment is correct for diluted EPS?",
   "o": [
    "Add the new shares only",
    "Add the new shares and add back after-tax interest on the bond to net income",
    "Subtract the bond's face value from net income",
    "Ignore it"
   ],
   "a": 1,
   "e": "If converted, the bond disappears, so its interest is no longer paid. Add back interest × (1 − t) to the numerator and the conversion shares to the denominator."
  },
  {
   "l": "Intermediate",
   "q": "Acquirer share price ₹200. It offers ₹50 per target share, paid in stock. Exchange ratio?",
   "o": [
    "4.0",
    "0.25",
    "0.5",
    "2.5"
   ],
   "a": 1,
   "e": "Exchange ratio = offer price per target share / acquirer share price = 50 / 200 = 0.25 acquirer shares per target share."
  },
  {
   "l": "Intermediate",
   "q": "A cash offer of ₹100 per share is announced. The target trades at ₹95. Merger-arbitrage gross spread?",
   "o": [
    "5.0%",
    "5.26%",
    "10%",
    "−5%"
   ],
   "a": 1,
   "e": "Spread = (100 − 95) / 95 ≈ 5.26%. It reflects deal risk (regulatory, financing, shareholder vote) and time to close."
  },
  {
   "l": "Intermediate",
   "q": "In a stock-for-stock deal with a FIXED exchange ratio, who bears the risk of a fall in the acquirer's share price before closing?",
   "o": [
    "The acquirer's lenders",
    "The target's shareholders",
    "The investment bank",
    "Nobody"
   ],
   "a": 1,
   "e": "With a fixed ratio, target holders get a fixed number of shares, so their value falls if the acquirer's price falls. A fixed-value (floating ratio) structure shifts that risk to the acquirer; collars share it."
  },
  {
   "l": "Intermediate",
   "q": "Why do deals include an earn-out?",
   "o": [
    "To avoid paying tax",
    "To bridge a valuation gap: part of the price depends on future performance",
    "To raise debt",
    "To meet listing rules"
   ],
   "a": 1,
   "e": "Common when the seller is more optimistic than the buyer, e.g. founder-led businesses. Risks: disputes over how targets are measured and post-deal integration conflicts."
  },
  {
   "l": "Intermediate",
   "q": "Expected after-tax cost synergies of ₹50 cr a year forever; discount rate 10%; one-time integration cost ₹100 cr. Net value of synergies?",
   "o": [
    "₹500 cr",
    "₹400 cr",
    "₹600 cr",
    "₹50 cr"
   ],
   "a": 1,
   "e": "PV = 50 / 0.10 = 500, less 100 integration cost = 400. Revenue synergies are usually haircut more heavily than cost synergies."
  },
  {
   "l": "Intermediate",
   "q": "Undisturbed share price ₹100; offer price ₹130. Control premium?",
   "o": [
    "23%",
    "30%",
    "130%",
    "13%"
   ],
   "a": 1,
   "e": "Premium = (130 − 100)/100 = 30%, measured against the undisturbed price, i.e. before any leak or rumour."
  },
  {
   "l": "Advanced",
   "q": "LBO sources and uses: purchase enterprise value ₹1,000 cr, fees ₹20 cr, debt raised ₹600 cr. Sponsor equity needed?",
   "o": [
    "₹400 cr",
    "₹420 cr",
    "₹380 cr",
    "₹620 cr"
   ],
   "a": 1,
   "e": "Uses = 1,000 + 20 = 1,020. Sources = debt 600 + equity, so equity = 420. Sources must always equal uses."
  },
  {
   "l": "Advanced",
   "q": "EBITDA ₹150 cr, total debt ₹600 cr, interest ₹50 cr. Total leverage and interest coverage?",
   "o": [
    "4.0x and 3.0x",
    "3.0x and 4.0x",
    "4.0x and 2.0x",
    "0.25x and 3.0x"
   ],
   "a": 0,
   "e": "Leverage = debt/EBITDA = 600/150 = 4.0x. Coverage = EBITDA/interest = 150/50 = 3.0x. Lenders set covenants on both."
  },
  {
   "l": "Advanced",
   "q": "Buy at 10x EBITDA of ₹100 cr (EV 1,000) with ₹600 cr debt. Exit in year 5 at 10x EBITDA of ₹150 cr; debt is paid down to ₹300 cr. MOIC and approximate IRR?",
   "o": [
    "2.0x, ~15%",
    "3.0x, ~25%",
    "3.75x, ~30%",
    "1.5x, ~8%"
   ],
   "a": 1,
   "e": "Entry equity = 400. Exit EV = 1,500, less 300 debt = 1,200 equity. MOIC = 3.0x; IRR = 3^(1/5) − 1 ≈ 24.6%. Returns came from EBITDA growth and deleveraging, not multiple expansion."
  },
  {
   "l": "Advanced",
   "q": "What is PIK (payment-in-kind) interest?",
   "o": [
    "Interest paid in cash monthly",
    "Interest that accrues to the principal instead of being paid in cash",
    "Interest paid in shares of the sponsor",
    "A fee paid to the bank"
   ],
   "a": 1,
   "e": "PIK preserves cash for the borrower but the debt balance compounds. It is common in mezzanine and holdco debt, and carries a higher rate."
  },
  {
   "l": "Advanced",
   "q": "Which anti-dilution protection is MOST favourable to the investor in a down round?",
   "o": [
    "Broad-based weighted average",
    "Narrow-based weighted average",
    "Full ratchet",
    "None"
   ],
   "a": 2,
   "e": "Full ratchet resets the investor's conversion price to the new, lower price, regardless of how many shares are issued. Weighted-average methods adjust only partially."
  },
  {
   "l": "Advanced",
   "q": "A founder owns 60%. A new round sells new shares equal to 20% of the post-money company. Founder's stake afterwards?",
   "o": [
    "40%",
    "48%",
    "50%",
    "60%"
   ],
   "a": 1,
   "e": "Everyone existing is diluted by (1 − 20%) = 0.8. Founder = 60% × 0.8 = 48%."
  },
  {
   "l": "Advanced",
   "q": "Rule of 40 for SaaS: revenue growth 30%, EBITDA margin 5%. Verdict?",
   "o": [
    "Passes (35 ≥ 40)",
    "Fails: 30 + 5 = 35, below 40",
    "Passes, because growth > 25%",
    "Not applicable to SaaS"
   ],
   "a": 1,
   "e": "Growth % + profit margin % should be at least 40. Investors use it to compare growth versus burn trade-offs across SaaS companies (see the SaaS industry primer)."
  },
  {
   "l": "Advanced",
   "q": "A VC insists the new option pool is created in the PRE-money valuation. Who bears that dilution?",
   "o": [
    "The new investor",
    "Existing shareholders only (founders and earlier investors)",
    "Everyone equally",
    "The employees"
   ],
   "a": 1,
   "e": "The 'option pool shuffle': putting the pool pre-money lowers the effective pre-money price for existing holders, while the new investor's post-money stake is protected."
  },
  {
   "l": "Advanced",
   "q": "An LBO target has a strong brand but highly cyclical EBITDA. Which structure is most prudent?",
   "o": [
    "Maximum leverage with tight covenants",
    "Lower leverage, longer maturities, covenant headroom and perhaps more equity",
    "All PIK debt",
    "Short-term bank loans only"
   ],
   "a": 1,
   "e": "Cyclicality raises default risk at the trough. Size debt to trough EBITDA, not peak, and keep liquidity buffers."
  }
 ],
 "brief": {
  "title": "Evening update: Wall Street's AI sell-off deepens before the Fed; oil firms on tanker attacks",
  "lead": "Good evening. Here is the update since this morning. India closed strong, but the US opened weak as the AI trade cracked further. Oil bounced on Gulf tanker attacks, and the Fed and US inflation data are now the next 72 hours' big events. Below the evening section is today's full connected briefing.",
  "sections": [
   {
    "h": "Evening update (about 9:30 pm IST)",
    "p": [
     "Wall Street opened Monday in the red, led by tech. At the open the Nasdaq fell 1.10% to 23,920, the S&P 500 fell 0.52% to 7,259, while the Dow edged up 0.09% to 50,809. Investors are reassessing AI growth before the Fed's last meeting of 2026, and Tesla slid after ending merger talks with SpaceX. [22] Before the open, Nvidia was down about 4% and bitcoin had dropped below $50,000. [26] These are opening levels; the US close will be in tomorrow morning's edition.",
     "Oil bounced. Brent rose 1.4% to about $92.9 and WTI 1.4% to about $84.3, after six possible tanker attacks within about 48 hours off the UAE's east coast, including the Indian-flagged tanker Desh Viraat at Fujairah on 5 December. Capping the rally: the IEA's warning of a possible Q4 supply surplus, Gulf loadings back near 80% of pre-war levels, and Saudi Aramco cutting January prices for Asian buyers. [23]",
     "India stood out. The rupee closed at 92.725 per dollar (+0.26%) on a softer dollar, and Reuters notes India's limited AI exposure shielded its stocks while MSCI's Asia index fell about 1%. On the RBI, ING expects just one more 25 bp hike to a terminal repo of 6.25%, while interest-rate swaps price in at least 50 bp more tightening. [24]",
     "Calendar: the Fed decides on Wednesday 9 December (results come early Thursday 10 December, India time), with markets pricing a 25 bp hike to 4.00–4.25%. US November CPI follows on Thursday 10 December. Broadcom, Adobe and Costco report this week. [25] For your pitches: Ather meets investors at a Nomura group meeting in Bengaluru on 9 December. [27]"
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
    "Nasdaq (open, 7 Dec)",
    "23,920",
    "−1.10% at the open"
   ],
   [
    "Next big events",
    "Fed 9 Dec · CPI 10 Dec",
    "US dates"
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
   ]
  ]
 },
 "mk": [
  {
   "q": "How did the Nasdaq open on Monday 7 December 2026?",
   "o": [
    "Up 1.1%",
    "Down about 1.1% on AI worries",
    "Flat",
    "Down 5%"
   ],
   "a": 1,
   "e": "Down 1.10% to 23,920 at the open; the S&P 500 fell 0.52% and the Dow rose 0.09%. Investors are reassessing AI ahead of the Fed."
  },
  {
   "q": "Why did Brent rise about 1.4% on 7 December?",
   "o": [
    "OPEC+ cut output",
    "A series of tanker attacks off the UAE coast, including an Indian-flagged tanker",
    "US crude stocks fell sharply",
    "The Iran war ended"
   ],
   "a": 1,
   "e": "About six potential attacks in roughly 48 hours near Fujairah, including the Desh Viraat on 5 Dec. A possible Q4 surplus (IEA) and Saudi price cuts cap the rally."
  },
  {
   "q": "What is ING's base case for the RBI's terminal repo rate?",
   "o": [
    "6.00%, no more hikes",
    "6.25%, one more 25 bp hike",
    "6.50%",
    "5.50%, cuts next"
   ],
   "a": 1,
   "e": "ING sees one final 25 bp hike to 6.25%. Interest-rate swaps are more hawkish, pricing at least 50 bp more."
  },
  {
   "q": "When does the Fed announce its December decision, and what is expected?",
   "o": [
    "8 Dec, cut 25 bp",
    "9 Dec (US time), hike 25 bp to 4.00–4.25%",
    "10 Dec, hold",
    "15 Dec, hike 50 bp"
   ],
   "a": 1,
   "e": "A two-day meeting ending Wednesday 9 Dec; in India the decision lands early Thursday 10 Dec. US November CPI is due Thursday 10 Dec."
  },
  {
   "q": "Why did Indian stocks hold up while the rest of Asia fell on 7 Dec?",
   "o": [
    "The RBI cut rates",
    "India has limited AI exposure, plus strong foreign inflows",
    "Oil collapsed",
    "The rupee crashed, boosting exporters"
   ],
   "a": 1,
   "e": "Reuters notes India's low AI exposure insulated it; MSCI Asia fell about 1%. Record November FPI buying (₹1.54 lakh crore) also supports the market."
  },
  {
   "q": "After 4 December, what are the repo, SDF and MSF rates?",
   "o": [
    "5.50 / 5.25 / 5.75",
    "6.00 / 5.75 / 6.25",
    "6.25 / 6.00 / 6.50",
    "6.00 / 3.35 / 6.50"
   ],
   "a": 1,
   "e": "Repo 6.00%, SDF (floor) 5.75%, MSF and Bank Rate (ceiling) 6.25%. The 3.35% fixed reverse repo is dormant."
  },
  {
   "q": "October CPI inflation in India was:",
   "o": [
    "4.5%",
    "5.54%",
    "6.09%",
    "8.94%"
   ],
   "a": 2,
   "e": "6.09%, above the 6% upper band. 5.54% was September, 4.5% is core and 8.94% is food inflation."
  },
  {
   "q": "A weaker US dollar and record FPI inflows mostly affect the rupee how?",
   "o": [
    "Weaken it",
    "Strengthen it",
    "No effect",
    "Only affect forward premia"
   ],
   "a": 1,
   "e": "Dollar supply from FPI buying plus a softer dollar index pushed USD/INR down to 92.725 (rupee +0.26%)."
  },
  {
   "q": "US November payrolls came in at:",
   "o": [
    "+90,000",
    "−6,000",
    "+200,000",
    "−100,000"
   ],
   "a": 1,
   "e": "−6,000 against about +90,000 expected, with 78,000 of downward revisions. Unemployment was 4.0%. Yet the Fed is still expected to hike because inflation is near 4%."
  },
  {
   "q": "What is the 'stagflation dilemma' facing the Fed this week?",
   "o": [
    "Low inflation and strong jobs",
    "Inflation near 4% (PCE 3.8%) while hiring stalls",
    "Deflation and a housing boom",
    "Strong growth and low yields"
   ],
   "a": 1,
   "e": "Hiking fights inflation but risks a weaker labour market; cutting would help jobs but risks entrenched inflation."
  },
  {
   "q": "India's 10-year G-sec yield is about:",
   "o": [
    "6.5%",
    "7.31%",
    "5.0%",
    "8.5%"
   ],
   "a": 1,
   "e": "About 7.31% after the larger RBI hike. The US 10-year is about 5.0%, leaving a spread of only about 2.3 points."
  },
  {
   "q": "Why is a $20 jump in oil especially bad for India?",
   "o": [
    "India exports most of its oil",
    "India imports most of its crude, so the CAD, rupee, CPI and bond yields all worsen",
    "It only affects the US",
    "It lowers GST collections only"
   ],
   "a": 1,
   "e": "In October, crude imports were $22.82 bn (+54%) and the deficit hit $39.88 bn. Oil is the root of the whole transmission chain."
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
    "Upcoming: Nomura is hosting a physical group meeting of investors and analysts with Ather in Bengaluru on 9 December 2026 (discussion limited to public information).",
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
    "7 Dec: chip and AI names stayed under pressure at the US open (Nasdaq −1.1%, Nvidia about −4% pre-market). Broadcom reports this week, a read-across for AI test demand.",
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
  }
 ],
 "sk": [
  {
   "s": "ather",
   "q": "Ather's ASP in Q2 FY27 was about:",
   "o": [
    "₹95,000",
    "₹1.64 lakh",
    "₹2.5 lakh",
    "₹1.1 lakh"
   ],
   "a": 1,
   "e": "About ₹1.64 lakh, up from ₹1.50 lakh in Q4 FY26. The premium pricing supports a 24% adjusted gross margin."
  },
  {
   "s": "ather",
   "q": "What share of Ather's revenue is non-vehicle (software, accessories, services)?",
   "o": [
    "2%",
    "15%",
    "40%",
    "60%"
   ],
   "a": 1,
   "e": "About 15%, up from 12%. It's a key differentiator versus legacy OEMs, with higher margins and recurring revenue."
  },
  {
   "s": "ather",
   "q": "Ather's AURIC plant Phase 1 adds what capacity, and when?",
   "o": [
    "10,000/month in FY26",
    "42,000/month from Q4 FY27",
    "1 lakh/month in FY30",
    "No new capacity"
   ],
   "a": 1,
   "e": "Taking total capacity to about 77,000/month (Hosur is 35,000 plus about 6,000 being added). It addresses unmet demand of 18,000–20,000 units a month."
  },
  {
   "s": "ather",
   "q": "The biggest valuation pushback against an Ather pitch is:",
   "o": [
    "It has no revenue",
    "It trades at about 7.6x FY28E EV/Sales and about 161x FY28E P/E (analyst estimates), so the price leaves little room for error",
    "It pays too high a dividend",
    "It is a PSU"
   ],
   "a": 1,
   "e": "Answer it with growth runway, operating leverage and market structure, and admit the risk."
  },
  {
   "s": "kajaria",
   "q": "Approximately how big is the Indian tile market, per Kajaria's management?",
   "o": [
    "₹6,000 cr",
    "₹60,000 cr (₹48,000 cr domestic + ₹12,000 cr Morbi exports)",
    "₹6 lakh cr",
    "₹1.2 lakh cr"
   ],
   "a": 1,
   "e": "It's growing about 5–6% in volume; organised players are gaining share during the Morbi gas shock."
  },
  {
   "s": "kajaria",
   "q": "How much tile capacity will Kajaria own after its current expansions?",
   "o": [
    "About 50 MSM",
    "About 110 MSM (from about 88 MSM)",
    "About 300 MSM",
    "Unchanged"
   ],
   "a": 1,
   "e": "Including the Srikalahasti expansion (12.5 MSM by June 2027). It will also cut outsourcing from Morbi from about 42 to 36–37 MSM in FY28."
  },
  {
   "s": "varmora",
   "q": "How much did Morbi's gas cost rise after the West Asia disruption?",
   "o": [
    "₹48 → ₹52 per SCM",
    "₹48 → ₹86–88 per SCM",
    "₹80 → ₹48 per SCM",
    "No change"
   ],
   "a": 1,
   "e": "Plants shut from early March to mid-April. Varmora passed the cost on with 18–19% price hikes; its average gas cost eased to ₹80.53/SCM in Q2."
  },
  {
   "s": "varmora",
   "q": "What share of Varmora's H1 FY27 revenue came from GVT and technical products?",
   "o": [
    "25%",
    "50%",
    "87%",
    "100%"
   ],
   "a": 2,
   "e": "87%, a premium product mix. The IPO peer table put FY26 EBITDA margin at 14.2%; Q2 FY27 reached 17.0%."
  },
  {
   "s": "teradyne",
   "q": "What was Teradyne's Q4 2026 revenue guidance?",
   "o": [
    "$0.9–1.0 bn",
    "$1.25–1.35 bn",
    "$2.0 bn",
    "$5.2 bn"
   ],
   "a": 1,
   "e": "Q4 revenue guide $1.25–1.35 bn, EPS $1.95–2.25. $5.2 bn is the approximate full-year 2026 figure."
  },
  {
   "s": "teradyne",
   "q": "Who is Teradyne's main global competitor in automatic test equipment?",
   "o": [
    "ASML",
    "Advantest",
    "Applied Materials",
    "TSMC"
   ],
   "a": 1,
   "e": "Advantest (Japan). The ATE market is effectively a duopoly. ASML makes lithography tools, AMAT makes deposition and etch tools, and TSMC is a foundry."
  }
 ]
};
