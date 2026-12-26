// More real cases (added 26 Dec 2026), plus a scenario title and a decision-point question for every case.
// Points: [date, price, approximate?]. Approximate points are worked out from a % move a report gave.
D.cases.push(
{
  id: "idfc", name: "IDFC First Bank", sym: "IDFCFIRSTB", yr: "2026", dir: "down", sector: "Private bank", type: "Fraud at one branch",
  stat: -20, statl: "in one day, 23 Feb 2026",
  pts: [["2026-02-20", 83.5, 1], ["2026-02-23", 66.85, 0], ["2026-02-24", 70.97, 0], ["2026-04-27", 68.4, 0]],
  ev: [
    ["2026-02-23", "23 Feb 2026: the bank reported a ₹590 crore fraud on Haryana government accounts at a Chandigarh branch, and appointed KPMG to investigate.", "Down 20% to ₹66.85 at the open, then about ₹70. Mutual funds' holding lost about ₹1,570 crore in value at the low."],
    ["2026-02-24", "24 Feb 2026: the Haryana government said it had got back about ₹556 crore within 24 hours.", "Up 1.3% to ₹70.97. No quick bounce back to ₹83."],
    ["2026-04-27", "25 Apr 2026: March quarter profit ₹319 crore after a one-time ₹646 crore charge for the fraud; bad loans at a record low.", "About ₹68.4 on 27 Apr. Still about 18% below the pre-fraud price two months later."]
  ],
  drivers: "A sudden governance shock at a bank that otherwise reported growing business.",
  early: "Nothing visible beforehand. Shocks like this cannot be predicted from charts or filings.",
  caution: "A 20% gap down in a large, liquid bank. Stops do not protect against a gap; only position size does.",
  te: "IDFC First: ఒక branch లో ₹590 కోట్ల మోసం, ఒక్క రోజులో 20% పతనం. డబ్బు తిరిగి వచ్చినా ధర వెంటనే కోలుకోలేదు.",
  src: [["Business Today, 23 Feb 2026", "https://www.businesstoday.in/markets/stocks/story/idfc-first-bank-shares-crash-govt-loses-rs-1100-cr-retailers-take-rs-4000-crore-hit-517498-2026-02-23"], ["Outlook Business, 24 Feb 2026", "https://www.outlookbusiness.com/markets/idfc-first-stock-gains-after-20-crash-as-haryana-govt-recovers-556-cr-from-fraud-case"], ["Trade Brains, 27 Apr 2026", "https://tradebrains.in/idfc-first-bank-shares-jump-after-reporting-robust-q4-fy26-results/"]]
},
{
  id: "rajesh", name: "Rajesh Exports", sym: "RAJESHEXPO", yr: "2026", dir: "down", sector: "Gold refining and jewellery", type: "Regulator questions the revenue",
  stat: -59, statl: "22 Dec 2025 high to 5 Jun 2026",
  pts: [["2025-12-22", 239, 0], ["2026-01-01", 170, 1], ["2026-06-03", 109, 1], ["2026-06-05", 98.73, 0]],
  ev: [
    ["2025-12-22", "22 Dec 2025: 52-week high of ₹239. A shareholder complaint about its accounts had been filed in March 2024.", "The peak."],
    ["2026-03-01", "Jan to May 2026: steady selling with no single headline.", "Down about 42% for 2026 by early June, before any order came out."],
    ["2026-06-05", "3 Jun 2026: SEBI's interim order said 97 to 99% of reported revenue may have been inflated, and barred the promoter from trading the stock. The company said SEBI confused a subsidiary's EBITDA with revenue.", "Two lower circuits in a row, ₹98.73 on 5 Jun, 59% below the high."]
  ],
  drivers: "Doubts about whether the reported numbers were real.",
  early: "A long fall with no good news, and an open complaint about the accounts. The price fell before the regulator spoke.",
  caution: "When a regulator questions revenue, nobody knows the true value, and lower circuits trap holders.",
  te: "Rajesh Exports: SEBI revenue మీద ప్రశ్నించకముందే ధర 42% పడింది. Accounts మీద అనుమానం ఉంటే ఎంత చౌకగా కనిపించినా దూరంగా ఉండాలి.",
  src: [["Business Today, 5 Jun 2026", "https://www.businesstoday.in/markets/stocks/story/rajesh-exports-news-stock-down-58-from-dec-2025-high-as-share-price-tanks-another-5-despite-nse-bse-clarification-535028-2026-06-05"], ["Outlook Business, 5 Jun 2026", "https://www.outlookbusiness.com/markets/rajesh-exports-hits-lower-circuit-again-as-sebi-order-triggers-fresh-selloff"]]
},
{
  id: "syrma", name: "Syrma SGS", sym: "SYRMA", yr: "2026", dir: "up", sector: "Electronics manufacturing", type: "Results beat, a joint venture, then a reversal",
  stat: 55, statl: "in 2026, to 12 May",
  pts: [["2026-01-29", 724, 1], ["2026-01-30", 767.85, 0], ["2026-04-16", 988, 0], ["2026-05-12", 1188, 0], ["2026-05-13", 1069.7, 0]],
  ev: [
    ["2026-01-30", "30 Jan 2026: Dec quarter revenue up 45%, margins up 3.5 points, exports up 24%. Morgan Stanley's target was only ₹712.", "Up as much as 10.8% to ₹802, closed at ₹767.85."],
    ["2026-04-16", "16 Apr 2026: a joint venture with Italy's Elemaster for complex electronics (Syrma 60%).", "Up 10% to a record ₹988 on heavy volume, 15% in two days."],
    ["2026-05-12", "12 May 2026: March quarter profit ₹119 crore against a loss a year ago, revenue up 58%.", "Record ₹1,188 at the open, then reversed to about ₹1,070, down 4%, the same morning."]
  ],
  drivers: "Electronics manufacturing growth across auto, industrial, health and railways, plus exports.",
  early: "A big results beat against a low broker target, then a new high on volume after the joint venture.",
  caution: "Record high at the open and a 10% drop from it within hours: when great news cannot hold the price up, buyers may be exhausted.",
  te: "Syrma: మంచి results తో రికార్డ్ open, కానీ అదే ఉదయం 10% పడింది. మంచి వార్త మీద ధర నిలవకపోతే, కొనేవాళ్ళు అయిపోయారు అని సంకేతం.",
  src: [["Business Today, 30 Jan 2026", "https://www.businesstoday.in/markets/stocks/story/syrma-sgs-technology-shares-jump-strong-q3-results-export-growth-513642-2026-01-30"], ["Angel One, 16 Apr 2026", "https://www.angelone.in/news/stocks/syrma-sgs-share-price-hits-record-high-after-jv-deal"], ["Upstox, 12 May 2026", "https://upstox.com/news/market-news/stocks/syrma-sgs-shares-hit-record-high-post-q4-results-stock-jumps-55-so-far-in-2026/article-193523/"]]
},
{
  id: "sailife", name: "Sai Life Sciences", sym: "SAILIFE", yr: "2026", dir: "up", sector: "Pharma research and manufacturing", type: "Profit up, stock down, then new highs",
  stat: 52, statl: "in 2026, to 5 Aug",
  pts: [["2026-01-01", 907, 1], ["2026-02-05", 811, 1], ["2026-02-06", 850.5, 0], ["2026-05-14", 1112, 1], ["2026-05-15", 964, 0], ["2026-08-05", 1379.35, 0]],
  ev: [
    ["2026-02-06", "6 Feb 2026: Dec quarter profit up 86%, margin up to 33.8%.", "Up as much as 8% to ₹877, then ₹850.50."],
    ["2026-05-15", "15 May 2026: March quarter profit up 18% and revenue up only 4%, after quarters of much faster growth.", "Down 13% in a day to ₹964, after falling 14% in the five days before."],
    ["2026-08-05", "Jun to Aug 2026: growth picked up again; contract research stocks were in demand.", "All-time high of ₹1,379.35 on 5 Aug, up 52% for the year."]
  ],
  drivers: "Fast growth in contract research and manufacturing for global drug makers.",
  early: "The stock fell in the days before the May results. Selling ahead of news often means someone expects a miss.",
  caution: "Profit can grow and the stock still fall when growth slows from what buyers expected. Funds also trimmed it in November 2026.",
  te: "Sai Life: లాభం 18% పెరిగినా స్టాక్ 13% పడింది, ఎందుకంటే growth మందగించింది. Results కి ముందే ధర పడటం ఒక హెచ్చరిక.",
  src: [["Business Standard, 6 Feb 2026", "https://www.business-standard.com/markets/news/sai-life-sciences-shares-jump-8-as-q3-profit-surges-86-yoy-126020600687_1.html"], ["Trade Brains, 15 May 2026", "https://tradebrains.in/sai-life-sciences-stock-falls-13-despite-105-surge-in-q4-fy26-profit-yoy/"], ["MarketsMojo, 5 Aug 2026", "https://www.marketsmojo.com/news/stocks-in-action/sai-life-sciences-ltd-hits-all-time-high-at-rs-137935-on-5-aug-2026-4138168"]]
},
{
  id: "maruti", name: "Maruti Suzuki", sym: "MARUTI", yr: "2025", dir: "up", sector: "Cars", type: "Tax cut lifts a whole sector",
  stat: 41, statl: "in 2025, to 9 Sep",
  pts: [["2025-01-01", 10890, 1], ["2025-08-14", 12880, 1], ["2025-09-09", 15326.4, 0]],
  ev: [
    ["2025-08-14", "15 Aug 2025: the government announced a GST overhaul. Small cars, about half of Maruti's revenue, would move to 18% from 28%.", "The base before the policy move."],
    ["2025-09-09", "Early Sep 2025: GST Council approved the cut; Maruti signalled big price cuts, such as up to ₹45,000 on the Alto.", "Up 19% from 14 Aug to a record ₹15,384 intraday on 9 Sep. Auto stocks added about ₹3 lakh crore in value."],
    ["2025-09-09", "22 Sep 2025 (after this chart ends): lower GST took effect; small car bookings jumped about 50% at the start of Navratri.", "New highs again on 23 Sep."]
  ],
  drivers: "A tax cut that lowers prices for buyers of the company's main products.",
  early: "Policy announcements give days or weeks before the effect shows in sales. The biggest gainers were the companies most exposed to the cut.",
  caution: "Policy rallies price in future sales quickly. If demand does not follow, the gains fade.",
  te: "Maruti: GST 28% నుంచి 18% కి తగ్గింపు. Policy ప్రకటన నుంచి అమలు వరకు సమయం ఉంటుంది. ఎక్కువ లాభపడే కంపెనీలే ఎక్కువ పెరుగుతాయి.",
  src: [["Business Today, 9 Sep 2025", "https://businesstoday.in/markets/stocks/story/maruti-eicher-mm-tvs-motor-hit-record-highs-today-whats-next-493247-2025-09-09"], ["Angel One, 9 Sep 2025", "https://www.angelone.in/news/market-updates/maruti-suzuki-nears-rs-5-lakh-crore-market-cap-as-its-share-price-soar-41-percent-in-2025"], ["Business Standard, 9 Sep 2025", "https://www.business-standard.com/amp/markets/news/auto-stocks-drive-3-trillion-market-capitalisation-surge-on-gst-cut-125090901076_1.html"], ["Business Standard, 23 Sep 2025", "https://www.business-standard.com/amp/markets/news/what-s-driving-maruti-suzuki-eicher-motors-ashok-leland-to-hit-new-highs-125092300193_1.html"]]
},
{
  id: "nse", name: "National Stock Exchange", sym: "NSE", yr: "2026", dir: "up", sector: "Stock exchange", type: "Big IPO: flat listing, dip, then re-rating",
  stat: 45, statl: "issue price to 17 Dec 2026",
  note: "The report gave the low of ₹1,640.25 but not its date, so that dot's date is approximate.",
  pts: [["2026-09-24", 1800, 0], ["2026-09-28", 1761, 0], ["2026-10-20", 1640.25, 1], ["2026-12-10", 2432, 0], ["2026-12-17", 2597, 0]],
  ev: [
    ["2026-09-24", "24 Sep 2026: listed after a ₹22,569 crore IPO priced at ₹1,785.", "Listed at ₹1,800, only 0.8% above the issue price."],
    ["2026-09-28", "Late Sep 2026: institutions sold their listing gains; derivative volumes, about 69% of its revenue, were at a 14-month low after a tax increase.", "Fell below the issue price to ₹1,761. Pre-IPO buyers at ₹1,950 to ₹2,050 were sitting on losses."],
    ["2026-12-10", "Oct to Dec 2026: Sep quarter profit up 23%; brokers started coverage with Buy ratings; it handles about 93% of cash trading.", "Low of ₹1,640.25, then above ₹2,000 in November and ₹2,432 by 10 Dec."],
    ["2026-12-17", "17 Dec 2026: DIIs held 28% and FIIs 25% after the Sep quarter.", "52-week high of ₹2,597, 45% above the issue price."]
  ],
  drivers: "A dominant business with high margins that the market first doubted on derivative rules, then re-rated.",
  early: "Broker coverage starting together with strong results, while the price held above its post-listing low.",
  caution: "Over two-thirds of revenue comes from derivatives, so rule changes by SEBI can hit it hard.",
  te: "NSE: IPO తర్వాత issue ధర కంటే కిందకి పడింది. Results, broker coverage తర్వాత 45% పెరిగింది. Listing రోజు చూసి నిర్ణయం తీసుకోవద్దు.",
  src: [["Outlook Money, 28 Sep 2026", "https://www.outlookmoney.com/invest/nse-share-price-falls-below-ipo-issue-price-why-the-stock-is-tumbling-and-what-it-means-for-investors"], ["Lapaas Voice, 10 Dec 2026", "https://lapaasvoice.com/nse-shares-rally-over-40-in-two-months-valuation-tops-%E2%82%B96-lakh-crore"], ["Angel One, 17 Dec 2026", "https://www.angelone.in/news/stocks/nse-share-price-gains-over-2-in-intraday-on-december-17-2026-hits-new-52-week-high"]]
}
);

// Extra steps on two earlier cases.
(() => {
  const w = D.cases.find(c => c.id === "welspun");
  w.pts.push(["2026-08-25", 2345.5, 0], ["2026-08-26", 2203.7, 0]);
  w.ev.push(["2026-08-26", "26 Aug 2026: a ₹1,433 crore block deal at ₹2,275, about 3% below market. A promoter company and the CEO sold 2.4% of the company.", "Down 6% to ₹2,203.70. Insiders selling after a big run is a reason to watch closely."]);
  w.src.push(["Kotak Neo, 4 Sep 2026", "https://www.kotakneo.com/news/stocks/welspun-corp-share-price-promoter-ceo-block-deal/"]);
  w.caution = "Anyone who bought only on the August news bought after a 185% run. Two days after the second order, the promoter and CEO sold shares in a block deal.";
  const l = D.cases.find(c => c.id === "laurus");
  l.pts.push(["2026-08-31", 1912.5, 0]);
  l.ev.push(["2026-08-31", "31 Aug 2026: MSCI added Laurus to its main India index from 1 Sep. Nuvama estimated about $598 million of buying by funds that track it.", "₹1,912.50, down 1.3% that day: the inclusion had been expected for weeks."]);
  l.src.push(["IIFL, 31 Aug 2026", "https://www.indiainfoline.com/news/companies/msci-rejig-2026-laurus-labs-lenskart-adani-energy-solutions-and-groww-set-for-inflows-reliance-weight-cut"]);
  l.type = "Steady growth, then index inclusion";
})();

// Scenario title, decision-point question and what actually happened.
D.scen = {
  cupid: ["A small company raises guidance again and again", "July 2026: Cupid has just raised its full-year guidance and is up 60% in a month. Chase it or wait?", "It kept rising to ₹451 by December as guidance was raised twice more. Waiting for a pullback would have missed much of it, but the stock is on the ASM list, so any position had to be small."],
  welspun: ["An order worth a third of the company", "21 Aug 2026: a ₹17,200 crore order is announced, but the stock is already up 185% in six months. Buy the news?", "It added another 7% in three days, then the promoter and CEO sold in a block deal and it fell 6%. The safer entry had been months earlier, on the March strength."],
  mtar: ["Riding a global theme through one customer", "May 2026: MTAR is up 247% for the year at a record after a big order. Hold everything or take some profit?", "It fell about 30% over the next six months before a news-driven 20% jump in December. Booking part of the gain at the record would have helped."],
  sansera: ["An old business with a new story", "May 2026: an auto parts maker reports profit doubling, helped by aerospace and defence. Is the jump just one good quarter?", "The new business kept growing and the stock roughly doubled again by December. A re-rating story rewards those who check that it continues each quarter."],
  aegis: ["Breakout first, fund buying shows up later", "June 2026: Aegis breaks out to a 52-week high after strong results. No fund buying data yet. Wait for filings?", "Fund buying of about ₹1,400 crore became public only in mid-December. The breakout itself was the early signal."],
  datapat: ["Defence orders, and a bid that is not yet an order", "Dec 2026: Data Patterns is the lowest bidder for a ₹15,000 crore programme while first-half revenue is down 38%. What matters more?", "The stock hit new highs on the bid, but a bid is not a contract. Position size has to allow for the programme being delayed or changed."],
  force: ["A year of rest under the old high", "Nov 2026: Force Motors has gone nowhere for over a year after tripling in 2025. Give up on it?", "Good November sales pushed it above the 2025 high and it rose about 25% in December. Long bases under an old high can end in strong breakouts."],
  ather: ["The biggest shareholder puts in more money", "July 2026: Hero MotoCorp, already holding 29%, plans to invest up to ₹1,000 crore more in Ather. What does that tell you?", "Someone who knows the company best was willing to pay more. The stock went on to its first profit and a record of ₹1,744 in October."],
  rubicon: ["An IPO that institutions fought for", "Oct 2025: QIBs bid 130 times their share of the Rubicon IPO. Buy at listing, or wait?", "It listed up 28%, then went on to triple from the issue price by July 2026. Strong QIB demand plus later results kept it going; many hot IPOs do not."],
  laurus: ["A steady compounder, then an index inclusion", "Aug 2026: MSCI is about to add Laurus, with an estimated $598 million of fund buying. Buy the day before?", "It fell 1.3% on the day: the inclusion was widely expected and already in the price. The real driver was two years of profit growth."],
  bls: ["New money at a discount to the market price", "Dec 2026: BLS issues warrants to new investors at ₹242 while the stock trades at ₹291. Good news or bad?", "The stock rose 5% on the approval, but existing holders will be diluted and the new buyers start with a 17% cushion."],
  grse: ["A national event plus strong results in the same week", "16 May 2025: GRSE is up 42% in six sessions with RSI at 75. Jump in?", "It rose another 10% to a record within a week, and by early June brokers were asking whether to book gains. Event rallies move fast in both directions."],
  indusind: ["A bank accounting shock: the gap down", "10 Mar 2025: you hold IndusInd with a stop loss 8% below. What protects you?", "It opened and closed 27% lower the next day. The stop could not fill near its price; only a small position size limited the damage."],
  gensol: ["Red flags ignored until the collapse", "Early 2025: rating agencies downgrade Gensol's debt after a related company delays loan payments. The stock is down from its peak. Buy the dip?", "SEBI barred the promoters in April and the stock fell 92% in a year, with weeks of lower circuits nobody could sell into."],
  idfc: ["Fraud at one branch of a bank", "23 Feb 2026: IDFC First falls 20% on a ₹590 crore branch fraud; most of the money is recovered the next day. Buy the panic?", "Two months later it was still about 18% below the pre-fraud price. Recovered money did not bring back confidence quickly."],
  rajesh: ["The regulator questions the revenue", "Early 2026: Rajesh Exports has fallen 40% from its high and looks cheap. There is an open complaint about its accounts. Bargain?", "SEBI's June order said most revenue may have been inflated, and the stock hit back-to-back lower circuits. Cheap can get much cheaper."],
  syrma: ["Great results, and the price fails at the top", "12 May 2026: Syrma opens at a record on blowout results, then turns red within hours. What is the message?", "When the best news cannot hold the price, buyers may be exhausted. It is a reason to tighten stops or book profit, not to add."],
  sailife: ["Profit up, stock down", "15 May 2026: Sai Life's profit rose 18%, but the stock falls 13%. Panic?", "Growth had slowed from what buyers expected. Those who held saw a new high in August as growth recovered, but only a pre-set stop or size rule tells you whether to hold."],
  maruti: ["A tax cut lifts a whole sector", "15 Aug 2025: the government announces a GST cut that will lower small car prices. Which stock gains most?", "The company most exposed, Maruti, rose 19% in under a month to a record. Read which businesses a policy changes the most."],
  nse: ["A big IPO lists flat, dips, then re-rates", "Late Sep 2026: NSE falls below its IPO price days after listing. Write it off?", "With strong results and new broker coverage it rose 45% above the issue price by December. Listing day alone says little about a business."]
};

// Case drills for the Practice tab: options, the right one, and the principle to keep.
D.drills = {
  cupid: [["Chase it with all your money", "Wait for a 50% pullback before even looking", "Consider a small position with a stop, because the trend and guidance are both rising"], 2, "Rising guidance plus new highs is a strong combination, but high-volatility stocks need small size."],
  welspun: [["Buy big on the headline", "Note that most of the move came before the news, and size small if you buy at all", "Short it because the news is out"], 1, "The best entry is usually during the quiet climb, not on the headline day."],
  mtar: [["Hold every share, themes always continue", "Book part of the gain and trail a stop on the rest", "Buy more at the record"], 1, "Booking part of a big gain protects you when a theme cools or one customer slows."],
  sansera: [["Ignore it, one quarter means nothing", "Check whether the new business keeps growing in the next results", "Buy because auto stocks are cheap"], 1, "A re-rating lasts only while the new story keeps showing up in the numbers."],
  aegis: [["Wait for the shareholding filing before acting", "Treat the breakout on results as the early signal, and use filings later to confirm", "Ignore it until a news channel covers it"], 1, "Price and volume are live; filings arrive weeks later and confirm who bought."],
  datapat: [["The bid guarantees the order", "Strong orders matter, but a bid is not a contract, so size for the risk of delay", "Falling revenue means the stock must fall"], 1, "Separate firm orders from hopes. Price often runs ahead of both."],
  force: [["A stock that rests a year is dead", "A long base just under the old high can end in a strong breakout", "Only buy stocks making new highs every week"], 1, "Long bases build energy. Watch for the push through the old high on news and volume."],
  ather: [["Nothing, insiders don't matter", "A large shareholder paying more is a vote of confidence", "It means the company is in trouble"], 1, "Insiders and promoters putting in fresh money is one of the strongest footprints."],
  rubicon: [["Strong QIB demand at an IPO is a useful footprint, but results decide what happens next", "All IPOs with high subscription double", "Never buy any IPO"], 0, "Big institutional demand helps, but only continued results keep a new listing rising."],
  laurus: [["Buy the day before, index buying always lifts the price", "Expected index inclusions are usually priced in; earnings drove the real move", "Sell because MSCI added it"], 1, "By the time an inclusion is official, the market has usually priced it in."],
  bls: [["Pure good news, buy", "Mixed: new money and promoter buying, but dilution and new buyers at a 17% discount", "Pure bad news, sell"], 1, "Read the price and terms of any preferential issue, not just the headline amount."],
  grse: [["Jump in, it can only go up", "Recognise an overbought event rally and use small size with a clear stop", "Ignore defence stocks completely"], 1, "Event rallies can extend, but they reverse just as fast. Size for that."],
  indusind: [["The stop loss will sell at -8%", "Only position size limits the loss, because the price can gap far below the stop", "Averaging down after the fall"], 1, "Stops do not fill in a gap. Keep any single stock small enough that a 27% gap is survivable."],
  gensol: [["Buy the dip, it's much cheaper now", "Treat rating downgrades and related-party problems as red flags and stay out", "Wait for a Telegram tip"], 1, "Red flags outweigh any chart. A cheap price can go to near zero."],
  idfc: [["Buy everything at the low, the money came back", "Expect confidence to take time to return, and avoid oversized bets on a panic", "Short it after the fall"], 1, "After a governance shock, the price can stay low for months even when the money is recovered."],
  rajesh: [["It's a bargain after a 40% fall", "A long fall plus doubts about the accounts is a warning, not a bargain", "Buy because gold prices are up"], 1, "Falling prices with open questions about the accounts often lead to worse news."],
  syrma: [["Add more, the results were great", "Treat a failed record on great news as a warning and protect profits", "Ignore it, intraday moves never matter"], 1, "When good news cannot hold the price, buyers may be exhausted."],
  sailife: [["Panic sell everything", "The fall came from slower growth than expected; follow your pre-set stop and size", "Buy more without a plan"], 1, "Stocks trade on growth versus expectations, not on profit alone."],
  maruti: [["Every stock in the market equally", "The company most exposed to the tax cut, here small-car maker Maruti", "Companies the policy does not touch"], 1, "Ask which businesses a policy changes the most."],
  nse: [["Write it off after a weak listing", "Judge the business, results and coverage, not the listing day", "Only buy IPOs that list with a big pop"], 1, "Listing-day moves often reverse. The business decides the next six months."]
};
