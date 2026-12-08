/**
 * Head-blocking script (beforeDOMLoaded) that selects a random hero wallpaper
 * BEFORE first paint so refreshing never flashes wallpaper A before switching to B.
 */
export function createButterflyBeforeDOMLoaded(wallpapers: string | string[]): string {
  const list = (Array.isArray(wallpapers) ? wallpapers : [wallpapers]).filter(Boolean)
  if (list.length <= 1) return ""
  return `
;(function () {
  var list = ${JSON.stringify(list)};
  var key = "bf_last_wallpaper";
  var last = null;
  try { last = sessionStorage.getItem(key); } catch (e) {}
  var candidates = list.filter(function (u) { return u !== last; });
  var pool = candidates.length > 0 ? candidates : list;
  var chosen = pool[Math.floor(Math.random() * pool.length)];
  try { sessionStorage.setItem(key, chosen); } catch (e) {}
  document.documentElement.style.setProperty("--bf-hero-bg", "url('" + chosen + "')");
  window.__bfHeroBgPicked = true;
})();
`
}

/**
 * Client-side interaction script for quartz-theme-butterfly.
 * Ported from hexo-theme-butterfly (scroll nav-fixed/nav-visible, typed subtitle,
 * smooth scroll-down, mobile drawer) and integrated with Quartz SPA navigation.
 */
export const butterflyScript = `
document.addEventListener("nav", () => {
  const header = document.getElementById("page-header");
  if (!header) return;

  // On SPA navigation back to home (after initial load), pick a fresh random wallpaper cleanly.
  // On initial page load, beforeDOMLoaded already set --bf-hero-bg before first paint (zero flash).
  if (window.__bfHeroBgPicked) {
    window.__bfHeroBgPicked = false;
  } else {
    const rawWallpapers = header.getAttribute("data-wallpapers");
    if (rawWallpapers) {
      try {
        const list = JSON.parse(rawWallpapers).filter(Boolean);
        if (list.length > 1) {
          const key = "bf_last_wallpaper";
          const last = sessionStorage.getItem(key);
          const candidates = list.filter((u) => u !== last);
          const pool = candidates.length > 0 ? candidates : list;
          const chosen = pool[Math.floor(Math.random() * pool.length)];
          sessionStorage.setItem(key, chosen);
          document.documentElement.style.setProperty("--bf-hero-bg", "url('" + chosen + "')");
        }
      } catch {
        // ignore invalid JSON
      }
    }
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // 1. Scroll nav-fixed / nav-visible behavior
  // "hero" mode: only reveal on scroll-up when the entire navbar still fits inside #page-header canvas
  const stickyMode = header.getAttribute("data-sticky-mode") || "hero";
  const navEl = document.getElementById("nav");
  let lastY = window.scrollY;
  const onScroll = () => {
    if (stickyMode === "none") return;
    const currentY = window.scrollY;
    const isUp = currentY < lastY;
    lastY = currentY;

    const navHeight = navEl ? navEl.offsetHeight || 60 : 60;
    const fitsInHero = header.getBoundingClientRect().bottom >= navHeight;

    if (currentY <= 56) {
      header.classList.remove("nav-fixed", "nav-visible");
      return;
    }

    if (stickyMode === "hero") {
      if (fitsInHero) {
        header.classList.add("nav-fixed");
        if (isUp) {
          header.classList.add("nav-visible");
        } else {
          header.classList.remove("nav-visible");
        }
      } else {
        header.classList.remove("nav-visible");
      }
      return;
    }

    // stickyMode === "always"
    header.classList.add("nav-fixed");
    if (isUp) {
      header.classList.add("nav-visible");
    } else {
      header.classList.remove("nav-visible");
    }
  };
  if (stickyMode !== "none") {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // 2. Typed subtitle animation
  const typedEl = header.querySelector("#subtitle");
  let rawList = [];
  if (typedEl) {
    try {
      rawList = JSON.parse(typedEl.getAttribute("data-subtitles") || "[]");
    } catch {
      rawList = [typedEl.textContent || ""];
    }
  }
  const subtitles = rawList.filter(Boolean);
  let timer;
  let sentenceIdx = 0;
  let charPos = 0;
  let deleting = false;

  const tick = () => {
    if (!typedEl || subtitles.length === 0) return;
    const current = subtitles[sentenceIdx % subtitles.length];
    charPos += deleting ? -1 : 1;
    typedEl.textContent = current.slice(0, charPos);

    let delay = deleting ? 35 : 85;
    if (charPos === current.length) {
      deleting = true;
      delay = 2800;
    } else if (charPos === 0) {
      deleting = false;
      sentenceIdx = (sentenceIdx + 1) % subtitles.length;
      delay = 650;
    } else if (!deleting && current[charPos - 1] === ".") {
      delay = 500;
    }
    timer = setTimeout(tick, delay);
  };

  if (typedEl && subtitles.length > 0 && !reducedMotion.matches) {
    typedEl.textContent = "";
    timer = setTimeout(tick, 450);
  }

  // 3. Smooth scroll-down button & hash links
  const targetId = header.getAttribute("data-scroll-target") || "latest";
  const scrollLinks = document.querySelectorAll('a[href="#' + targetId + '"]');
  const onScrollClick = (event) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();
    window.scrollTo({
      top: Math.ceil(window.scrollY + target.getBoundingClientRect().top),
      behavior: reducedMotion.matches ? "instant" : "smooth",
    });
  };
  scrollLinks.forEach((el) => el.addEventListener("click", onScrollClick));

  // 4. Mobile drawer toggle
  const toggleBtn = document.getElementById("toggle-menu");
  const drawer = document.getElementById("bf-drawer");
  const mask = document.getElementById("bf-drawer-mask");
  const closeBtn = document.getElementById("bf-drawer-close");
  const setDrawer = (open) => {
    drawer?.classList.toggle("open", open);
    mask?.classList.toggle("open", open);
    toggleBtn?.setAttribute("aria-expanded", String(open));
  };
  const onOpen = () => setDrawer(true);
  const onClose = () => setDrawer(false);
  toggleBtn?.addEventListener("click", onOpen);
  mask?.addEventListener("click", onClose);
  closeBtn?.addEventListener("click", onClose);

  if (typeof window.addCleanup === "function") {
    window.addCleanup(() => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      if (typedEl && subtitles[0]) typedEl.textContent = subtitles[0];
      scrollLinks.forEach((el) => el.removeEventListener("click", onScrollClick));
      toggleBtn?.removeEventListener("click", onOpen);
      mask?.removeEventListener("click", onClose);
      closeBtn?.removeEventListener("click", onClose);
    });
  }
});
`
