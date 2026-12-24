export const STATUSES = ["Active", "Amalgamated", "Strike Off", "Under Liquidation"] as const;
export type Status = (typeof STATUSES)[number];

/** One row of companies.csv. Values are kept exactly as supplied. */
export type Company = {
  number: string;
  name: string;
  formerName: string | null;
  state: string;
  incorporated: string; // YYYY-MM-DD
  status: Status;
  paidUpCapital: number; // rupees
};

export type Filters = { states?: string[]; statuses?: Status[] };
