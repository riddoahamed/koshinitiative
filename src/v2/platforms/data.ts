/* ── Who holds your money: the facts behind /bd/platforms ────────────────────
   Taken from what the Kosh app already carries (broker registry, fund-manager
   profiles, the Hot-or-Not deck) and from the InvestKorsi platform list.

   THE RULES
   · No ratings, no "safe", no "scam" in Kosh's own voice.
   · No Kosh partnership is claimed for anyone.
   · A claim about something going wrong appears only with a named source and a
     link, worded as that source reported it.
   · A missing fact is left out, never guessed.
   · Crowdfunding: no operative BSEC crowdfunding framework could be found on
     1 Jan 2027, so no platform is described as licensed for it.            */

export type PlatformKind = "broker" | "bank" | "wallet" | "fund" | "crowd" | "app";

export interface Kind {
  id: PlatformKind;
  label: string;
  one: string;
  oversight: string;
  canDo: string;
  ask: string;
}

export const KINDS: Kind[] = [
  { id: "broker", label: "Brokers", one: "Stockbroker", oversight: "BSEC licence, Dhaka Stock Exchange member", canDo: "Open a BO account and buy shares", ask: "What are the commission and yearly account fees, and how long does a withdrawal take?" },
  { id: "bank", label: "Banks", one: "Bank or finance company", oversight: "Bangladesh Bank", canDo: "Savings accounts, FDR and DPS", ask: "What is today's rate for your term, and what do you lose if you break it early?" },
  { id: "wallet", label: "Mobile money", one: "Mobile money", oversight: "Bangladesh Bank", canDo: "Send, pay, and open a partner bank's DPS", ask: "Which bank actually holds the DPS, and what does cashing out cost?" },
  { id: "fund", label: "Fund managers", one: "Mutual fund manager", oversight: "BSEC", canDo: "Mutual funds and SIPs", ask: "What is the yearly charge, is there an exit fee, and who is the trustee?" },
  { id: "crowd", label: "Crowdfunding", one: "Crowdfunding", oversight: "No crowdfunding licence framework we could find", canDo: "Fund farm or business projects", ask: "What permission do you work under, and who pays if the project fails?" },
  { id: "app", label: "Apps and gold", one: "App", oversight: "Ask them which licence they hold", canDo: "Depends on the app", ask: "Who holds your money or gold, and can you take it out today?" },
];

export const kindOf = (id: PlatformKind) => KINDS.find((k) => k.id === id)!;

export interface RecordItem { when: string; source: string; claim: string; url: string }

export interface Platform {
  /** Matches the InvestKorsi slug where the ledger has one. */
  slug: string;
  name: string;
  kind: PlatformKind;
  domain: string;
  /** Left out where the site did not open cleanly when checked. */
  site?: string;
  siteLabel?: string;
  since?: string;
  what: string;
  /** Group or backer, where it is public. */
  partOf?: string;
  oversight?: string;
  canDo?: string;
  record?: RecordItem[];
}

export const PLATFORMS: Platform[] = [
  { slug: "brac-epl", name: "BRAC EPL Stock Brokerage", kind: "broker", domain: "bracepl.com", what: "Brokerage in the BRAC Bank group, with digital account opening.", since: "2009", partOf: "BRAC Bank group", site: "https://www.bracepl.com" },
  { slug: "lankabangla-sec", name: "LankaBangla Securities", kind: "broker", domain: "lankabangla.com", what: "One of the largest brokers on the Dhaka exchange, with the TradeX app.", since: "1997", partOf: "LankaBangla group", site: "https://www.lbsbd.com" },
  { slug: "city-brokerage", name: "City Brokerage", kind: "broker", domain: "thecitybank.com", what: "The stock brokerage arm of City Bank.", partOf: "City Bank group", site: "https://www.citybankplc.com", siteLabel: "Group website" },
  { slug: "idlc-securities", name: "IDLC Securities", kind: "broker", domain: "idlc.com", what: "Brokerage arm of IDLC, with regular research notes.", partOf: "IDLC group", site: "https://idlc.com", siteLabel: "Group website" },
  { slug: "ebl-securities", name: "EBL Securities", kind: "broker", domain: "ebl.com.bd", what: "The brokerage arm of Eastern Bank.", partOf: "Eastern Bank group", site: "https://www.eblsecurities.com" },
  { slug: "ucb-stock", name: "UCB Stock Brokerage", kind: "broker", domain: "ucbstock.com.bd", what: "The brokerage arm of United Commercial Bank.", partOf: "United Commercial Bank", site: "https://ucbstock.com.bd" },
  { slug: "cal-securities", name: "CAL Securities", kind: "broker", domain: "calbd.com.bd", what: "Bangladesh arm of the Capital Alliance group, in shares and fixed income.", partOf: "Capital Alliance group", canDo: "Shares and government securities", site: "https://calbd.com.bd" },
  { slug: "mika-securities", name: "MIKA Securities", kind: "broker", domain: "mikasecurities.net", what: "A long-running broker in shares and government securities.", since: "2005", canDo: "Shares and government securities", site: "https://www.mikasecurities.net" },
  { slug: "shanta-securities", name: "Shanta Securities", kind: "broker", domain: "shantaholdings.com", what: "A long-running broker with a research and advisory desk.", partOf: "Shanta group", site: "https://www.shantasecurities.com" },
  { slug: "brac-bank", name: "BRAC Bank", kind: "bank", domain: "bracbank.com", what: "A private commercial bank and a major shareholder of bKash.", since: "2001", site: "https://www.bracbank.com" },
  { slug: "city-bank", name: "City Bank", kind: "bank", domain: "citybankplc.com", what: "One of the older private banks, and the local American Express issuer.", since: "1983", site: "https://www.citybankplc.com" },
  { slug: "dbbl", name: "Dutch-Bangla Bank", kind: "bank", domain: "dutchbanglabank.com", what: "A private bank with a large ATM network. Runs Rocket.", since: "1996", site: "https://www.dutchbanglabank.com" },
  { slug: "ebl", name: "Eastern Bank", kind: "bank", domain: "ebl.com.bd", what: "A private commercial bank.", since: "1992", site: "https://www.ebl.com.bd" },
  { slug: "idlc-finance", name: "IDLC Finance", kind: "bank", domain: "idlc.com", what: "A large non-bank finance company, listed on the Dhaka exchange.", since: "1985", site: "https://idlc.com" },
  { slug: "ab-bank", name: "AB Bank", kind: "bank", domain: "abbl.com", what: "A private commercial bank.", site: "https://abbl.com" },
  { slug: "bkash", name: "bKash", kind: "wallet", domain: "bkash.com", what: "The largest mobile money service, with partner-bank DPS inside the app.", since: "2011", partOf: "BRAC Bank is a major shareholder", site: "https://www.bkash.com" },
  { slug: "nagad", name: "Nagad", kind: "wallet", domain: "nagad.com.bd", what: "Mobile money that grew out of the Bangladesh Post Office.", since: "2019", oversight: "Bangladesh Bank, interim approval", site: "https://nagad.com.bd", record: [{"when": "Checked 18 Oct 2026", "source": "Bangladesh Bank · Payment Systems", "claim": "Bangladesh Bank listed Nagad as Bangladesh Post Office's MFS with interim approval, a distinction from an unqualified full-licence claim.", "url": "https://www.bb.org.bd/en/index.php/financialactivity/paysystems"}] },
  { slug: "rocket", name: "Rocket", kind: "wallet", domain: "dutchbanglabank.com", what: "Dutch-Bangla Bank's mobile banking service.", since: "2011", partOf: "Dutch-Bangla Bank", site: "https://www.dutchbanglabank.com" },
  { slug: "edge-amc", name: "EDGE Asset Management", kind: "fund", domain: "edgeamc.com", what: "Fundamental research and concentrated holdings kept for years.", since: "2018", site: "https://www.edgeamc.com" },
  { slug: "ekush-wml", name: "Ekush Wealth Management", kind: "fund", domain: "ekushwml.com", what: "Research-driven funds, licensed in 2019.", since: "2019", site: "https://ekushwml.com" },
  { slug: "cwt-amc", name: "CWT Asset Management", kind: "fund", domain: "cwtamc.com", what: "Closed-end and open-end funds, licensed in 2019.", since: "2018", site: "https://cwtamc.com" },
  { slug: "icl-amc", name: "ICL Asset Management", kind: "fund", domain: "impresscapital.com", what: "The wealth-management arm of the Impress group.", since: "2014", partOf: "Impress group", site: "https://www.impresscapital.com" },
  { slug: "lr-global", name: "LR Global Bangladesh", kind: "fund", domain: "lrglobalbd.com", what: "Runs mutual funds in Bangladesh.", site: "https://lrglobalbd.com" },
  { slug: "vipb-amc", name: "VIPB Asset Management", kind: "fund", domain: "vipbamc.com", what: "Runs mutual funds in Bangladesh.", site: "https://vipbamc.com" },
  { slug: "shanta-amc", name: "Shanta Asset Management", kind: "fund", domain: "shanta-aml.com", what: "Runs mutual funds in Bangladesh.", partOf: "Shanta group", site: "https://shanta-aml.com" },
  { slug: "idlc-amc", name: "IDLC Asset Management", kind: "fund", domain: "idlc.com", what: "Runs mutual funds in Bangladesh.", partOf: "IDLC group", site: "https://idlc.com", siteLabel: "Group website" },
  { slug: "ucb-amc", name: "UCB Asset Management", kind: "fund", domain: "ucbasset.com", what: "Runs mutual funds in Bangladesh.", partOf: "United Commercial Bank group", site: "https://ucbasset.com" },
  { slug: "lankabangla-amc", name: "LankaBangla Asset Management", kind: "fund", domain: "lankabangla.com", what: "Runs mutual funds in Bangladesh.", partOf: "LankaBangla group", site: "https://www.lankabangla.com", siteLabel: "Group website" },
  { slug: "icb-amc", name: "ICB Asset Management", kind: "fund", domain: "icbamcl.gov.bd", what: "The fund arm of the state-owned Investment Corporation of Bangladesh.", partOf: "Investment Corporation of Bangladesh", site: "https://icbamcl.gov.bd" },
  { slug: "ifarmer", name: "iFarmer", kind: "crowd", domain: "ifarmer.asia", what: "Units in named farm projects.", since: "2019", partOf: "Backed by Startup Bangladesh", site: "https://ifarmer.asia" },
  { slug: "wegro", name: "WeGro", kind: "crowd", domain: "wegro.global", what: "Farm and trade cycles packaged as projects to fund.", since: "2021", site: "https://wegro.global" },
  { slug: "biniyog", name: "Biniyog", kind: "crowd", domain: "biniyog.io", what: "Funds small-business stock through Murabaha (Shariah) contracts.", since: "2021", site: "https://biniyog.io" },
  { slug: "briddhi", name: "Briddhi", kind: "app", domain: "briddhi.net", what: "Brings several fund managers' mutual funds into one app.", canDo: "Start a SIP or lump sum in mutual funds", site: "https://briddhi.net" },
  { slug: "gold-kinen", name: "Gold Kinen", kind: "app", domain: "goldkinen.com", what: "Buy 22K gold in small amounts, kept in a vault.", since: "2021", oversight: "Not a bank or a licensed exchange", canDo: "Buy gold in small amounts", site: "https://goldkinen.com" },
];

/** Schemes and failures that are on the public record, as the sources reported them. */
export const PAST: Array<{ name: string; years: string; what: string; record: RecordItem[] }> = [
  { name: "MTFE", years: "2022–2023", what: "A 'metaverse foreign exchange' app promising AI-driven trading profits, spread by an MLM referral network.", record: [{"when": "August 2023", "source": "The Business Standard", "claim": "MTFE abruptly blocked withdrawals and collapsed in August 2023, leaving tens of thousands of Bangladeshis unable to recover their deposits.", "url": "https://www.tbsnews.net/bangladesh/crime/ponzi-trading-app-mtfe-collapses-tens-thousands-lose-everything-684958"}, {"when": "2023", "source": "Dhaka Tribune / CID", "claim": "CID sought information on the operation, which it said siphoned off thousands of crore of taka from Bangladeshi investors using cryptocurrency; the platform faked profits and losses to look like real trading.", "url": "https://www.dhakatribune.com/bangladesh/323514/cid-seeks-information-on-mtfe-scam"}] },
  { name: "Destiny 2000", years: "2000–2012", what: "A multi-level marketing group that collected money from the public for tree plantation and co-operative schemes.", record: [{"when": "2012", "source": "The Daily Star", "claim": "Cases filed in 2012 alleged Destiny collected Tk 1,901 crore from investors and embezzled Tk 1,861.45 crore of it.", "url": "https://www.thedailystar.net/news/bangladesh/crime-justice/news/destiny-scam-rafiqul-amin-gets-12-years-jail-term-harun-4-years-3021996"}, {"when": "May 2022", "source": "The Daily Star", "claim": "In May 2022 a Dhaka court sentenced 46 people in a money-laundering case; MD Rafiqul Amin received 12 years and chairman Harun-Ur-Rashid 4 years.", "url": "https://www.thedailystar.net/news/bangladesh/crime-justice/news/destiny-scam-rafiqul-amin-gets-12-years-jail-term-harun-4-years-3021996"}] },
  { name: "Jubok", years: "1994–2006", what: "A 'society' that took public deposits promising a doubling return, outside banking law.", record: [{"when": "2006 onward", "source": "The Daily Star", "claim": "When suspended in 2006, Jubok claimed it had collected only Tk 37.78 crore from 2.67 lakh clients — a government probe later found it owed about Tk 2,147 crore.", "url": "https://www.thedailystar.net/news-detail-172259"}, {"when": "reported over 2015–2021", "source": "The Business Standard", "claim": "Roughly 350,000 depositors were left chasing their money, most of whom never got it back.", "url": "https://www.tbsnews.net/bangladesh/crime/duped-jubok-clients-still-lurch-155125"}] },
  { name: "UniPay2U", years: "2010–2012", what: "An MLM that promised returns from 'gold trades abroad', paid through monthly rebates.", record: [{"when": "2010–2012", "source": "The Business Standard", "claim": "UniPay2U collected about Tk 6,000 crore from roughly six lakh investors in just 13 months; Bangladesh Bank froze its accounts.", "url": "https://www.tbsnews.net/bangladesh/you-pay-we-dont-unipays-unending-story-149320"}, {"when": "January 2019", "source": "The Daily Star", "claim": "In January 2019 a Dhaka court sentenced six UniPay2U officials, including the chairman and MD, to 12 years and fined them around Tk 2,702 crore.", "url": "https://www.thedailystar.net/country/unipay2u-multi-level-marketing-fraud-6-given-12yrs-jail-for-tk-1351cr-corruption-1691686"}] },
  { name: "Ehsan Group", years: "2000s–2019", what: "A deposit-collection group in Pirojpur that promised fixed monthly returns 'under Shariah'.", record: [{"when": "September 2021", "source": "The Business Standard", "claim": "Ehsan Group chairman Ragib Ahsan, an imam-turned-entrepreneur, was arrested in September 2021 over allegations of large-scale embezzlement.", "url": "https://www.tbsnews.net/bangladesh/ehsan-group-chairman-arrested-over-tk17000cr-embezzlement-300565"}, {"when": "2021", "source": "The Daily Star", "claim": "CID said the group used religious clout to take deposits, collecting at least Tk 130 crore from more than 10,000 customers across Pirojpur, Jhalakathi and Bagerhat.", "url": "https://www.thedailystar.net/news/bangladesh/crime-justice/news/home-made-scam-2984846"}] },
  { name: "Dolancer", years: "~2012–2013", what: "An 'online outsourcing' scheme that charged a joining fee to 'earn' by clicking ads and recruiting.", record: [{"when": "2013", "source": "The Daily Star", "claim": "Dolancer and similar 'online income' firms charged joining fees of roughly Tk 5,600–8,000, camouflaged as outsourcing companies, and mainly targeted students before withdrawals dried up.", "url": "https://www.thedailystar.net/frontpage/news/defrauded-online-2013613"}, {"when": "2013", "source": "The Daily Star", "claim": "BASIS, the software industry association, publicly warned that such 'online income' schemes were frauds unrelated to genuine IT outsourcing.", "url": "https://www.thedailystar.net/news-detail-239674"}] },
  { name: "Evaly", years: "2018–2021", what: "An e-commerce platform that took customer payments upfront against very large discounts.", record: [{"when": "July 2021", "source": "The Business Standard", "claim": "Evaly reported total liabilities of Tk 543 crore as of 15 July 2021 — Tk 311 crore owed to more than 200,000 shoppers and Tk 206 crore to suppliers.", "url": "https://www.tbsnews.net/bangladesh/corruption/evaly-where-did-all-money-go-304822"}, {"when": "September 2021", "source": "The Daily Star", "claim": "CEO Mohammad Rassel and chairperson Shamima Nasrin were arrested in September 2021; both were later sentenced in fraud cases.", "url": "https://www.thedailystar.net/news/bangladesh/crime-justice/news/evaly-couple-cuffs-2177726"}] },
  { name: "E-Orange", years: "2019–2021", what: "An e-commerce outlet that took advance payments for products it largely never delivered.", record: [{"when": "2021", "source": "The Daily Star", "claim": "E-orange owners and staff were sued over embezzling around Tk 1,100 crore in advance money from roughly one lakh customers without delivering products.", "url": "https://www.thedailystar.net/business/economy/e-commerce/news/e-orange-owners-staff-sued-embezzling-tk-1100-crore-customers-2154316"}, {"when": "2021", "source": "The Business Standard", "claim": "Owner Sonia Mehzabin and her husband Masukur Rahman were sent to jail; investigators described it as a planned 'family fraud', with customers' money used to buy assets.", "url": "https://www.tbsnews.net/bangladesh/corruption/eornage-planned-family-fraud-298786"}] },
  { name: "Alesha Mart", years: "2020–2021", what: "An e-commerce platform that lured shoppers with cashback funded by advance deposits.", record: [{"when": "2022", "source": "The Business Standard", "claim": "Alesha Mart withdrew Tk 1,999.2 crore of the Tk 2,001.28 crore ever deposited in its accounts, leaving only about Tk 2.07 crore frozen.", "url": "https://www.tbsnews.net/economy/alesha-mart-goes-kaput-338026"}, {"when": "February 2023", "source": "The Daily Star", "claim": "By February 2023 Alesha Mart had drawn 2,157 customer complaints; only about Tk 1 crore could be recovered.", "url": "https://www.thedailystar.net/business/economy/e-commerce/news/year-passes-few-get-redress-3073686"}] },
  { name: "Dhamaka Shopping", years: "2020–2021", what: "A 'cashback voucher' e-commerce platform that failed to deliver paid orders.", record: [{"when": "2021", "source": "The Business Standard", "claim": "Investigators alleged over Tk 100 crore of customer and merchant money was laundered by Dhamaka officials, and its managing director SMD Jashimuddin Chisty fled to the US.", "url": "https://www.tbsnews.net/bangladesh/full-blown-crackdown-errant-e-commerce-sites-begins-311488"}, {"when": "2021–2023", "source": "The Daily Star", "claim": "Dhamaka Shopping was among the platforms named in the 2021 e-commerce fraud crackdown; by early 2023 it had drawn hundreds of unresolved customer complaints.", "url": "https://www.thedailystar.net/business/economy/e-commerce/news/year-passes-few-get-redress-3073686"}] },
  { name: "Qcoom", years: "2020–2021", what: "An e-commerce platform that took advance payments for discounted goods it didn't deliver.", record: [{"when": "October 2021", "source": "Dhaka Tribune", "claim": "Qcoom owner Ripon Mia was arrested following allegations that he embezzled around Tk 250 crore of customers' advance payments.", "url": "https://archive.dhakatribune.com/bangladesh/2021/10/04/detectives-arrest-qcoom-owner"}] },
  { name: "Sirajganj Shop", years: "2020–2021", what: "A cashback-style e-commerce platform named in the 2021 fraud crackdown for undelivered prepaid orders.", record: [{"when": "2021", "source": "The Business Standard", "claim": "Sirajganj Shop was among the e-commerce platforms named in the 2021 crackdown over allegations of fraud, embezzlement and undelivered prepaid orders.", "url": "https://www.tbsnews.net/bangladesh/full-blown-crackdown-errant-e-commerce-sites-begins-311488"}] },
  { name: "PK Halder", years: "2019–2023", what: "Prasanta Kumar Halder drained licensed non-bank financial institutions through loans to connected parties — and depositors lost access to their money.", record: [{"when": "reported 2022–2023", "source": "New Age", "claim": "PK Halder took loans of around Tk 3,500 crore from four financial institutions — International Leasing, People's Leasing, FAS Finance and BIFC.", "url": "https://www.newagebd.net/article/214401/pk-halder-jailed-for-22-years"}, {"when": "October 2023", "source": "Prothom Alo", "claim": "In October 2023 a Dhaka court sentenced Halder to 22 years — 10 for amassing illegal wealth and 12 for money laundering — and fined him Tk 1,044 crore. Thirteen others got 7 years each.", "url": "https://en.prothomalo.com/bangladesh/crime-and-law/ne2vwuo3hm"}] },
];
