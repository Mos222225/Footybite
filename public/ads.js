(() => {
  const cfg = window.FOOTYBITE_ADS || {};
  const slot = document.querySelector("[data-ad-slot='banner']");
  if (slot && cfg.bannerEnabled) slot.hidden = false;
  // Popunder code is intentionally not simulated. Add the network's approved snippet
  // to ads-config.js and follow AdCash frequency / consent / traffic policies.
})();
