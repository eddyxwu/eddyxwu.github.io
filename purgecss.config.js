module.exports = {
  content: ["_site/**/*.html", "_site/**/*.js"],
  css: ["_site/assets/css/*.css"],
  output: "_site/assets/css/",
  safelist: [/^medium-zoom/], // added by the image zoom script, so not found in the pages
  skippedContentGlobs: ["_site/assets/**/*.html"],
};
