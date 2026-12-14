/* Daily content for the Finance Drills page. */
window.DAY = {
 "date": "Monday, 14 December 2026",
 "ticker": [
  "Nifty 25,922 · Sensex 84,605 (Fri close) · India CPI out today (~6.3% expected)",
  "India–Canada trade pact concluded · G20 in Miami 14–15 Dec · Brent $84.77 (Fri)"
 ],
 "tracked": [
  "ather",
  "kajaria",
  "varmora",
  "teradyne",
  "tvs"
 ],
 "asof": "Built at about 8 am IST on Mon 14 Dec, before the Indian open. Last closes are Fri 11 Dec; weekend news is included. Sections 1–10 below were verified on 7 Dec; the top sections supersede them where they differ.",
 "ib": [
  {
   "l": "DCF mechanics",
   "q": "You value a company on 30 September; its fiscal year ends 31 March. How do you treat the current year's cash flow?",
   "o": [
    "Use all of it",
    "Use only the remaining 'stub' period (about half the year's FCF), discounted for about 0.25 years (mid-stub)",
    "Ignore it",
    "Double it"
   ],
   "a": 1,
   "e": "Cash already generated before the valuation date belongs to the balance sheet (it's in net debt), not the DCF."
  },
  {
   "l": "DCF mechanics",
   "q": "With a 6-month stub, the first full forecast year's cash flow (mid-year convention) is discounted at t =",
   "o": [
    "0.5",
    "1.0 (0.5 stub + 0.5 mid-year)",
    "1.5",
    "2.0"
   ],
   "a": 1,
   "e": "Stub 0.5 years, then the middle of the next full year is 0.5 + 0.5 = 1.0. Subsequent years are 2.0, 3.0 and so on."
  },
  {
   "l": "DCF mechanics",
   "q": "In the terminal year, capex should usually be:",
   "o": [
    "Zero",
    "At least equal to D&A (higher if the business is still growing), with NWC growing in line with revenue",
    "Lower than D&A forever",
    "Equal to revenue"
   ],
   "a": 1,
   "e": "Capex below D&A in perpetuity means a shrinking asset base, which contradicts perpetual growth."
  },
  {
   "l": "DCF mechanics",
   "q": "Why must the terminal year reflect 'steady state' margins and growth?",
   "o": [
    "Regulation",
    "TV capitalises that year forever, so one-off margins, peak-cycle profits or abnormal NWC would be extrapolated indefinitely",
    "It doesn't matter",
    "To raise value"
   ],
   "a": 1,
   "e": "Normalise cyclical businesses (cement, metals, chips) to mid-cycle margins."
  },
  {
   "l": "DCF mechanics",
   "q": "In the EV-to-equity bridge, should you subtract all of a company's cash?",
   "o": [
    "Always",
    "Only excess cash; operating cash needed to run the business is part of working capital",
    "Never",
    "Only cash abroad"
   ],
   "a": 1,
   "e": "Trapped cash (in countries with capital controls) may also deserve a haircut for taxes and repatriation."
  },
  {
   "l": "DCF mechanics",
   "q": "Your DCF excludes stock-based compensation as a cash cost. To be consistent you should:",
   "o": [
    "Do nothing",
    "Count the dilution from future share grants in the share count, or treat SBC as a cash expense in FCF, but not neither",
    "Add SBC to EV",
    "Remove all options"
   ],
   "a": 1,
   "e": "Ignoring SBC in both places overvalues tech companies with heavy share pay."
  },
  {
   "l": "DCF mechanics",
   "q": "An unfunded pension deficit of ₹200 cr (tax 25%, contributions deductible). In the EV bridge, subtract:",
   "o": [
    "₹200 cr",
    "About ₹150 cr (after-tax), as a debt-like item",
    "₹50 cr",
    "Nothing"
   ],
   "a": 1,
   "e": "Practitioners vary, but tax-effecting is common because future contributions are deductible."
  },
  {
   "l": "M&A",
   "q": "In a contribution analysis for a merger, you compare:",
   "o": [
    "Board seats",
    "Each company's share of combined revenue, EBITDA, net income and so on with its proposed ownership share",
    "Only market caps",
    "Employee counts"
   ],
   "a": 1,
   "e": "If target shareholders get 40% of the combined company but contribute 30% of EBITDA, they're being paid a premium."
  },
  {
   "l": "M&A",
   "q": "An acquirer with 80 cr shares issues 20 cr new shares to target holders. Who owns what?",
   "o": [
    "50/50",
    "Acquirer holders 80%, target holders 20%",
    "75/25",
    "90/10"
   ],
   "a": 1,
   "e": "80 / (80 + 20) = 80%. This drives the governance and vote thresholds in a stock deal."
  },
  {
   "l": "M&A",
   "q": "Synergies are phased in: 25% in year 1, 75% in year 2, 100% in year 3. Why does this matter for accretion/dilution?",
   "o": [
    "It doesn't",
    "Year-1 EPS gets only a fraction of the synergies but bears most integration costs, so deals often look dilutive early and accretive later",
    "It raises tax",
    "It removes goodwill"
   ],
   "a": 1,
   "e": "Show accretion and dilution for each of years 1–3, with and without synergies."
  },
  {
   "l": "M&A",
   "q": "Acquirer: EBITDA ₹400 cr, debt ₹800 cr. Target: EBITDA ₹100 cr, debt ₹200 cr (assumed). New acquisition debt ₹500 cr. Pro forma leverage?",
   "o": [
    "2.0x",
    "3.0x",
    "2.5x",
    "4.0x"
   ],
   "a": 1,
   "e": "(800 + 200 + 500) / (400 + 100) = 1,500 / 500 = 3.0x. Rating agencies look at this, so it can cap how much cash the acquirer can pay."
  },
  {
   "l": "Credit",
   "q": "The lowest investment-grade rating (S&P) is:",
   "o": [
    "BB+",
    "BBB−",
    "A−",
    "B"
   ],
   "a": 1,
   "e": "BB+ and below is high yield. Many funds can only hold investment grade, so a downgrade from BBB− creates forced selling."
  },
  {
   "l": "Credit",
   "q": "A 'fallen angel' is:",
   "o": [
    "A failed IPO",
    "A bond downgraded from investment grade to high yield",
    "A defaulted loan",
    "A start-up"
   ],
   "a": 1,
   "e": "Fallen angels often sell off below fair value because of forced selling, which some funds exploit."
  },
  {
   "l": "Credit",
   "q": "Covenant: max net debt/EBITDA 4.0x. The company is at 3.2x. With debt unchanged, by how much can EBITDA fall before a breach?",
   "o": [
    "About 20%",
    "About 80%",
    "About 4%",
    "About 50%"
   ],
   "a": 0,
   "e": "Breach when EBITDA = debt / 4.0. Ratio of EBITDAs = 3.2 / 4.0 = 0.8, so a 20% fall. This is covenant headroom."
  },
  {
   "l": "Credit",
   "q": "Probability of default 2% a year, loss given default 60%. Expected annual loss?",
   "o": [
    "2%",
    "1.2%",
    "60%",
    "0.6%"
   ],
   "a": 1,
   "e": "EL = PD × LGD = 2% × 60% = 1.2%. Roughly the minimum spread a lender needs, before funding cost and risk premium."
  },
  {
   "l": "Credit",
   "q": "Which typically recovers more in default?",
   "o": [
    "Unsecured bonds",
    "Senior secured loans (historically about 60–80% recovery vs about 30–40% for senior unsecured)",
    "Equity",
    "They're the same"
   ],
   "a": 1,
   "e": "Security over assets plus priority in the waterfall drives recoveries."
  },
  {
   "l": "LBO",
   "q": "Transaction fees of ₹20 cr in an LBO are usually:",
   "o": [
    "Ignored",
    "A use of funds that raises the equity cheque (and, for financing fees, amortised over the debt's life)",
    "Added to EBITDA",
    "Paid by the target's customers"
   ],
   "a": 1,
   "e": "Higher fees mean more equity in for the same exit, so lower returns. Sponsors negotiate them hard."
  },
  {
   "l": "LBO",
   "q": "Why does a management option pool at exit reduce the sponsor's returns?",
   "o": [
    "It adds debt",
    "Management's equity takes a slice of exit equity value, diluting the sponsor's share",
    "It adds tax",
    "It doesn't"
   ],
   "a": 1,
   "e": "Typical pools are 5–15% of exit equity, often with vesting tied to IRR or MOIC hurdles."
  },
  {
   "l": "LBO",
   "q": "Equity in ₹200 cr; equity out ₹600 cr after 4 years. MOIC and approximate IRR?",
   "o": [
    "3.0x, about 32%",
    "3.0x, about 25%",
    "2.0x, about 19%",
    "3.0x, about 75%"
   ],
   "a": 0,
   "e": "3^(1/4) ≈ 1.316, so about 32% IRR."
  },
  {
   "l": "LBO",
   "q": "In a buy-and-build, a sponsor buys add-ons at 6x EBITDA into a platform valued at 10x. What is the 'multiple arbitrage'?",
   "o": [
    "Paying more",
    "Each ₹1 of acquired EBITDA is bought at 6x but valued at about 10x inside the larger platform, creating value even without synergies",
    "A tax trick",
    "Lower leverage"
   ],
   "a": 1,
   "e": "It works only if the bigger platform really deserves the higher multiple through scale, integration and diversification."
  },
  {
   "l": "PE",
   "q": "A fund makes total profits of ₹500 cr above returned capital. With 20% carry (and the hurdle met, full catch-up), the GP's carry is:",
   "o": [
    "₹50 cr",
    "₹100 cr",
    "₹500 cr",
    "₹20 cr"
   ],
   "a": 1,
   "e": "20% × 500 = ₹100 cr; LPs get ₹400 cr of profit."
  },
  {
   "l": "PE",
   "q": "Why do LPs like co-investment rights?",
   "o": [
    "Higher fees",
    "They invest directly alongside the fund in a deal, usually with no or low fees and carry, which lowers their blended fee load",
    "Guaranteed returns",
    "Board control"
   ],
   "a": 1,
   "e": "GPs use co-invest to write bigger cheques without breaching concentration limits."
  },
  {
   "l": "PE",
   "q": "A fund-of-funds' main drawback is:",
   "o": [
    "No diversification",
    "A double layer of fees (FoF fees plus underlying fund fees and carry)",
    "No access to managers",
    "Illiquidity only"
   ],
   "a": 1,
   "e": "The trade-off is access to top managers and diversification for smaller investors."
  },
  {
   "l": "PE",
   "q": "PE fund performance is usually benchmarked against:",
   "o": [
    "The Sensex only",
    "Funds of the same vintage year and strategy (quartile rankings), and public-market equivalents",
    "The repo rate",
    "Bank deposits"
   ],
   "a": 1,
   "e": "Top-quartile persistence is what LPs pay for."
  },
  {
   "l": "PE",
   "q": "The 'public market equivalent' (PME) method:",
   "o": [
    "Values public firms",
    "Compares a PE fund's cash flows with what the same flows would have earned in a public index",
    "Is a tax rule",
    "Measures fees"
   ],
   "a": 1,
   "e": "A Kaplan–Schoar PME above 1.0 means the fund beat the index."
  },
  {
   "l": "Hedge funds",
   "q": "A high-water mark means:",
   "o": [
    "A cap on returns",
    "The manager earns a performance fee only on gains above the fund's previous peak NAV",
    "A leverage limit",
    "A minimum investment"
   ],
   "a": 1,
   "e": "After losses, the manager must recover them before earning incentive fees again."
  },
  {
   "l": "ECM",
   "q": "In a bought deal (block trade), the main risk for the bank is:",
   "o": [
    "Credit risk",
    "Price risk: it buys the block at a fixed price and must resell it; if the stock falls, the bank takes the loss",
    "Legal risk only",
    "None"
   ],
   "a": 1,
   "e": "An accelerated bookbuild (ABB) instead takes orders first, so it carries less risk for the bank."
  },
  {
   "l": "ECM",
   "q": "An accelerated bookbuild usually takes:",
   "o": [
    "Months",
    "Overnight or a few hours, with the discount set from the book",
    "A year",
    "Exactly 30 days"
   ],
   "a": 1,
   "e": "Common for promoter or PE stake sales in India via block deals, usually at a 2–6% discount."
  },
  {
   "l": "Equity research",
   "q": "EBITDA grows 20% and the EV/EBITDA multiple re-rates from 10x to 12x (no net debt). EV rises by:",
   "o": [
    "22%",
    "44%",
    "32%",
    "20%"
   ],
   "a": 1,
   "e": "1.2 × 1.2 = 1.44, so +44%. Earnings growth and re-rating compound."
  },
  {
   "l": "Valuation basics",
   "q": "Rearranging Gordon growth: dividend yield 2%, long-run dividend growth 10%. Implied expected return?",
   "o": [
    "8%",
    "12%",
    "20%",
    "5%"
   ],
   "a": 1,
   "e": "r = D1/P + g = 2% + 10% = 12%. A quick way to check if a market's valuation implies sensible returns."
  },
  {
   "l": "Trade",
   "q": "What does 'rules of origin' mean in a free trade agreement like India–Canada's CEPA?",
   "o": [
    "Tariff rates",
    "Criteria a product must meet (e.g. minimum local value added) to count as made in a partner country and qualify for lower tariffs",
    "Visa rules",
    "Currency rules"
   ],
   "a": 1,
   "e": "They stop third countries routing goods through a partner to dodge tariffs."
  },
  {
   "l": "Trade",
   "q": "An FTA that cuts tariffs on textiles and leather exports most directly benefits:",
   "o": [
    "Importers of oil",
    "Indian exporters in those labour-intensive sectors (e.g. Tiruppur textiles, Kanpur leather)",
    "Banks only",
    "No one"
   ],
   "a": 1,
   "e": "Look for listed textile, leather and gems exporters after the CEPA news."
  },
  {
   "l": "FX",
   "q": "An FTA that boosts India's exports and capital inflows, all else equal, tends to:",
   "o": [
    "Weaken the rupee",
    "Support the rupee",
    "Raise oil prices",
    "Have no effect"
   ],
   "a": 1,
   "e": "Canadian pension funds already have large Indian investments; deeper ties may add to inflows."
  },
  {
   "l": "Corporate finance",
   "q": "Why do companies prefer to fund long-term assets with long-term financing?",
   "o": [
    "It's cheaper always",
    "Matching maturities avoids refinancing risk; funding long assets short is how liquidity crises start",
    "Regulation",
    "Tax"
   ],
   "a": 1,
   "e": "Same idea as NBFC ALM mismatch, at company level."
  },
  {
   "l": "Corporate finance",
   "q": "A company's ROE is 25% but its cost of equity is 14% and it retains all earnings. What does that imply about payout policy?",
   "o": [
    "Pay out everything",
    "Retaining earnings creates value (each rupee reinvested earns more than shareholders require), as long as high-ROE opportunities last",
    "Borrow to pay dividends",
    "Nothing"
   ],
   "a": 1,
   "e": "When reinvestment returns fall below the cost of equity, returning cash through dividends or buybacks is better."
  }
 ],
 "brief": {
  "title": "Monday: India's inflation print, a new India–Canada trade pact, and Hormuz claims to watch",
  "lead": "Good morning. Three things over the weekend. India and Canada concluded a big trade deal on Saturday. Iran claimed three tankers hit mines in Hormuz, which the US hasn't confirmed and has previously denied. And Trump hosts world leaders, including Xi, at a G20 in Miami from today. India's November inflation comes out today, expected around 6.3%. Sections 1–10 below hold the full connected picture.",
  "sections": [
   {
    "h": "Weekend news and today (about 8 am IST, Monday 14 December)",
    "p": [
     "**India–Canada trade pact concluded.** On Saturday in Ottawa, Prime Ministers Modi and Carney announced the conclusion of negotiations on a Comprehensive Economic Partnership Agreement (CEPA), after seven rounds since March. It aims to widen market access and cut tariffs, including for manufacturing, textiles, leather and footwear, gems and jewellery, seafood, energy and critical minerals. India protected agriculture and dairy. Both sides target bilateral trade of CAD 70 bn by 2030, with signing expected in 2027. Canadian pension funds already hold an estimated $70–100 bn in India. [72][73]",
     "*Hormuz:* Iran's Revolutionary Guards claim three tankers under US air escort hit sea mines and caught fire on Saturday night. This could not be independently verified; the US Central Command chief had earlier said the strait 'remains clear of sea mines'. Treat it as unconfirmed, but expect it to add some risk premium back to oil at Monday's open after Friday's 6% fall. [74]",
     "*G20 in Miami (14–15 December):* Xi Jinping arrived on Saturday. The US–China tariff truce expires on 10 January 2027, so any extension would help global risk appetite. A possible India–US deal is mentioned but not confirmed. [75]",
     "*Today in India:* November CPI, expected around 6.3% (October 6.09%). Analysts see 26,000–26,150 as Nifty resistance and 25,800 as near support, with 25,500–25,550 as the deeper zone where Friday's rebound began. Bank Nifty is within 700 points of its 65,193 record. Sectors linked to trade deals (textiles, leather, gems, seafood) may be in focus. [76]"
    ]
   },
   {
    "h": "Week ahead (14–18 December)",
    "p": [
     "**Monday: India's November CPI.** It's expected to rise to about 6.3% from 6.09% in October, pushed up by food prices, so it would sit further above the RBI's 6% upper band. [69][70] Most sources put the release on Monday 14 December; one calendar listed Saturday 12 December, but I found no release, so treat Monday as likely. [71] **Correction:** earlier editions said 'Monday 14 December'; the correct Monday is the 14th. A print above 6% keeps pressure on the RBI after its 50 bp hike, but the 7.5% fall in oil last week should start pulling inflation down from January. WPI is also due, expected near 12% (single source). [69]",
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
     "To sum up: Fed now 4.00–4.25% after the 9 Dec hike; US 10-year about 4.9%; Brent about $85 (after Friday's 6% fall); RBI repo 6.00% after a 50 bp hike; CPI 6.09%; GDP 7.9%; rupee about 92.4; reserves about $698.6 billion; Sensex 84,605 and Nifty 25,922 (11 Dec close). The key risks to watch are the Fed's 2027 hike path, India's November CPI print in mid-December, and any escalation around Hormuz. Any jump in oil cascades straight into the rupee, bond yields and the RBI's next move."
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
    "Nov due 14 Dec; ~6.3% expected"
   ],
   [
    "India GDP (Q2 FY27)",
    "7.9%",
    "FY27 RBI forecast 7.5%"
   ],
   [
    "USD/INR",
    "~92.35",
    "Close, 11 Dec (single source)"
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
    "$84.77",
    "Settle, 11 Dec (−6%; lowest since Aug); WTI $77.20"
   ],
   [
    "Sensex / Nifty",
    "84,605 / 25,922",
    "Close, 11 Dec (+0.91% / +0.79%)"
   ],
   [
    "Next big events",
    "India CPI today · G20 14–15 Dec · ECB/BoE 17 Dec · BoJ 18 Dec",
    ""
   ],
   [
    "US CPI (Nov)",
    "3.7% y/y · core 2.9%",
    "Headline −0.1% m/m"
   ],
   [
    "S&P 500 / Nasdaq (Fri close)",
    "7,066 / 23,588",
    "+0.28% / +1.09%"
   ],
   [
    "India–Canada CEPA",
    "Concluded 12 Dec",
    "Signing in 2027; CAD 70 bn trade target by 2030"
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
   ]
  ],
  "chain": [
   "Oil ~$85 (de-escalation hopes)",
   "Import bill ↑ CAD ↑",
   "Rupee pressure",
   "CPI 6.09%",
   "RBI repo 6.00%",
   "G-sec ~7.31%",
   "Equities: FPI rotation"
  ],
  "chainNote": "Oil fell 7.5% this week, so the chain now eases pressure on the rupee, CPI and yields"
 },
 "mk": [
  {
   "l": "Markets",
   "q": "What did India and Canada announce on 12 December 2026?",
   "o": [
    "A currency swap",
    "The conclusion of negotiations on a Comprehensive Economic Partnership Agreement (CEPA)",
    "A defence alliance only",
    "Visa-free travel"
   ],
   "a": 1,
   "e": "Signing is expected in 2027, followed by entry into force."
  },
  {
   "l": "Markets",
   "q": "The India–Canada bilateral trade target by 2030 is:",
   "o": [
    "CAD 7 bn",
    "CAD 70 bn",
    "CAD 700 bn",
    "$1 trillion"
   ],
   "a": 1,
   "e": "About ₹4.65 lakh crore, per the joint statement."
  },
  {
   "l": "Markets",
   "q": "Which sensitive sectors did India protect in the CEPA?",
   "o": [
    "IT and pharma",
    "Agriculture and dairy",
    "Autos",
    "Banking"
   ],
   "a": 1,
   "e": "India typically shields farm and dairy in trade deals to protect smallholders. Canada protected its supply-managed sectors."
  },
  {
   "l": "Markets",
   "q": "Iran's claim that tankers hit mines in Hormuz is best treated as:",
   "o": [
    "Confirmed",
    "Unverified: the US had said the strait is clear of mines, and no independent confirmation was available",
    "False",
    "Irrelevant"
   ],
   "a": 1,
   "e": "Unverified headlines can still move oil prices at the open. Always check confirmation before acting."
  },
  {
   "l": "Markets",
   "q": "When does the US–China tariff truce expire?",
   "o": [
    "Today",
    "10 January 2027",
    "Never",
    "31 March 2027"
   ],
   "a": 1,
   "e": "An extension at the G20 meeting would ease a key global risk."
  },
  {
   "l": "Markets",
   "q": "Where is the G20 summit being held?",
   "o": [
    "New Delhi",
    "Miami (Trump National Doral), 14–15 December",
    "London",
    "Beijing"
   ],
   "a": 1,
   "e": "Trump hosts. Xi Jinping's attendance is the key market-relevant meeting."
  },
  {
   "l": "Markets",
   "q": "India's November CPI (due today) is expected near:",
   "o": [
    "4%",
    "6.3%",
    "8%",
    "2%"
   ],
   "a": 1,
   "e": "Above 6% puts more pressure on the RBI despite the oil decline."
  },
  {
   "l": "Markets",
   "q": "Analysts see Nifty resistance at:",
   "o": [
    "24,000",
    "26,000–26,150",
    "27,500",
    "25,000"
   ],
   "a": 1,
   "e": "It has capped the index all December. A decisive close above 26,000 would open 26,300–26,500."
  },
  {
   "l": "Markets",
   "q": "How close is Bank Nifty to its record high (65,193)?",
   "o": [
    "5,000 points",
    "Within about 700 points (closed above 64,500)",
    "At a new record",
    "10% below"
   ],
   "a": 1,
   "e": "Banks benefit from rate hikes (NIM) as long as credit costs stay low."
  },
  {
   "l": "Markets",
   "q": "Why might Canadian pension funds matter for Indian markets?",
   "o": [
    "They set Indian rates",
    "They are large long-term investors in Indian infrastructure, real estate and equities ($70–100 bn already); better ties could add inflows",
    "They control the rupee",
    "No reason"
   ],
   "a": 1,
   "e": "Examples: CPP Investments, CDPQ and OTPP in Indian roads, renewables and financial services."
  },
  {
   "l": "Markets",
   "q": "An FTA that cuts tariffs on Indian textiles and leather helps India's current account mainly by:",
   "o": [
    "Cutting imports",
    "Boosting exports of labour-intensive goods",
    "Raising oil prices",
    "Lowering interest rates"
   ],
   "a": 1,
   "e": "It also creates jobs, a key political goal behind recent Indian FTAs (UK, EFTA, Canada)."
  },
  {
   "l": "Markets",
   "q": "After Friday's 6% fall, what could push oil back up at Monday's open?",
   "o": [
    "Lower demand",
    "Renewed Hormuz risk headlines (the mine claims), even if unconfirmed",
    "A stronger rupee",
    "India's CPI"
   ],
   "a": 1,
   "e": "The war-risk premium can return as quickly as it left."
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
    "This week: AI stocks were hit on 10 Dec when Nscale paused its West Virginia data centre (behind Anthropic's ~$45 bn deal), and Nvidia's 10-Q warned that neocloud funding limits could slow AI infrastructure sales. On 11 Dec chips bounced, with Broadcom and Micron up more than 6% intraday. Broadcom's AI revenue (+245%, $26 bn guide) supports test demand. No verified TER close is available.",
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
    ]
   ]
  }
 ],
 "sk": [
  {
   "s": "ather",
   "q": "Which number is Ather's Q2 FY27 net profit?",
   "o": [
    "₹1,377 cr",
    "₹1.26 cr (first ever)",
    "₹190 cr",
    "₹44 cr"
   ],
   "a": 1,
   "e": "Tiny, but symbolic: a profit against a ₹154 cr loss a year ago. TVS earned ₹1,377 cr, Kajaria ₹190 cr, Varmora ₹44 cr."
  },
  {
   "s": "ather",
   "q": "Ather's total capacity after AURIC Phase 1 will be about:",
   "o": [
    "42,000/month",
    "77,000/month",
    "1 lakh/month",
    "20,000/month"
   ],
   "a": 1,
   "e": "42,000 is the AURIC Phase 1 addition."
  },
  {
   "s": "tvs",
   "q": "TVS's Q2 FY27 EBITDA margin was:",
   "o": [
    "19.5%",
    "13.0% (+30 bp)",
    "17%",
    "8%"
   ],
   "a": 1,
   "e": "Two-wheeler margins are typically lower than tile makers'. Mix (premium bikes, exports) drives improvement."
  },
  {
   "s": "tvs",
   "q": "Which TVS segment grew fastest in Q2 (domestic)?",
   "o": [
    "ICE 2W (+16%)",
    "EV 2W (+129%)",
    "3W (+47%)",
    "Exports"
   ],
   "a": 1,
   "e": "Outgrowing the EV industry's +84%."
  },
  {
   "s": "kajaria",
   "q": "Kajaria's Q2 FY27 tile volume growth was:",
   "o": [
    "+24%",
    "+10%",
    "−5%",
    "+40%"
   ],
   "a": 1,
   "e": "Revenue grew 24%: volume +10%, the rest from price and mix."
  },
  {
   "s": "kajaria",
   "q": "What was the price gap between Kajaria and Morbi tiles before narrowing?",
   "o": [
    "5%",
    "About 40% (now 20–25%)",
    "0%",
    "100%"
   ],
   "a": 1,
   "e": "A smaller gap helps branded players win share."
  },
  {
   "s": "varmora",
   "q": "Varmora's Q2 FY27 revenue growth was:",
   "o": [
    "+9% YoY (+27% QoQ)",
    "+63%",
    "+24%",
    "−10%"
   ],
   "a": 0,
   "e": "H1 revenue was ₹714 cr (+3.3%), so growth accelerated into Q2."
  },
  {
   "s": "varmora",
   "q": "Varmora's listing gain over the issue price was:",
   "o": [
    "0%",
    "About 4.7% (₹155 vs ₹148)",
    "50%",
    "−10%"
   ],
   "a": 1,
   "e": "A muted listing, consistent with the 1.60x subscription."
  },
  {
   "s": "teradyne",
   "q": "Teradyne's Q3 2026 revenue growth was:",
   "o": [
    "+10%",
    "+70% YoY (to $1,306 M)",
    "+245%",
    "+97%"
   ],
   "a": 1,
   "e": "+245% and +97% were Broadcom's AI and total revenue growth figures. Don't mix them up."
  },
  {
   "s": "teradyne",
   "q": "Teradyne's FY2026 EPS estimate (guidance midpoint) is about:",
   "o": [
    "$2.29",
    "$9.41",
    "$1.95",
    "$20"
   ],
   "a": 1,
   "e": "$2.29 was Q3 EPS; $1.95–2.25 is the Q4 guide range."
  }
 ]
};
