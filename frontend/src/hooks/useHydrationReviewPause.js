import { useSyncExternalStore } from "react";
import { isHydrationReviewPaused, subscribeReviewPause } from "../services/hydrationReviewPause";

export default function useHydrationReviewPause(uid, date) {
  return useSyncExternalStore(
    subscribeReviewPause,
    () => isHydrationReviewPaused(uid, date),
    () => false,
  );
}
