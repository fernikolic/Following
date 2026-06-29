/**
 * X Default to Following
 *
 * Automatically clicks the "Following" tab on the X/Twitter home timeline
 * so you never have to see "For You" first.
 *
 * Strategy:
 *  1. Only act on the home page (/, /home).
 *  2. Find tabs via [role="tab"] first (accessible, stable), fall back to
 *     anchors/spans containing "Following".
 *  3. Respect aria-selected to avoid infinite click loops.
 *  4. Use a polling interval that self-clears, plus a MutationObserver
 *     as a secondary trigger for React's deferred rendering.
 */

(function () {
  "use strict";

  // Only run on the home timeline
  const path = window.location.pathname;
  if (path !== "/" && path !== "/home") return;

  /**
   * Attempt to find and click the "Following" tab.
   * Returns true on success (tab found and either clicked or already active).
   */
  function switchToFollowing() {
    // Prefer role="tab" elements (stable selector), then broaden to links/spans
    const candidates = document.querySelectorAll(
      '[role="tab"], [role="tablist"] a, [role="tablist"] span'
    );

    for (const el of candidates) {
      if (el.textContent.trim() === "Following") {
        const isSelected = el.getAttribute("aria-selected") === "true";
        if (!isSelected) {
          el.click();
        }
        return true;
      }
    }
    return false;
  }

  // --- Primary: polling interval (handles most cases) ---
  let attempts = 0;
  const MAX_ATTEMPTS = 30; // 15 seconds max

  const checkInterval = setInterval(() => {
    attempts++;
    if (switchToFollowing() || attempts >= MAX_ATTEMPTS) {
      clearInterval(checkInterval);
    }
  }, 500);

  // --- Secondary: MutationObserver for React deferred renders ---
  const observer = new MutationObserver(() => {
    if (switchToFollowing()) {
      observer.disconnect();
      clearInterval(checkInterval); // clean up the interval too
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  // Safety: disconnect observer after 15s regardless
  setTimeout(() => {
    observer.disconnect();
  }, 15000);
})();
