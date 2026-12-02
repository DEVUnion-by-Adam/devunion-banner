(function () {
  "use strict";

  /*
   * DEVUnion attribution notice:
   * The visible attribution is a required part of deployments licensed under
   * the DEVUnion Attribution License. Do not remove, hide, obscure, or alter
   * this notice without written permission from DEVUnion.
   *
   * Removing the attribution may breach the applicable license or customer
   * agreement. See LICENSE in this repository.
   */

  var script = document.currentScript;
  if (!script || document.querySelector("[data-devunion-banner-root]")) return;

  var config = {
    label: script.dataset.label || "Built with DEVUnion",
    href: script.dataset.href || "https://github.com/DEVUnion-by-Adam",
    position: script.dataset.position || "bottom-right",
    placement: script.dataset.placement || "floating",
    theme: script.dataset.theme || "light",
    siteId: script.dataset.siteId || "",
    api: script.dataset.api || "",
    key: script.dataset.key || ""
  };

  if (["bottom-right", "bottom-left"].indexOf(config.position) === -1) config.position = "bottom-right";
  if (["floating", "inline"].indexOf(config.placement) === -1) config.placement = "floating";

  try {
    var target = new URL(config.href);
    if (target.protocol !== "https:") throw new Error("HTTPS required");
  } catch (_) {
    config.href = "https://github.com/DEVUnion-by-Adam";
  }

  var host = document.createElement("div");
  host.dataset.devunionBannerRoot = "true";
  var shadow = host.attachShadow({ mode: "closed" });
  var style = document.createElement("style");

  style.textContent = `
    :host { all: initial; display:block; }
    .wrap {
      ${config.placement === "inline"
        ? "position:relative;display:flex;justify-content:flex-start;margin:22px 0 28px;"
        : "position:fixed;z-index:2147483000;" + (config.position === "bottom-left" ? "left:16px;" : "right:16px;") + "bottom:16px;"}
      color:#172b4d;color-scheme:light;
      font:500 12px/1.2 Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
    }
    a {
      display:inline-flex;align-items:center;gap:9px;padding:8px 12px 8px 9px;
      border:1px solid #dce3ed;border-radius:999px;background:rgba(255,255,255,.97);
      color:inherit;text-decoration:none;box-shadow:0 3px 14px rgba(20,35,60,.10);
      transition:border-color .16s ease,box-shadow .16s ease,transform .16s ease;
      -webkit-tap-highlight-color:transparent;backdrop-filter:blur(12px);
    }
    a:hover { border-color:#9eb8ef;box-shadow:0 5px 18px rgba(20,35,60,.14);transform:translateY(-1px); }
    a:focus-visible { outline:3px solid #83a9f7;outline-offset:3px; }
    .mark { display:grid;place-items:center;width:23px;height:23px;border-radius:7px;background:#172b4d;color:#fff;font-size:9px;font-weight:800;letter-spacing:-.4px; }
    .label { white-space:nowrap;letter-spacing:-.1px; }
    .dark a { background:rgba(20,28,43,.97);border-color:#344158;color:#f1f5fb; }
    .dark .mark { background:#e9effb;color:#172b4d; }
    @media(prefers-reduced-motion:reduce) { a { transition:none; }a:hover { transform:none; } }
    @media(max-width:420px) {
      ${config.placement === "floating" ? ".wrap { bottom:10px;" + (config.position === "bottom-left" ? "left:10px;" : "right:10px;") + " }" : ""}
    }
  `;

  var wrap = document.createElement("div");
  wrap.className = "wrap" + (config.theme === "dark" ? " dark" : "");
  var link = document.createElement("a");
  link.href = config.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", config.label + " (opens in a new tab)");

  var mark = document.createElement("span");
  mark.className = "mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = "DU";

  var label = document.createElement("span");
  label.className = "label";
  label.textContent = config.label;

  link.append(mark, label);
  wrap.append(link);
  shadow.append(style, wrap);

  var mount = null;
  if (config.placement === "inline" && script.dataset.container) {
    try { mount = document.querySelector(script.dataset.container); } catch (_) { mount = null; }
  }
  if (mount) {
    mount.appendChild(host);
  } else {
    (document.body || document.documentElement).appendChild(host);
  }

  if (config.siteId && config.api && config.key && /^https:\/\//i.test(config.api)) {
    fetch(config.api.replace(/\/$/, "") + "/functions/v1/banner-event", {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      headers: { "Content-Type": "application/json", "apikey": config.key },
      body: JSON.stringify({ site_id: config.siteId, event: "impression" }),
      keepalive: true
    }).catch(function () {});
  }
})();