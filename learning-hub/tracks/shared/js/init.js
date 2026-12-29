// start-up
/* ---------- start ---------- */
(function init(){
  const h=(location.hash||'').slice(1);if(VIEWS[h])tab=h;
  paintFoot();render();
})();
