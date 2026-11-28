(() => {
  const anchorTargets = {
    "#home": "PBQTFwj6lGP4VJqh",
    "#databyte": "PBJJp3qn92PMdrLp",
    "#databyte-details": "PBPV09typbpyw0GM",
    "#finesse": "PBH7rSFVrkrKYl4z",
    "#finesse-details": "PBpLfrSVbGf7VJyX",
  };
  const legacyLinks = {
    "#page-0": "#databyte-details",
    "#page-1": "#finesse-details",
    "#page-PBsXQ0sfPSMXmHRy": "#home",
    "#page-PBY5pPTszQhVM6LR": "#databyte",
    "#page-PBJZfnvw8LDjx6nX": "#finesse",
  };
  const root = document.getElementById("root");
  const header = document.querySelector("template#portfolio-navigation").content.firstElementChild;
  const menu = header.querySelector(".portfolio-menu");
  const closeButton = header.querySelector(".portfolio-close");
  const nav = header.querySelector("nav");
  let appliedHash = false;
  let stopTracking = () => {};
  let positionedDetail;

  const closeMenu = () => menu.setAttribute("aria-expanded", "false");
  const resolveHash = (hash) => legacyLinks[hash] || hash;

  function showSection(hash, focus = false) {
    const destination = resolveHash(hash);
    const section = document.getElementById(anchorTargets[destination]);
    if (!section) return false;
    const scroller = section.closest(".ZRRuDw");
    if (positionedDetail) {
      positionedDetail.style.removeProperty("position");
      positionedDetail.style.removeProperty("top");
      positionedDetail = undefined;
    }
    const contentTop = scroller.getBoundingClientRect().top;
    const offset = section.getBoundingClientRect().top - contentTop;
    scroller.scrollTo({ top: scroller.scrollTop + offset, behavior: "instant" });
    if (destination.endsWith("-details")) {
      const fractionalOffset = contentTop - section.getBoundingClientRect().top;
      if (Math.abs(fractionalOffset) < 0.75 && fractionalOffset !== 0) {
        section.style.position = "relative";
        section.style.top = fractionalOffset + "px";
        positionedDetail = section;
      }
    }
    if (focus) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
    const activeHash = destination.replace(/-details$/, "");
    for (const link of nav.querySelectorAll("a")) {
      if (link.hash === activeHash) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    return true;
  }

  function navigate(hash, focus = false) {
    stopTracking();
    if (!showSection(hash, focus)) return false;
    const section = document.getElementById(anchorTargets[resolveHash(hash)]);
    let frame;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => showSection(hash));
    });
    observer.observe(section.parentElement);
    observer.observe(section);
    const timeout = setTimeout(() => stopTracking(), 2400);
    stopTracking = () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      stopTracking = () => {};
    };
    return true;
  }

  function replaceLink(link) {
    const hash = link.getAttribute("href");
    if (hash === "#page-0" || hash === "#page-1") {
      link.setAttribute("href", legacyLinks[hash]);
      link.setAttribute("target", "_self");
    }
  }

  function mount(records = []) {
    const first = document.getElementById(anchorTargets["#home"]);
    const scroller = first?.closest("main")?.querySelector(".ZRRuDw");
    if (!scroller) return;
    if (!header.isConnected) {
      scroller.before(header);
      root.querySelectorAll('a[href="#page-0"], a[href="#page-1"]').forEach(replaceLink);
    }
    for (const record of records) {
      for (const element of record.addedNodes) {
        if (!(element instanceof Element)) continue;
        if (element.matches("a[href]")) replaceLink(element);
        element.querySelectorAll('a[href="#page-0"], a[href="#page-1"]').forEach(replaceLink);
      }
    }
    if (!appliedHash) {
      const pending = document.documentElement.dataset.portfolioDestination;
      const hash = pending || location.hash;
      if (!hash || navigate(hash)) {
        appliedHash = true;
        if (pending) {
          delete document.documentElement.dataset.portfolioDestination;
          history.replaceState(history.state, "", resolveHash(hash));
        }
      }
    }
  }

  menu.addEventListener("click", () => {
    menu.setAttribute("aria-expanded", "true");
    closeButton.focus();
  });
  function dismissMenu() {
    closeMenu();
    menu.focus();
  }
  closeButton.addEventListener("click", dismissMenu);
  header.querySelector(".portfolio-backdrop").addEventListener("click", dismissMenu);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      dismissMenu();
    }
  });
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 ||
        event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = event.target.closest("a[href]");
    if (!link || !link.getAttribute("href").startsWith("#")) return;
    const hash = resolveHash(link.hash);
    if (!Object.hasOwn(anchorTargets, hash)) return;
    event.preventDefault();
    event.stopPropagation();
    closeMenu();
    if (location.hash !== hash) history.pushState(null, "", hash);
    navigate(hash, event.detail === 0);
  }, true);
  window.addEventListener("popstate", () => navigate(location.hash || "#home"));
  window.addEventListener("hashchange", () => navigate(location.hash || "#home"));
  for (const event of ["wheel", "touchstart", "pointerdown"]) {
    window.addEventListener(event, (input) => {
      if (input.target instanceof Element && input.target.closest(".ZRRuDw")) stopTracking();
    }, { passive: true });
  }
  window.addEventListener("keydown", (event) => {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
      stopTracking();
    }
  });
  new MutationObserver(mount).observe(root, { childList: true, subtree: true });
  mount();
})();
