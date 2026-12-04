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
    ".credit{position:relative;display:block;width:100%;line-height:0;border-radius:18px;overflow:hidden;text-decoration:none;box-shadow:0 10px 32px rgba(35,67,115,.10);transition:transform .2s ease,box-shadow .2s ease}",
    ".credit:hover{transform:translateY(-2px);box-shadow:0 15px 38px rgba(35,67,115,.16)}",
    ".credit:focus-visible{outline:3px solid #315fe8;outline-offset:4px}",
    ".artwork{display:block;width:100%;height:auto;aspect-ratio:10/3;object-fit:cover}",
    ".brand-mark{position:absolute;left:6.67%;top:16.1%;width:17.67%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:13%;}",
    "@media(max-width:600px){.credit{border-radius:12px}.brand-mark{border-radius:10%}}",
    "@media(prefers-reduced-motion:reduce){.credit{transition:none}.credit:hover{transform:none}}"
  ].join("");

  var link = document.createElement("a");
  link.className = "credit";
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Diese Website wurde entwickelt von DEVUnion. DEVUnion auf GitHub öffnen.");

  var artwork = document.createElement("img");
  artwork.className = "artwork";
  artwork.src = "https://raw.githubusercontent.com/DEVUnion-by-Adam/devunion-banner/main/assets/devunion-banner.svg";
  artwork.alt = "";
  artwork.width = 1200;
  artwork.height = 360;
  artwork.loading = "lazy";
  artwork.decoding = "async";

  var logo = document.createElement("img");
  logo.className = "brand-mark";
  logo.src = "https://avatars.githubusercontent.com/u/363984081?v=4";
  logo.alt = "Offizielles DEVUnion-Logo";
  logo.width = 212;
  logo.height = 212;
  logo.loading = "lazy";
  logo.decoding = "async";

  link.append(artwork, logo);
  shadow.append(style, link);

  var mount = null;
  if (script.dataset.placement === "inline" && script.dataset.container) {
    try { mount = document.querySelector(script.dataset.container); } catch (_) {}
  }
  if (mount) mount.appendChild(host);
  else (document.body || document.documentElement).appendChild(host);
})();