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
    ".credit{display:flex;align-items:center;justify-content:space-between;gap:22px;width:100%;min-height:104px;padding:12px 18px;box-sizing:border-box;background:#fff;border:1px solid #e4e3dc;border-radius:4px;color:#28362e;text-decoration:none;transition:border-color .18s ease,transform .18s ease}",
    ".credit:hover{border-color:#b9c3b4;transform:translateY(-1px)}",
    ".credit:focus-visible{outline:3px solid #8a9b83;outline-offset:3px}",
    ".identity{display:flex;align-items:center;gap:16px;min-width:0}",
    "img{display:block;width:230px;height:80px;object-fit:contain;object-position:left center;flex:0 0 auto}",
    ".copy{display:flex;flex-direction:column;gap:4px;min-width:0}",
    ".eyebrow{font-size:8px;line-height:1.2;font-weight:700;letter-spacing:.16em;color:#8a8b7d}",
    ".statement{font-size:13px;line-height:1.4;font-weight:600;color:#34443a}",
    ".statement strong{font-weight:750;color:#315fe8}",
    ".arrow{font-size:18px;color:#a7654e;flex:0 0 auto}",
    "@media(max-width:520px){.credit{padding:10px 12px;gap:10px}.identity{gap:9px}img{width:142px;height:50px}.eyebrow{font-size:7px}.statement{font-size:11px}.arrow{font-size:15px}}",
    "@media(prefers-reduced-motion:reduce){.credit{transition:none}.credit:hover{transform:none}}"
  ].join("");

  var link = document.createElement("a");
  link.className = "credit";
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Diese Website wurde entwickelt von DEVUnion. DEVUnion auf GitHub öffnen.");

  var identity = document.createElement("span");
  identity.className = "identity";

  var logo = document.createElement("img");
  logo.src = "https://raw.githubusercontent.com/DEVUnion-by-Adam/DEVUnion-by-Adam/main/assets/devunion-hero.svg";
  logo.alt = "DEVUnion";
  logo.width = 1200;
  logo.height = 420;
  logo.loading = "lazy";
  logo.decoding = "async";

  var copy = document.createElement("span");
  copy.className = "copy";

  var eyebrow = document.createElement("span");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = "ENTWICKELT VON DEVUNION";

  var statement = document.createElement("span");
  statement.className = "statement";
  statement.append("Diese Website wurde entwickelt von ");
  var brand = document.createElement("strong");
  brand.textContent = "DEVUnion.";
  statement.appendChild(brand);

  var arrow = document.createElement("span");
  arrow.className = "arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";

  copy.append(eyebrow, statement);
  identity.append(logo, copy);
  link.append(identity, arrow);
  shadow.append(style, link);

  var mount = null;
  if (script.dataset.placement === "inline" && script.dataset.container) {
    try { mount = document.querySelector(script.dataset.container); } catch (_) {}
  }
  if (mount) mount.appendChild(host);
  else (document.body || document.documentElement).appendChild(host);
})();