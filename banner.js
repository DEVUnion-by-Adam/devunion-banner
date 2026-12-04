(function () {
  "use strict";
  /* Visible DEVUnion attribution for licensed deployments. */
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
    ".credit{position:relative;isolation:isolate;display:block;width:100%;line-height:0;border-radius:18px;overflow:hidden;text-decoration:none;box-shadow:0 10px 32px rgba(35,67,115,.10);opacity:0;transform:translateY(14px) scale(.985);animation:du-enter .75s cubic-bezier(.2,.75,.25,1) .08s forwards;transition:transform .28s ease,box-shadow .28s ease}",
    ".credit:before{content:'';position:absolute;z-index:2;inset:-40% auto -40% -45%;width:30%;transform:skewX(-22deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);pointer-events:none;animation:du-shine 6s ease-in-out 1.1s infinite}",
    ".credit:hover{transform:translateY(-4px) scale(1.006);box-shadow:0 20px 46px rgba(35,67,115,.19)}",
    ".credit:focus-visible{outline:3px solid #315fe8;outline-offset:4px}",
    "img{display:block;width:100%;height:auto;aspect-ratio:10/3;object-fit:contain}",
    "@keyframes du-enter{to{opacity:1;transform:translateY(0) scale(1)}}",
    "@keyframes du-shine{0%,55%{left:-45%}85%,100%{left:130%}}",
    "@media(max-width:600px){.credit{border-radius:12px}}",
    "@media(prefers-reduced-motion:reduce){.credit{opacity:1;transform:none;animation:none;transition:none}.credit:before{display:none}.credit:hover{transform:none}}"
  ].join("");

  var link = document.createElement("a");
  link.className = "credit";
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Diese Website wurde entwickelt von DEVUnion. DEVUnion auf GitHub öffnen.");

  var artwork = document.createElement("img");
  artwork.src = "https://raw.githubusercontent.com/DEVUnion-by-Adam/devunion-banner/main/assets/devunion-banner.svg?v=" + Date.now();
  artwork.alt = "DEVUnion-Logo und der Hinweis: Diese Website wurde entwickelt von DEVUnion.";
  artwork.width = 1200;
  artwork.height = 360;
  artwork.loading = "eager";
  artwork.decoding = "async";

  link.appendChild(artwork);
  shadow.append(style, link);

  var mount = null;
  if (script.dataset.placement === "inline" && script.dataset.container) {
    try { mount = document.querySelector(script.dataset.container); } catch (_) {}
  }
  if (mount) mount.appendChild(host);
  else (document.body || document.documentElement).appendChild(host);
})();