export type Role = "administrator" | "management" | "plantation";
export type PackageState =
  | "printed" | "available" | "on_hold" | "damaged" | "missing" | "released" | "void";

export const roleNames: Record<Role, string> = {
  administrator: "Administrator",
  management: "Management",
  plantation: "Plantation",
};

export const stateNames: Record<PackageState, string> = {
  printed: "Not received yet",
  available: "Available",
  on_hold: "On hold",
  damaged: "Damaged",
  missing: "Missing",
  released: "Left the farm",
  void: "Void sticker",
};

export type StockCounts = {
  available: number;
  on_hold: number;
  damaged: number;
  missing: number;
  released: number;
  not_received: number;
};

export type StockRow = StockCounts & {
  product_id: string;
  product: string;
  size_id: string;
  size: string;
  low_stock_limit: number | null;
};

export type BatchRow = StockCounts & {
  id: string;
  code: string;
  product: string;
  product_id: string;
  made_on: string;
  expires_on: string | null;
};

export type PackageRow = {
  id: number;
  code: string;
  state: PackageState;
  sheet_id: string;
  batch_id: string;
  batch: string;
  product: string;
  size: string;
  made_on: string;
  expires_on: string | null;
};

export type MovementRow = {
  id: number;
  made_at: string;
  code: string;
  batch: string;
  product: string;
  size: string;
  from_state: PackageState;
  to_state: PackageState;
  note: string | null;
  person: string | null;
};

/** The choices each role sees. The database makes the final decision (app.may_move). */
export function nextStates(role: Role, state: PackageState): PackageState[] {
  if (role === "plantation") {
    if (state === "printed") return ["available"];
    if (state === "available") return ["on_hold", "damaged"];
    return state === "on_hold" ? ["damaged"] : [];
  }
  if (role !== "administrator" || state === "void") return [];
  if (state === "printed") return ["available", "void"];
  return (["available", "on_hold", "damaged", "missing", "released"] as const).filter(
    (next) => next !== state,
  );
}

const day = new Intl.DateTimeFormat("en-PH", { dateStyle: "medium", timeZone: "UTC" });
const moment = new Intl.DateTimeFormat("en-PH", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Manila",
});
export const formatDay = (date: string) => day.format(new Date(`${date}T00:00:00Z`));
export const formatMoment = (time: string) => moment.format(new Date(time));
