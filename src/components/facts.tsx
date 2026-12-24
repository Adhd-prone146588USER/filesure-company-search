import type { Status } from "@/lib/search/index.ts";

const COLOURS: Record<Status, string> = {
  Active: "text-active",
  Amalgamated: "text-amalgamated",
  "Strike Off": "text-strike-off",
  "Under Liquidation": "text-liquidation",
};

/** Always words as well as colour; a hollow dot means no longer active. */
export function StatusText({ status }: { status: Status }) {
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap font-medium ${COLOURS[status]}`}>
      <span aria-hidden className={`size-2 rounded-full border-2 border-current ${status === "Active" ? "bg-current" : ""}`} />
      {status}
    </span>
  );
}

/** U52469 TN 2007 PTC 116303: the state, year and serial are what people compare. */
export function CompanyNumber({ number }: { number: string }) {
  return (
    <span className="whitespace-nowrap tabular-nums text-soft">
      {number.slice(0, 6)}
      <span className="font-medium text-ink">{number.slice(6, 12)}</span>
      {number.slice(12, 15)}
      <span className="font-medium text-ink">{number.slice(15)}</span>
    </span>
  );
}
