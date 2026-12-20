/* Google Tag Manager with a cookie-consent notice (EN / ES / DE).
   GTM_CONTAINER_ID is the "GTM-..." container ID. Google Analytics itself is set up
   as a GA4 tag inside that container at tagmanager.google.com.
   While the ID is empty, nothing is loaded and no notice is shown. */
var GTM_CONTAINER_ID = "GTM-PB6XLHJN";

(function () {
  if (!GTM_CONTAINER_ID) return;
  var KEY = "puschendorf-analytics-consent";
  var TEXT = {
    en: { msg: "This site uses Google Analytics cookies to count visitors. Is that OK?", yes: "Accept", no: "Decline" },
    es: { msg: "Este sitio usa cookies de Google Analytics para contar las visitas. ¿Está de acuerdo?", yes: "Aceptar", no: "Rechazar" },
    de: { msg: "Diese Seite verwendet Cookies von Google Analytics, um Besuche zu zählen. Einverstanden?", yes: "Akzeptieren", no: "Ablehnen" }
  };
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var t = TEXT[lang] || TEXT.en;

  function loadGA() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_CONTAINER_ID;
    document.head.appendChild(s);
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
