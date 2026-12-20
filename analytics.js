/* Google Analytics with a cookie-consent notice (EN / ES / DE).
   To turn it on, put your measurement ID between the quotes, e.g. "G-ABC123XYZ".
   While it is empty, nothing is loaded and no notice is shown. */
var GA_MEASUREMENT_ID = "";

(function () {
  if (!GA_MEASUREMENT_ID) return;
  var KEY = "puschendorf-analytics-consent";
  var TEXT = {
    en: { msg: "This site uses Google Analytics cookies to count visitors. Is that OK?", yes: "Accept", no: "Decline" },
    es: { msg: "Este sitio usa cookies de Google Analytics para contar las visitas. ¿Está de acuerdo?", yes: "Aceptar", no: "Rechazar" },
    de: { msg: "Diese Seite verwendet Cookies von Google Analytics, um Besuche zu zählen. Einverstanden?", yes: "Akzeptieren", no: "Ablehnen" }
  };
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var t = TEXT[lang] || TEXT.en;

  function loadGA() {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID, { anonymize_ip: true });
  }

  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (choice === "yes") { loadGA(); return; }
  if (choice === "no") return;

  var bar = document.createElement("div");
  bar.className = "consent";
  bar.setAttribute("role", "dialog");
  bar.setAttribute("aria-label", "Cookies");
  bar.innerHTML = '<p></p><div><button type="button" class="yes"></button><button type="button" class="no"></button></div>';
  bar.querySelector("p").textContent = t.msg;
  bar.querySelector(".yes").textContent = t.yes;
  bar.querySelector(".no").textContent = t.no;
  function decide(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    bar.remove();
    if (v === "yes") loadGA();
  }
  bar.querySelector(".yes").addEventListener("click", function () { decide("yes"); });
  bar.querySelector(".no").addEventListener("click", function () { decide("no"); });
  document.body.appendChild(bar);
})();
