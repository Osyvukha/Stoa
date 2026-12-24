// DEMO ONLY: Versions and Country switchers (same pills as the earlier versions). Not part of the design.
(function () {
  if (/[?&]embed\b/.test(location.search) || window.top !== window) return;
  var st = document.createElement("style"); st.textContent = `.sw-group { position: fixed; left: 12px; bottom: 12px; z-index: 45; display: flex; flex-direction: column; align-items: stretch; gap: 8px; width: 216px; max-width: calc(100vw - 24px); }
.sw-pill { display: flex; align-items: center; gap: 6px; padding: 4px 6px 4px 12px; background: #fff; border: 1px solid #868e96; border-radius: 16px; font: 600 12px/16px Inter, system-ui, sans-serif; color: #212529; box-shadow: 0 2px 8px rgba(0,0,0,.12); }
.sw-pill.vsw { order: 1; }
.sw-pill.cc { order: 2; }
.sw-pill select { flex: 1; min-width: 0; font: inherit; color: inherit; background: transparent; border: 0; border-radius: 8px; padding: 2px 2px; cursor: pointer; }
.sw-pill select:focus-visible { outline: 2px solid #1971c2; outline-offset: 1px; }

@media print { .sw-group { display: none; } }
@media (max-width: 900px) { .sw-group { bottom: 8px; } }`; document.head.appendChild(st);
  var D = window.DATA, C = D && D.countries; if (!C) return;
  function mount() {
    var box = document.createElement("div"); box.className = "sw-pill cc";
    box.innerHTML = '<label for="cc-sel">Country</label><select id="cc-sel">' + Object.keys(C).map(function (k) { return '<option value="' + k + '"' + (k === D.country ? " selected" : "") + ">" + C[k].label + "</option>"; }).join("") + "</select>";
    box.querySelector("select").addEventListener("change", function (ev) {
      var c = ev.target.value; if (c === D.country) return;
      try { localStorage.setItem("stoa.country", c); } catch (e) {}
      var u = new URL(location.href); u.searchParams.set("c", c); location.href = u.toString(); location.reload();
    });
    var g = document.getElementById("sw-group"); if (!g) { g = document.createElement("div"); g.id = "sw-group"; g.className = "sw-group"; document.body.appendChild(g); }
    g.appendChild(box);
  }
  mount();
})();
