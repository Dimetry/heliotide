// Google Analytics (Google tag GTM-PWKVB8QM) with Consent Mode v2 (Dima, 11-30).
// EEA, UK and Switzerland: nothing is stored until the visitor taps Accept (a small banner asks once).
// Everywhere else: analytics on by default. Ads storage is never used.
(function () {
  var ID = "GTM-PWKVB8QM", KEY = "heliotide-consent";
  var EU = ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"];
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  var off = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
  gtag("consent", "default", Object.assign({ analytics_storage: "granted" }, off));
  gtag("consent", "default", Object.assign({ analytics_storage: "denied", region: EU, wait_for_update: 500 }, off));
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) { gtag("consent", "update", { analytics_storage: saved }); }
  gtag("js", new Date());
  var s = document.createElement("script");
  s.async = true; s.src = "https://www.googletagmanager.com/gtm.js?id=" + ID;
  document.head.appendChild(s);

  // The banner: only where the law asks for it (a European time zone), only once.
  var tz = "";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
  var test = /[?&]consent\b/.test(location.search);   // `?consent` shows the banner anywhere (testing)
  if (!test && (saved || !/^(Europe|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe))/.test(tz) || /^Europe\/(Moscow|Minsk|Kirov|Volgograd|Saratov|Ulyanovsk|Astrakhan|Samara|Kaliningrad|Istanbul|Kyiv|Kiev|Chisinau|Simferopol)$/.test(tz))) { return; }
  function show() {
    var b = document.createElement("div");
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Cookies");
    b.innerHTML = '<p>We use Google Analytics to count visits. No ads, nothing sold. <a href="/privacy/#analytics">Privacy</a></p><div><button type="button" data-v="denied">Decline</button><button type="button" data-v="granted">Accept</button></div>';
    var dark = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
    b.style.cssText = "position:fixed;z-index:2147483000;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));margin:0 auto;max-width:440px;box-sizing:border-box;padding:14px 16px;border-radius:18px;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;justify-content:space-between;font:15px/1.3 -apple-system,BlinkMacSystemFont,system-ui,sans-serif;letter-spacing:-.01em;-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);box-shadow:0 8px 30px rgba(0,0,0,.18);" +
      (dark ? "background:rgba(40,40,42,.86);color:#f2f2f2;" : "background:rgba(255,255,255,.88);color:#111;");
    var p = b.querySelector("p"); p.style.cssText = "margin:0;flex:1 1 220px;";
    var a = b.querySelector("a"); a.style.color = "inherit";
    var row = b.querySelector("div"); row.style.cssText = "display:flex;gap:8px;";
    [].forEach.call(b.querySelectorAll("button"), function (x, i) {
      x.style.cssText = "font:inherit;font-weight:600;border:0;border-radius:999px;padding:8px 16px;cursor:pointer;" +
        (i ? (dark ? "background:#fff;color:#000;" : "background:#000;color:#fff;") : (dark ? "background:rgba(255,255,255,.14);color:inherit;" : "background:rgba(0,0,0,.07);color:inherit;"));
      x.addEventListener("click", function () {
        var v = x.getAttribute("data-v");
        try { localStorage.setItem(KEY, v); } catch (e) {}
        gtag("consent", "update", { analytics_storage: v });
        b.remove();
      });
    });
    document.body.appendChild(b);
  }
  if (document.body) { show(); } else { document.addEventListener("DOMContentLoaded", show); }
})();
