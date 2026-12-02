(function () {
  "use strict";

  const script = document.currentScript;
  if (!script || document.querySelector("[data-devunion-banner-root]")) return;

  const config = {
    label: script.dataset.label || "Built with DEVUnion",
    href: script.dataset.href || "https://github.com/DEVUnion-by-Adam",
    position: script.dataset.position || "bottom-right",
    theme: script.dataset.theme || "light",
    siteId: script.dataset.siteId || "",
    api: script.dataset.api || "",
    key: script.dataset.key || ""
  };

  const allowedPositions = ["bottom-right", "bottom-left"];
  if (!allowedPositions.includes(config.position)) config.position = "bottom-right";
  if (!/^https:\/\//i.test(config.href)) config.href = "https://github.com/DEVUnion-by-Adam";

  const host = document.createElement("div");
  host.dataset.devunionBannerRoot = "true";
  host.setAttribute("aria-label", "DEVUnion attribution");
  const shadow = host.attachShadow({ mode: "closed" });

  const style = document.createElement("style");
  style.textContent = `
    :host { all: initial; }
    .wrap {
      position: fixed;
      z-index: 2147483000;
      ${config.position === "bottom-left" ? "left: 16px;" : "right: 16px;"}
      bottom: 16px;
      font: 500 12px/1.2 Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: #172033;
      color-scheme: light;
    }
    a {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      padding: 8px 11px 8px 9px;
      border: 1px solid #dfe5ee;
      border-radius: 999px;
      background: rgba(255,255,255,.97);
      color: inherit;
      text-decoration: none;
      box-shadow: 0 3px 14px rgba(20,35,60,.10);
      transition: border-color .16s ease, box-shadow .16s ease, transform .16s ease;
      -webkit-tap-highlight-color: transparent;
      backdrop-filter: blur(12px);
    }
    a:hover { border-color: #9eb8ef; box-shadow: 0 5px 18px rgba(20,35,60,.14); transform: translateY(-1px); }
    a:focus-visible { outline: 3px solid #83a9f7; outline-offset: 3px; }
    .mark {
      display: grid; place-items: center; width: 23px; height: 23px;
      border-radius: 7px; background: #edf3ff; color: #315eb7;
      font-size: 10px; font-weight: 800; letter-spacing: -.5px;
    }
    .label { white-space: nowrap; letter-spacing: -.1px; }
    .label strong { font-weight: 750; }
    .dark a { background: rgba(20,28,43,.96); border-color: #344158; color: #f1f5fb; }
    .dark .mark { background: #263b63; color: #c9dcff; }
    @media (prefers-reduced-motion: reduce) { a { transition: none; } a:hover { transform: none; } }
    @media (max-width: 420px) { .wrap { bottom: 10px; ${config.position === "bottom-left" ? "left: 10px;" : "right: 10px;"} } }
  `;

  const wrap = document.createElement("div");
  wrap.className = "wrap" + (config.theme === "dark" ? " dark" : "");
  const link = document.createElement("a");
  link.href = config.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", config.label + " (opens in a new tab)");

  const mark = document.createElement("span");
  mark.className = "mark";
  mark.setAttribute("aria-hidden", "true");
  mark.textContent = "DU";

  const label = document.createElement("span");
  label.className = "label";
  label.textContent = config.label;

  link.append(mark, label);
  wrap.append(link);
  shadow.append(style, wrap);
  (document.body || document.documentElement).appendChild(host);

  if (config.siteId && config.api && config.key && /^https:\/\//i.test(config.api)) {
    const endpoint = config.api.replace(/\/$/, "") + "/functions/v1/banner-event";
    fetch(endpoint, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      headers: {
        "Content-Type": "application/json",
        "apikey": config.key
      },
      body: JSON.stringify({ site_id: config.siteId, event: "impression" }),
      keepalive: true
    }).catch(function () {});
  }
})();