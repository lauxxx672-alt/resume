const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add("is-visible");

    if (entry.target.classList.contains("metric-card")) {
      const number = entry.target.querySelector("[data-count]");
      if (number && !number.dataset.animated) animateNumber(number);
    }

    observer.unobserve(entry.target);
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  observer.observe(element);
});

document.querySelectorAll(".metric-card, .skill-console").forEach((element) => {
  observer.observe(element);
});

function animateNumber(element) {
  element.dataset.animated = "true";
  const target = Number(element.dataset.count);
  const start = performance.now();
  const duration = reduceMotion ? 1 : 1000;

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

if (!reduceMotion) {
  const glow = document.querySelector(".cursor-glow");
  let currentX = window.innerWidth / 2;
  let currentY = window.innerHeight / 2;
  let targetX = currentX;
  let targetY = currentY;

  window.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
  });

  function moveGlow() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    glow.style.left = `${currentX}px`;
    glow.style.top = `${currentY}px`;
    requestAnimationFrame(moveGlow);
  }
  moveGlow();

  document.querySelectorAll(".magnetic").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const box = button.getBoundingClientRect();
      const x = event.clientX - box.left - box.width / 2;
      const y = event.clientY - box.top - box.height / 2;
      button.style.transform = `translate(${x * 0.13}px, ${y * 0.13}px)`;
    });

    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });

  const title = document.querySelector(".scramble");
  const finalText = title.dataset.text;
  const symbols = "数智人力未来体验";
  let frame = 0;

  const scrambleTimer = window.setInterval(() => {
    title.textContent = [...finalText].map((character, index) => {
      if (index < frame / 4) return character;
      return symbols[Math.floor(Math.random() * symbols.length)];
    }).join("");

    frame += 1;
    if (frame > finalText.length * 4) {
      title.textContent = finalText;
      window.clearInterval(scrambleTimer);
    }
  }, 55);
}
