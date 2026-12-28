/** Preserve only campaign tags and the landing path across this browser session. */
const key = "nsj-attribution-v1";
export function captureAttribution() {
  const params = new URLSearchParams(window.location.search);
  const current = {
    landingPath: window.location.pathname.slice(0, 200),
    utmSource: params.get("utm_source")?.slice(0, 120) || null,
    utmMedium: params.get("utm_medium")?.slice(0, 120) || null,
    utmCampaign: params.get("utm_campaign")?.slice(0, 120) || null,
  };
  try {
    const stored = sessionStorage.getItem(key);
    if (stored && !current.utmSource && !current.utmMedium && !current.utmCampaign) {
      return JSON.parse(stored) as typeof current;
    }
    sessionStorage.setItem(key, JSON.stringify(current));
  } catch {
    /* Attribution must never prevent a lead. */
  }
  return current;
}
