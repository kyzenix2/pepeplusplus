(() => {
  "use strict";
  const cfg = window.PEPEPP_CONFIG || {};
  const links = { uniswap: cfg.uniswapUrl, dex: cfg.dexscreenerUrl, etherscan: cfg.etherscanUrl };
  document.querySelectorAll("[data-link]").forEach((a) => {
    const url = links[a.getAttribute("data-link")];
    if (url) a.setAttribute("href", url);
  });
  if (cfg.ca) document.querySelectorAll("[data-ca]").forEach((el) => { el.textContent = cfg.ca; });

  const socials = { x: cfg.xUrl, tg: cfg.telegramUrl };
  document.querySelectorAll("[data-social]").forEach((a) => {
    const url = socials[a.getAttribute("data-social")];
    if (url) { a.setAttribute("href", url); a.hidden = false; }
  });

  const toast = document.getElementById("toast");
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 1800);
  };
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const ca = cfg.ca || document.querySelector("[data-ca]").textContent.trim();
      try {
        await navigator.clipboard.writeText(ca);
      } catch (e) {
        const t = document.createElement("textarea");
        t.value = ca; document.body.appendChild(t); t.select();
        document.execCommand("copy"); t.remove();
      }
      const label = btn.querySelector("[data-copy-label]");
      if (label) { label.textContent = "Copied"; setTimeout(() => { label.textContent = "Copy"; }, 1500); }
      showToast("Contract address copied");
    });
  });

  const menuBtn = document.getElementById("menu-btn");
  const menu = document.getElementById("mobile-menu");
  menuBtn.addEventListener("click", () => {
    const open = menu.hidden;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    menu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }));
})();
