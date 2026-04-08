const revealElements = document.querySelectorAll(".reveal");
const yearElement = document.getElementById("year");
const counters = document.querySelectorAll("[data-counter]");
const switchButtons = document.querySelectorAll("[data-role]");
const previewPanels = document.querySelectorAll("[data-panel]");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const animateCounter = (element) => {
  const targetValue = Number(element.dataset.counter);
  const duration = 1200;
  const startTime = performance.now();

  const update = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.floor(eased * targetValue);

    if (progress < 1) {
      requestAnimationFrame(update);
      return;
    }

    element.textContent = targetValue;
  };

  requestAnimationFrame(update);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.7 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const setActivePreview = (role) => {
  switchButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.role === role);
  });

  previewPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.panel === role);
  });
};

switchButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActivePreview(button.dataset.role);
  });
});
