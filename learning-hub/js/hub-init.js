// start-up
/* ---------- start ---------- */
(function init(){
  const h=location.hash.slice(1);
  show(TRACKS[h]?h:'home',true);
})();
