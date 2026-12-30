import { useEffect, useRef } from "react";

const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

function focusableElements(dialog) {
  return [...dialog.querySelectorAll(FOCUSABLE)].filter(element =>
    element.tabIndex >= 0 && element.getClientRects().length > 0 &&
    !element.closest("[hidden], [inert], [aria-hidden='true']"));
}

// Dialog focus is moved inside, kept inside, and restored to the opening control.
export default function useHydrationDialog(modal, writeLock, close) {
  const dialogRef = useRef(null);
  const returnFocus = useRef(null);
  // close is a stable callback supplied by the page.
  useEffect(() => {
    if (!modal) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previous = returnFocus.current || document.activeElement;
    const body = document.body;
    const overflow = body.style.overflow;
    body.style.overflow = "hidden";
    const focusFirst = () => (focusableElements(dialog)[0] || dialog).focus({ preventScroll: true });
    focusFirst();
    function onKey(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        if (!writeLock.current) close();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusableElements(dialog);
      if (!items.length) {
        event.preventDefault();
        dialog.focus({ preventScroll: true });
        return;
      }
      const index = items.indexOf(document.activeElement);
      if (index < 0 || (event.shiftKey && index === 0) ||
          (!event.shiftKey && index === items.length - 1)) {
        event.preventDefault();
        (event.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    }
    function keepFocus(event) {
      if (!dialog.contains(event.target)) focusFirst();
    }
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("focusin", keepFocus, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("focusin", keepFocus, true);
      body.style.overflow = overflow;
      // Wait until the background is no longer inert and any write has finished.
      window.requestAnimationFrame(() => {
        if (document.querySelector(".hy-overlay")) return;
        if (previous?.isConnected && !previous.disabled && !previous.closest("[inert]")) {
          previous.focus({ preventScroll: true });
        } else {
          document.querySelector(".hy-tabs button[aria-pressed='true']")?.focus({ preventScroll: true });
        }
      });
    };
  }, [modal, writeLock, close]);
  return { dialogRef, returnFocus };
}
