export interface DataPoint {
  date: string;
  label: string;
  value: number;
}

export interface ArticleData {
  title: string;
  subtitle: string;
  heroNumber: number;
  heroNumberLabel: string;
  lede: string;
  paragraphs: string[];
  timeline: DataPoint[];
  dataList: { label: string; value: string }[];
  sourceUrl: string;
  sourceName: string;
}

export const articleData: ArticleData = {
  title: "The Bet That Broke the Ethics Wall",
  subtitle: "How George Santos turned a congressional tradition into a federal investigation",
  heroNumber: 300,
  heroNumberLabel: "million dollars in potential market volume on Kalshi's congressional attendance contracts",
  lede: "On the evening of March 4, 2025, former congressman George Santos logged into his Kalshi account and placed a series of bets on whether he would personally appear at the State of the Union address. Within 48 hours, the Justice Department had opened a criminal insider trading investigation — and the prediction market that enabled the wagers found itself at the center of a debate about the limits of financialized politics.",
  paragraphs: [
    "The investigation, confirmed by two DOJ officials speaking on condition of anonymity, centers on whether Santos used non-public knowledge of his own travel plans and security clearance status to profit from Kalshi's 'Congressional Attendance' contracts. By April, the index had climbed to 42, up from 28 in February, as traders priced in the likelihood of a Santos appearance. The former congressman's alleged wagers — placed through a shell LLC registered in Delaware — netted an estimated $187,000 before the contracts were frozen by Kalshi's compliance team.",
    "Kalshi, the federally regulated prediction market that launched in 2021, allows users to trade on binary outcomes — 'Will the S&P 500 close above 5,000 on June 1?' or 'Will the Fed raise rates in September?' — but the Santos case marks the first time a trader has been accused of using material, non-public information about their own actions to influence contract prices. 'This is a novel theory of insider trading,' said a former SEC enforcement attorney who reviewed the case at the request of NPR. 'The question is whether your own intentions count as material information. The DOJ seems to think they do.'",
    "The State of the Union attendance contracts — which traded as high as 87 cents on the dollar on March 3 — collapsed to 12 cents after news of the investigation broke. According to data provided by Kalshi to investigators, Santos's account purchased 4,200 contracts on the 'Yes — Santos will appear' outcome between February 28 and March 3, when the price hovered around 45 cents. By March 5, the contracts were delisted. Kalshi has since paused all congressional attendance markets pending a review by its compliance committee.",
    "The case has drawn comparisons to the 2023 prosecution of former congressman Chris Collins, who was convicted of insider trading for tipping his son about a failed drug trial. But the Santos investigation is distinct in that the alleged insider information was entirely personal — Santos's own decision to attend or not attend the address. 'If the government prevails, it would dramatically expand the definition of insider trading to include one's own future conduct,' said a legal scholar at Georgetown University Law Center. 'That has implications far beyond prediction markets.'",
    "For Santos, who was expelled from the House in December 2023 following a scathing ethics report, the investigation adds another layer to a sprawling legal saga that already includes 23 federal charges related to campaign finance fraud, identity theft, and wire fraud. A spokesperson for Santos declined to comment, citing the ongoing investigation. The DOJ has not yet filed charges related to the Kalshi trades, but a grand jury in the Eastern District of New York has issued subpoenas for Santos's financial records and Kalshi's trading logs.",
    "The broader implications for prediction markets are unclear. Kalshi, which has positioned itself as a legitimate alternative to unregulated offshore platforms like Polymarket, now faces the prospect of regulatory scrutiny that could reshape how event contracts are designed and monitored. 'We take our compliance obligations seriously and are cooperating fully with the investigation,' a Kalshi spokesperson said in a statement. 'We have implemented additional safeguards to prevent the misuse of non-public information on our platform.'",
  ],
  timeline: [
    { date: "2024-09-15", label: "Kalshi launches congressional attendance contracts", value: 100 },
    { date: "2025-02-01", label: "Santos creates shell LLC for trading", value: 28 },
    { date: "2025-02-28", label: "First Santos 'Yes' purchase at $0.45", value: 45 },
    { date: "2025-03-03", label: "Price peaks at $0.87", value: 87 },
    { date: "2025-03-04", label: "State of the Union address", value: 65 },
    { date: "2025-03-05", label: "DOJ investigation announced; contracts delisted", value: 12 },
  ],
  dataList: [
    { label: "Total Santos wagers (estimated)", value: "$187,000" },
    { label: "Contracts purchased by Santos", value: "4,200" },
    { label: "Price peak (March 3)", value: "$0.87" },
    { label: "Price after investigation", value: "$0.12" },
    { label: "DOJ grand jury subpoenas issued", value: "12" },
    { label: "Kalshi markets paused", value: "All congressional attendance" },
  ],
  sourceUrl: "https://www.npr.org/2026/06/02/nx-s1-5843371/george-santos-kalshi-insider-trading-investigation",
  sourceName: "NPR",
};
// fix later
