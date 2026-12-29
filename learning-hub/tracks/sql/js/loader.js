// Loads scripts one after another, in order, with plain <script> tags.
// Each file shows up separately in the browser dev tools (Sources tab), so you can set breakpoints per file.
function loadScripts(list) {
  list.forEach(function (src) { document.write('<script src="' + src + '"><\/script>'); });
}
