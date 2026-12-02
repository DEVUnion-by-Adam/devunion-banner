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

  var config = {
    image: "https://raw.githubusercontent.com/DEVUnion-by-Adam/DEVUnion-by-Adam/main/assets/devunion-hero.svg",
    href: script.dataset.href || "https://github.com/DEVUnion-by-Adam",
    placement: script.dataset.placement || "floating",
    container: script.dataset.container || ""
  };

  var host = document.createElement("div");
  host.dataset.devunionBannerRoot = "true";
  var shadow = host.attachShadow({ mode: "closed" });
  var style = document.createElement("style");
  style.textContent = `
    :host{all:initial;display:block}
    .wrap{display:flex;justify-content:center;align-items:center;width:100%;margin:22px 0 30px}
    .wrap.floating{position:fixed;z-index:2147483000;right:18px;bottom:18px;width:min(420px,calc(100vw - 36px));margin:0}
    a{display:block;width:100%;overflow:hidden;border:1px solid #dce4f1;border-radius:13px;background:#fff;box-shadow:0 10px 32px rgba(20,35,60,.13);transition:transform .18s ease,box-shadow .18s ease}
    a:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(20,35,60,.18)}
    a:focus-visible{outline:3px solid #789cf0;outline-offset:3px}
    img{display:block;width:100%;height:auto;aspect-ratio:1200/420;object-fit:cover}
    @media(max-width:600px){.wrap{margin:18px 0 24px}.wrap.floating{right:10px;bottom:10px;width:min(340px,calc(100vw - 20px))}}
    @media(prefers-reduced-motion:reduce){a{transition:none}a:hover{transform:none}}
  `;

  var wrap = document.createElement("div");
  wrap.className = "wrap" + (config.placement === "floating" ? " floating" : "");
  var link = document.createElement("a");
  link.href = config.href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Built with DEVUnion — DEVUnion auf GitHub öffnen");

  var img = document.createElement("img");
  img.src = config.image;
  img.alt = "DEVUnion — United by code. Built together.";
  img.width = 1200;
  img.height = 420;
  img.loading = "lazy";
  link.appendChild(img);
  wrap.appendChild(link);
  shadow.append(style, wrap);

  var mount = null;
  if (config.placement === "inline" && config.container) {
    try { mount = document.querySelector(config.container); } catch (_) { mount = null; }
  }
  if (mount) mount.appendChild(host);
  else (document.body || document.documentElement).appendChild(host);
})();