// Browser-local safety hold. Only the account/day key and a pause flag are stored;
// safety answers, profile details and drink records remain in their existing stores.
export const REVIEW_PAUSE_EVENT = "herwell:hydration-review-pause";

function pauseKey(uid, date) {
  return typeof uid === "string" && uid && typeof date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? "herwell:hydration-review-pause:" + encodeURIComponent(uid) + ":" + date : null;
}

export function createReviewPauseStore(getStorage) {
  // If storage is unavailable, continue holding in this running browser tab.
  const fallback = new Set();
  return {
    isPaused(uid, date) {
      const key = pauseKey(uid, date);
      if (!key) return false;
      try {
        return fallback.has(key) || getStorage()?.getItem(key) === "1";
      } catch {
        return fallback.has(key);
      }
    },
    setPaused(uid, date, pending) {
      const key = pauseKey(uid, date);
      if (!key || typeof pending !== "boolean") return false;
      if (pending) fallback.add(key);
      else fallback.delete(key);
      try {
        const storage = getStorage();
        if (!storage) return false;
        if (pending) storage.setItem(key, "1");
        else storage.removeItem(key);
        // Storage is authoritative after a successful write, so other tabs can clear it.
        fallback.delete(key);
        return true;
      } catch {
        return false;
      }
    },
  };
}

const browserStore = createReviewPauseStore(() => globalThis.window?.localStorage);

export function isHydrationReviewPaused(uid, date) {
  return browserStore.isPaused(uid, date);
}

export function setHydrationReviewPaused(uid, date, pending) {
  const persisted = browserStore.setPaused(uid, date, pending);
  globalThis.window?.dispatchEvent(new Event(REVIEW_PAUSE_EVENT));
  return persisted;
}

export function subscribeReviewPause(callback) {
  const browser = globalThis.window;
  if (!browser) return () => {};
  browser.addEventListener(REVIEW_PAUSE_EVENT, callback);
  browser.addEventListener("storage", callback);
  return () => {
    browser.removeEventListener(REVIEW_PAUSE_EVENT, callback);
    browser.removeEventListener("storage", callback);
  };
}
