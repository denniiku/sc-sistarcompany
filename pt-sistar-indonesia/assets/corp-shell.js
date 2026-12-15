
(function() {
  function norm(str) {
    if (!str) return "";
    return str.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
  }
  function canon(str) {
    if (!str) return "";
    return str.toLowerCase().replace(/[^a-z0-9]+/g, "");
  }

  var exactMap = null;
  var canonMap = null;

  function buildMaps() {
    if (exactMap && canonMap) return;
    exactMap = {};
    canonMap = {};
    var dict = window.SC_CORP_KR_DICT || {};
    var keys = Object.keys(dict);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var val = dict[k];
      if (!val) continue;
      exactMap[norm(k)] = val;
      var ck = canon(k);
      if (ck.length >= 3) canonMap[ck] = val;
    }
  }

  function applyLang(lang) {
    buildMaps();
    var btns = document.querySelectorAll(".sc-lang-btn-item[data-sc-corp-lang]");
    for (var b = 0; b < btns.length; b++) {
      var code = btns[b].getAttribute("data-sc-corp-lang");
      if (code === lang) btns[b].classList.add("is-active");
      else btns[b].classList.remove("is-active");
    }

    var targets = document.querySelectorAll("header .sc-corp-nav a, main h1, main h2, main h3, main h4, main p, main li, main th, main td, main a, main span, main div, main strong");
    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      if (el.closest(".notranslate") || el.classList.contains("notranslate")) continue;
      if (el.closest("svg") || el.closest("footer")) continue;
      if (el.querySelector("article, section, div, table, ul, ol, p, h1, h2, h3, h4, svg, img")) continue;

      // Skip elements that wrap child elements with mixed notranslate spans unless leaf or simple inline formatting
      if (el.children.length > 0 && el.tagName === "DIV") continue;

      if (!el.hasAttribute("data-orig-en-html")) {
        var txt = norm(el.textContent || "");
        if (!txt || txt.length < 2) continue;
        el.setAttribute("data-orig-en-html", el.innerHTML);
        el.setAttribute("data-norm-en", txt);
        el.setAttribute("data-canon-en", canon(txt));
      }

      if (lang === "en") {
        var orig = el.getAttribute("data-orig-en-html");
        if (orig !== null && el.innerHTML !== orig) el.innerHTML = orig;
      } else if (lang === "kr") {
        var nk = el.getAttribute("data-norm-en");
        var ck = el.getAttribute("data-canon-en");
        var krText = exactMap[nk] || (ck ? canonMap[ck] : null);
        if (krText) el.textContent = krText;
      }
    }
    document.documentElement.setAttribute("lang", lang === "kr" ? "ko" : "en");
  }

  window.setScCorpLang = function(lang) {
    var target = lang === "kr" ? "kr" : "en";
    try { sessionStorage.setItem("sc_corp_lang_" + location.pathname, target); } catch (e) {}
    applyLang(target);
  };

  function init() {
    document.addEventListener("click", function(e) {
      var btn = e.target.closest && e.target.closest(".sc-lang-btn-item[data-sc-corp-lang]");
      if (btn) {
        e.preventDefault();
        window.setScCorpLang(btn.getAttribute("data-sc-corp-lang"));
      }
    });
    var saved = "en";
    try { saved = sessionStorage.getItem("sc_corp_lang_" + location.pathname) || "en"; } catch (e) {}
    applyLang(saved === "kr" ? "kr" : "en");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
