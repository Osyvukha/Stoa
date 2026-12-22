// "Versions" drop-down: 12.22.2026 (root) and 12.08.2026 (/prev/). Keeps the current route (#hash) when switching.
(function () {
  if (/[?&]embed\b/.test(location.search) || window.top !== window) return;
  var inPrev = /\/prev(\/|$)/.test(location.pathname);
  var base = location.pathname.replace(/\/prev(\/[^/]*)?$/, "/").replace(/\/[^/]*\.html$/, "/");
  var wrap = document.createElement("div"); wrap.className = "sw-pill vsw";
  var lab = document.createElement("label"); lab.htmlFor = "vsw-sel"; lab.textContent = "Versions";
  var sel = document.createElement("select"); sel.id = "vsw-sel";
  [["12.22.2026", base], ["12.08.2026", base + "prev/"]].forEach(function (o, i) {
    var op = document.createElement("option"); op.textContent = o[0]; op.value = o[1]; op.selected = (i === 1) === inPrev; sel.appendChild(op);
  });
  sel.addEventListener("change", function () { location.href = sel.value + location.hash; });
  wrap.appendChild(lab); wrap.appendChild(sel);
  var g = document.getElementById("sw-group"); if (!g) { g = document.createElement("div"); g.id = "sw-group"; g.className = "sw-group"; document.body.appendChild(g); }
  g.appendChild(wrap);
})();
