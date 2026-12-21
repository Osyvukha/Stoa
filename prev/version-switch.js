// Version switcher: "Previous" (/prev/) and "New" (root). Keeps the current route (#hash) when switching.
(function () {
  if (/[?&]embed\b/.test(location.search) || window.top !== window) return;
  var inPrev = /\/prev(\/|$)/.test(location.pathname);
  var base = location.pathname.replace(/\/prev(\/[^/]*)?$/, "/").replace(/\/[^/]*\.html$/, "/");
  var css = document.createElement("style");
  css.textContent = ".vsw{position:fixed;top:8px;right:8px;z-index:2147483000;display:flex;gap:2px;padding:2px;background:#fff;border:1px solid #868e96;border-radius:8px;font:600 12px/16px Inter,system-ui,sans-serif;box-shadow:0 1px 3px rgba(0,0,0,.15)}" +
    ".vsw a{display:block;padding:4px 10px;border-radius:6px;color:#212529;text-decoration:none}.vsw a:hover{background:#e9ecef}" +
    ".vsw a[aria-current=true]{background:#005555;color:#fff}.vsw a:focus-visible{outline:2px solid #1971c2;outline-offset:1px}" +
    "@media(max-width:900px){.vsw{top:auto;bottom:8px;right:8px}}";
  document.head.appendChild(css);
  var nav = document.createElement("nav"); nav.className = "vsw"; nav.setAttribute("aria-label", "Prototype version");
  function link(label, href, current) {
    var a = document.createElement("a"); a.textContent = label; a.href = href;
    if (current) a.setAttribute("aria-current", "true");
    return a;
  }
  var prev = link("Previous", base + "prev/", inPrev), cur = link("New", base, !inPrev);
  nav.appendChild(prev); nav.appendChild(cur);
  function sync() { prev.hash = cur.hash = location.hash; }
  window.addEventListener("hashchange", sync); sync();
  document.body.appendChild(nav);
})();
