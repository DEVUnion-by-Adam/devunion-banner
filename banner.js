(function () {
  "use strict";
  /* DEVUnion customer-site banner loader. */
  var script = document.currentScript;
  if (!script) {
    var scripts = document.getElementsByTagName("script");
    for (var i = scripts.length - 1; i >= 0; i--) {
      if ((scripts[i].src || "").indexOf("DEVUnion-by-Adam/devunion-banner") !== -1 && (scripts[i].src || "").indexOf("banner.js") !== -1) {
        script = scripts[i];
        break;
      }
    }
  }
  if (document.querySelector("[data-devunion-banner-root]")) return;

  var href = "https://github.com/DEVUnion-by-Adam";
  try {
    var requestedHref = new URL((script && script.dataset.href) || href);
    if (requestedHref.protocol === "https:") href = requestedHref.href;
  } catch (_) {}

  var host = document.createElement("div");
  host.setAttribute("data-devunion-banner-root", "true");
  host.style.cssText = "display:block;width:100%;margin:18px 0;";
  var shadow = host.attachShadow({ mode: "open" });

  var style = document.createElement("style");
  style.textContent = [
    ":host{all:initial;display:block;width:100%;font-family:Inter,Arial,sans-serif}",
    ".credit{position:relative;isolation:isolate;display:block;width:100%;line-height:0;border-radius:18px;overflow:hidden;text-decoration:none;box-shadow:0 10px 32px rgba(35,67,115,.10);opacity:0;transform:translateY(14px) scale(.985);animation:du-enter .75s cubic-bezier(.2,.75,.25,1) .08s forwards;transition:transform .28s ease,box-shadow .28s ease}",
    ".credit:before{content:'';position:absolute;z-index:2;inset:-40% auto -40% -45%;width:30%;transform:skewX(-22deg);background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);pointer-events:none;animation:du-shine 6s ease-in-out 1.1s infinite}",
    ".credit:hover{transform:translateY(-4px) scale(1.006);box-shadow:0 20px 46px rgba(35,67,115,.19)}",
    ".credit:focus-visible{outline:3px solid #315fe8;outline-offset:4px}",
    ".artwork-wrap{position:relative;display:block;width:100%;line-height:0}",
    ".artwork{display:block;width:100%;height:auto;aspect-ratio:10/3;object-fit:contain}",
    ".official-logo{position:absolute;z-index:5;isolation:isolate;left:5.333333%;top:16.111111%;width:20.333333%;height:67.777778%;object-fit:contain;display:block;border:0;border-radius:24px;background:#fff;overflow:hidden;clip-path:inset(0 round 24px);}",
    ".fallback{display:flex;align-items:center;gap:18px;min-height:112px;padding:22px 28px;box-sizing:border-box;background:linear-gradient(120deg,#f8fbff,#e8f0ff);color:#142b50;line-height:1.35}",
    ".fallback img{width:58px;height:58px;object-fit:contain;border-radius:12px;background:#fff}",
    ".fallback strong{display:block;font-size:clamp(17px,2.4vw,27px);font-weight:800;letter-spacing:-.04em}",
    ".fallback span{display:block;margin-top:5px;font-size:12px;color:#64748b}",
    "@keyframes du-enter{to{opacity:1;transform:translateY(0) scale(1)}}",
    "@keyframes du-shine{0%,55%{left:-45%}85%,100%{left:130%}}",
    "@media(max-width:600px){.credit{border-radius:12px}.official-logo{border-radius:16px;clip-path:inset(0 round 16px)}.fallback{padding:16px;gap:12px}.fallback img{width:46px;height:46px}}",
    "@media(prefers-reduced-motion:reduce){.credit{opacity:1;transform:none;animation:none;transition:none}.credit:before{display:none}.credit:hover{transform:none}}"
  ].join("");

  var link = document.createElement("a");
  link.className = "credit";
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Diese Website wurde entwickelt von DEVUnion. DEVUnion auf GitHub öffnen.");

  var artwork = document.createElement("img");
  artwork.className = "artwork";
  artwork.src = "https://cdn.jsdelivr.net/gh/DEVUnion-by-Adam/devunion-banner@main/assets/devunion-banner.svg?v=14";
  artwork.alt = "Diese Website wurde entwickelt von DEVUnion.";
  var artworkWrap = document.createElement("span");
  artworkWrap.className = "artwork-wrap";

  var officialLogoUrl = "https://avatars.githubusercontent.com/u/363984081?v=4";
  var logo = document.createElement("img");
  logo.className = "official-logo";
  logo.src = officialLogoUrl;
  logo.onerror = function () {
    if (this.dataset.fallbackTried) {
      this.style.display = "none";
      return;
    }
    this.dataset.fallbackTried = "true";
    this.src = "https://github.com/DEVUnion-by-Adam.png?size=400";
  };
  logo.alt = "Offizielles DEVUnion-Logo";
  logo.width = 244;
  logo.height = 244;
  logo.loading = "eager";
  logo.decoding = "async";
  artwork.width = 1200;
  artwork.height = 360;
  artwork.loading = "eager";
  artwork.decoding = "async";
  artwork.onerror = function () {
    var fallback = document.createElement("div");
    fallback.className = "fallback";
    fallback.innerHTML = '<img src="https://avatars.githubusercontent.com/u/363984081?v=4" alt="DEVUnion Logo"><div><strong>Diese Website wurde entwickelt von DEVUnion.</strong><span>United by code. Built together.</span></div>';
    link.replaceChildren(fallback);
  };

  artworkWrap.append(artwork, logo);
  link.appendChild(artworkWrap);
  shadow.append(style, link);

  function mountBanner() {
    if (document.querySelector("[data-devunion-banner-root]")) return;
    var mount = null;

    // Prefer an explicitly configured container.
    if (script && script.dataset.placement === "inline" && script.dataset.container) {
      try { mount = document.querySelector(script.dataset.container); } catch (_) {}
    }

    // The bakery demo keeps its banner directly below the hero ticker.
    if (!mount && script && script.dataset.siteId === "328c45f2-72cd-42bb-a6fb-f1f42175a0a6") {
      var ticker = document.querySelector(".ticker");
      if (ticker && ticker.parentNode) {
        ticker.insertAdjacentElement("afterend", host);
        return;
      }
    }

    if (mount) {
      mount.appendChild(host);
      return;
    }

    // Never append the banner after the page: keep it in the content, above the footer.
    var footer = document.querySelector("footer, [role='contentinfo']");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(host, footer);
      return;
    }
    var main = document.querySelector("main");
    if (main) {
      main.appendChild(host);
      return;
    }
    (document.body || document.documentElement).appendChild(host);
  }

  if (document.body) mountBanner();
  else document.addEventListener("DOMContentLoaded", mountBanner, { once: true });
})();