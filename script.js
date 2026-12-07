// CredCare prototype — scroll progress + active stage rail
(() => {
  const bar = document.getElementById("progressBar");
  const railLinks = Array.from(document.querySelectorAll("[data-rail]"));
  const stages = Array.from(document.querySelectorAll(".stage"));

  // ---- scroll progress ----
  let ticking = false;
  const updateProgress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar) bar.style.width = `${value * 100}%`;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();

  // ---- active stage ----
  const setActive = (id) => {
    railLinks.forEach((link) => {
      const active = link.dataset.rail === id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  // ---- rail contrast over the dark spread ----
  const rail = document.querySelector(".rail");
  const darkStage = document.querySelector(".stage--dark");
  if (rail && darkStage && "IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => rail.classList.toggle("is-on-dark", entry.isIntersecting),
      { rootMargin: "-45% 0px -45% 0px" }
    ).observe(darkStage);
  }

  if ("IntersectionObserver" in window && stages.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.dataset.stage);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.2, 0.5, 1] }
    );
    stages.forEach((stage) => observer.observe(stage));
  }

  setActive("01");
})();
