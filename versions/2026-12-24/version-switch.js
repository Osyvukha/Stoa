// "Versions" drop-down: 12.24.2026 (/versions/2026-12-24/), 12.23.2026 (/versions/2026-12-23/), 12.22.2026 (root), 12.08.2026 (/prev/). Keeps the current route (#hash) when switching.
(function () {
  if (/[?&]embed\b/.test(location.search) || window.top !== window) return;
  var m = location.pathname.match(/\/(prev|versions\/2026-12-2[34])(\/[^/]*)?$/), cur = m ? m[1] : "";
  var base = location.pathname.replace(/\/(prev|versions\/2026-12-2[34])(\/[^/]*)?$/, "/").replace(/\/[^/]*\.html$/, "/");
  var wrap = document.createElement("div"); wrap.className = "sw-pill vsw";
  var lab = document.createElement("label"); lab.htmlFor = "vsw-sel"; lab.textContent = "Versions";
  var sel = document.createElement("select"); sel.id = "vsw-sel";
  [["12.24.2026", "versions/2026-12-24/", "versions/2026-12-24"], ["12.23.2026", "versions/2026-12-23/", "versions/2026-12-23"], ["12.22.2026", "", ""], ["12.08.2026", "prev/", "prev"]].forEach(function (o) {
    var op = document.createElement("option"); op.textContent = o[0]; op.value = base + o[1] + (o[2] === "" ? "?v=1222" : ""); op.selected = o[2] === cur; sel.appendChild(op);
  });
  sel.addEventListener("change", function () { location.href = sel.value + location.hash; });
  wrap.appendChild(lab); wrap.appendChild(sel);
  var g = document.getElementById("sw-group"); if (!g) { g = document.createElement("div"); g.id = "sw-group"; g.className = "sw-group"; document.body.appendChild(g); }
  g.appendChild(wrap);
})();
