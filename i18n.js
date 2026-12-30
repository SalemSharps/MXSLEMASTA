/* Language runtime. The page head (see the snippet in each HTML file) sets
   window.SA_LANG and, for zh / th, loads i18n/<lang>.js which defines:
     SA_DICT  key -> translated HTML, for every element carrying data-i18n
     SA_JS    English string -> translation, for text that app.js writes at run time
   English is the source text in the HTML, so English needs no data file. */
(function () {
  var L = window.SA_LANG || "en";
  var D = window.SA_DICT || {};
  var J = window.SA_JS || {};
  window.SA_T = function (s) { return (L !== "en" && J[s] != null) ? J[s] : s; };
  try {
    if (L !== "en") {
      var all = document.querySelectorAll("[data-i18n]");
      for (var i = 0; i < all.length; i++) {
        var v = D[all[i].getAttribute("data-i18n")];
        if (v != null) all[i].innerHTML = v;
      }
      ["placeholder", "alt", "aria-label", "title"].forEach(function (a) {
        var els = document.querySelectorAll("[data-i18n-" + a + "]");
        for (var j = 0; j < els.length; j++) {
          var t = D[els[j].getAttribute("data-i18n-" + a)];
          if (t != null) els[j].setAttribute(a, t);
        }
      });
    }
  } finally {
    document.documentElement.classList.remove("i18n-pending");
  }
})();

/* Language switcher (links with data-setlang): remember the choice and reload this page in that language */
(function () {
  var L = window.SA_LANG || "en";
  var all = document.querySelectorAll("[data-setlang]");
  for (var i = 0; i < all.length; i++) {
    if (all[i].getAttribute("data-setlang") === L) { all[i].classList.add("on"); all[i].setAttribute("aria-current", "true"); }
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("[data-setlang]") : null;
    if (!a) return;
    e.preventDefault();
    var l = a.getAttribute("data-setlang");
    try { localStorage.setItem("sa_lang", l); } catch (x) {}
    location.href = location.pathname + "?lang=" + l + location.hash;
  });
})();
