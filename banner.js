(function () {
  "use strict";

  /*
   * DEVUnion attribution notice:
   * Keep this visible developer credit intact on licensed public deployments.
   * Do not remove, hide, obscure, or alter it without written permission.
   */

  var script = document.currentScript;
  if (!script || document.querySelector("[data-devunion-banner-root]")) return;

  var href = "https://github.com/DEVUnion-by-Adam";
  try {
    var requestedHref = new URL(script.dataset.href || href);
    if (requestedHref.protocol === "https:") href = requestedHref.href;
  } catch (_) {}

  var host = document.createElement("div");
  host.dataset.devunionBannerRoot = "true";
  var shadow = host.attachShadow({ mode: "closed" });

  var style = document.createElement("style");
  style.textContent = [
    ":host{all:initial;display:block;width:100%;font-family:Inter,Arial,sans-serif}",
    ".credit{display:block;width:100%;line-height:0;border-radius:18px;overflow:hidden;text-decoration:none;box-shadow:0 10px 32px rgba(35,67,115,.10);transition:transform .2s ease,box-shadow .2s ease}",
    ".credit:hover{transform:translateY(-2px);box-shadow:0 15px 38px rgba(35,67,115,.16)}",
    ".credit:focus-visible{outline:3px solid #315fe8;outline-offset:4px}",
    "img{display:block;width:100%;height:auto;aspect-ratio:10/3;object-fit:cover}",
    "@media(max-width:600px){.credit{border-radius:12px}img{aspect-ratio:3/1}}",
    "@media(prefers-reduced-motion:reduce){.credit{transition:none}.credit:hover{transform:none}}"
  ].join("");

  var link = document.createElement("a");
  link.className = "credit";
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Diese Website wurde entwickelt von DEVUnion. DEVUnion auf GitHub öffnen.");

  var banner = document.createElement("img");
  banner.src = "https://raw.githubusercontent.com/DEVUnion-by-Adam/devunion-banner/main/assets/devunion-banner.svg";
  banner.alt = "Diese Website wurde entwickelt von DEVUnion. Offizielles DEVUnion-Logo.";
  banner.width = 1200;
  banner.height = 360;
  banner.loading = "lazy";
  banner.decoding = "async";

  link.appendChild(banner);
  shadow.append(style, link);

  var mount = null;
  if (script.dataset.placement === "inline" && script.dataset.container) {
    try { mount = document.querySelector(script.dataset.container); } catch (_) {}
  }
  if (mount) mount.appendChild(host);
  else (document.body || document.documentElement).appendChild(host);
})();