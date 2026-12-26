document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll(".desktop-nav").forEach(menu=>{let timer;menu.addEventListener("mouseenter",()=>{clearTimeout(timer);menu.open=true});menu.addEventListener("mouseleave",()=>{timer=setTimeout(()=>{menu.open=false},140)});menu.addEventListener("focusin",()=>{clearTimeout(timer);menu.open=true});menu.addEventListener("focusout",()=>{timer=setTimeout(()=>{if(!menu.contains(document.activeElement))menu.open=false},140)})})});

// Intestazione intelligente: sparisce scorrendo in giù, ricompare scorrendo in su
(() => {
  const header = document.querySelector(".site-header");
  if (!header) return;
  let lastY = window.scrollY;
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const menuOpen = document.querySelector(".mobile-nav[open], .desktop-nav[open]");
    if (menuOpen || y < 120) {
      header.classList.remove("header-hidden");
    } else if (y > lastY + 6) {
      header.classList.add("header-hidden");
    } else if (y < lastY - 6) {
      header.classList.remove("header-hidden");
    }
    lastY = y;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
})();
