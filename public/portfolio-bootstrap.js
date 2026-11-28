(() => {
  const hash = location.hash;
  if (/^#(?:home|databyte(?:-details)?|finesse(?:-details)?|page-(?:0|1|PBsXQ0sfPSMXmHRy|PBY5pPTszQhVM6LR|PBJZfnvw8LDjx6nX))$/.test(hash)) {
    document.documentElement.dataset.portfolioDestination = hash;
    history.replaceState(history.state, "", location.pathname + location.search);
  }
})();
