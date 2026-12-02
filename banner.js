(function () {
  "use strict";

  /*
   * DEVUnion attribution notice:
   * The visible image attribution is required for deployments licensed under
   * the DEVUnion Attribution License. Do not remove, hide, obscure, or alter
   * this notice without written permission from DEVUnion.
   */

  var script = document.currentScript;
  if (!script || document.querySelector("[data-devunion-banner-root]")) return;

  var defaultHref = "https://github.com/DEVUnion-by-Adam";
  var label = (script.dataset.label || "Built with DEVUnion").trim().slice(0, 80);

  function safeHttpsUrl(value, fallback) {
    try {
      var parsed = new URL(value);
      if (parsed.protocol === "https:") return parsed.href;
    } catch (_) {}
    return fallback;
  }

  var config = {
    image: "https://raw.githubusercontent.com/DEVUnion-by-Adam/DEVUnion-by-Adam/main/assets/devunion-hero.svg",
    href: safeHttpsUrl(script.dataset.href || defaultHref, defaultHref),
    label: label || "Built with DEVUnion",
    placement: script.dataset.placement === "inline" ? "inline" : "floating",
    position: script.dataset.position === "bottom-left" ? "bottom-left" : "bottom-right",
    container: script.dataset.container || "",
    siteId: script.dataset.siteId || "",
    api: script.dataset.api || "",
    key: script.dataset.key || ""
  };

  var host = document.createElement("div");
  host.dataset.devunionBannerRoot = "true";
  var shadow = host.attachShadow({ mode: "closed" });
  var style = document.createElement("style");
  style.textContent = [
    ":host{all:initial;display:block}",
    ".wrap{display:flex;justify-content:center;align-items:center;width:100%;margin:22px 0 30px}",
    ".wrap.floating{position:fixed;z-index:2147483000;bottom:18px;width:min(420px,calc(100vw - 36px));margin:0}",
    ".wrap.floating.bottom-right{right:18px}",
    ".wrap.floating.bottom-left{left:18px}",
    "a{display:block;width:100%;overflow:hidden;border:1px solid #dce4f1;border-radius:13px;background:#fff;box-shadow:0 10px 32px rgba(20,35,60,.13);transition:transform .18s ease,box-shadow .18s ease}",
    "a:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(20,35,60,.18)}",
    "a:focus-visible{outline:3px solid #789cf0;outline-offset:3px}",
    "img{display:block;width:100%;height:auto;aspect-ratio:1200/420;object-fit:cover}",
    "@media(max-width:600px){.wrap{margin:18px 0 24px}.wrap.floating{bottom:10px;width:min(340px,calc(100vw - 20px))}.wrap.floating.bottom-right{right:10px}.wrap.floating.bottom-left{left:10px}}",
    "@media(prefers-reduced-motion:reduce){a{transition:none}a:hover{transform:none}}"
  ].join("");

  var wrap = document.createElement("div");
  wrap.className = "wrap" + (config.placement === "floating" ? " floating " + config.position : "");
  var link = document.createElement("a");
  link.href = config.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", config.label + " — DEVUnion auf GitHub öffnen");
  link.title = config.label;

  var img = document.createElement("img");
  img.src = config.image;
  img.alt = config.label;
  img.width = 1200;
  img.height = 420;
  img.loading = "lazy";
  img.decoding = "async";
  link.appendChild(img);
  wrap.appendChild(link);
  shadow.append(style, wrap);

  var mount = null;
  if (config.placement === "inline" && config.container) {
    try { mount = document.querySelector(config.container); } catch (_) { mount = null; }
  }
  if (mount) mount.appendChild(host);
  else (document.body || document.documentElement).appendChild(host);

  function recordImpression() {
    var uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!config.siteId || !uuid.test(config.siteId) || !config.api || !config.key || typeof fetch !== "function") return;

    var endpoint;
    try {
      endpoint = new URL(config.api);
      if (endpoint.protocol !== "https:") return;
      var path = endpoint.pathname.replace(/\/+$/, "");
      if (!path.endsWith("/functions/v1/banner-event")) path += "/functions/v1/banner-event";
      endpoint.pathname = path;
      endpoint.search = "";
      endpoint.hash = "";
    } catch (_) { return; }

    try {
      fetch(endpoint.href, {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        keepalive: true,
        headers: {
          apikey: config.key,
          Authorization: "Bearer " + config.key,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ site_id: config.siteId, event: "impression" })
      }).catch(function () {});
    } catch (_) {}
  }

  recordImpression();
})();