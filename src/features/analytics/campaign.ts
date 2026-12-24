const KEY = "gintaura-campaign";
const FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

/** Keeps only standard campaign labels, with unusual characters removed. */
export function parseCampaign(search: string): string {
  const params = new URLSearchParams(search);
  return FIELDS.flatMap((field) => {
    const value = (params.get(field) ?? "").replace(/[^\w .|-]/g, "").trim().slice(0, 80);
    return value ? [`${field}=${value}`] : [];
  }).join("; ");
}

/** Call only after consent. Remembers the ad that started this visit. */
export function rememberCampaign() {
  const campaign = parseCampaign(window.location.search);
  if (!campaign) return;
  try {
    sessionStorage.setItem(KEY, campaign);
  } catch {
    // Storage is blocked, so the inquiry is sent without a campaign.
  }
}

export function readCampaign(): string {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

export function forgetCampaign() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // Nothing was stored.
  }
}
