// Initialize medium zoom.
$(document).ready(function () {
  medium_zoom = mediumZoom("[data-zoomable]", {
    // Slightly see-through page background. Written this way so it also works when the color is minified (e.g. #fff).
    background: "color-mix(in srgb, var(--global-bg-color) 93%, transparent)",
  });

  // Keep tall images from filling the whole window: leave up to 20% of its height free on each side,
  // but always let the image grow by at least 10% if there is room.
  medium_zoom.on("open", function (event) {
    const shown = event.target.getBoundingClientRect();
    const margin = Math.min(window.innerHeight * 0.2, (window.innerHeight - shown.height * 1.1) / 2, (window.innerWidth - shown.width * 1.1) / 2);
    medium_zoom.update({ margin: Math.max(16, margin) });
  });
});
