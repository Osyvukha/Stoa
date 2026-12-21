// "Versions" drop-down: New (root) and Previous (/prev/). Keeps the current route (#hash) when switching.
(function () {
  if (/[?&]embed\b/.test(location.search) || window.top !== window) return;
  var inPrev = /\/prev(\/|$)/.test(location.pathname);
  var base = location.pathname.replace(/\/prev(\/[^/]*)?$/, "/").replace(/\/[^/]*\.html$/, "/");
  var css = document.createElement("style");
  css.textContent = ".vsw{position:fixed;left:12px;bottom:12px;z-index:5;display:flex;align-items:center;gap:6px;padding:4px 6px 4px 12px;background:#fff;border:1px solid #868e96;border-radius:16px;font:600 12px/16px Inter,system-ui,sans-serif;color:#212529;box-shadow:0 2px 8px rgba(0,0,0,.12)}" +
    ".vsw select{font:inherit;color:inherit;background:transparent;border:0;border-radius:8px;padding:2px 2px;cursor:pointer}.vsw select:focus-visible{outline:2px solid #1971c2;outline-offset:1px}";
  document.head.appendChild(css);
  var wrap = document.createElement("div"); wrap.className = "vsw";
  var lab = document.createElement("label"); lab.htmlFor = "vsw-sel"; lab.textContent = "Versions";
  var sel = document.createElement("select"); sel.id = "vsw-sel";
  [["New", base], ["Previous", base + "prev/"]].forEach(function (o, i) {
    var op = document.createElement("option"); op.textContent = o[0]; op.value = o[1]; op.selected = (i === 1) === inPrev; sel.appendChild(op);
  });
  sel.addEventListener("change", function () { location.href = sel.value + location.hash; });
  wrap.appendChild(lab); wrap.appendChild(sel); document.body.appendChild(wrap);
})();
