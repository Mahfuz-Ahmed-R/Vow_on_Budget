export const LEGACY_HASH_BOOTSTRAP_SCRIPT = `(function(){
  try {
    var p = window.location.pathname;
    if (p && p !== "/") return;
    var h = (window.location.hash || "").replace(/^#/, "").trim();
    if (!h) return;
    var t = null;
    if (h === "about" || h === "contact" || h === "terms" || h === "privacy-policy") {
      t = "/" + h;
    } else if (h.indexOf("post-") === 0) {
      var s = h.slice(5).replace(/\/+$/, "");
      if (s && !/[\/?#]/.test(s)) t = "/blog/" + s;
    } else if (!/[\/?#]/.test(h)) {
      t = "/blog/" + h;
    }
    if (!t) return;
    var qs = new URLSearchParams(window.location.search || "").toString();
    document.documentElement.style.visibility = "hidden";
    window.location.replace(qs ? t + "?" + qs : t);
  } catch (e) {}
})();`;
