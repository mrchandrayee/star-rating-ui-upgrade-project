const labels = {
  1: { text: "Poor", emoji: "😕" },
  2: { text: "Fair", emoji: "😐" },
  3: { text: "Good", emoji: "🙂" },
  4: { text: "Great", emoji: "😄" },
  5: { text: "Excellent", emoji: "🤩" }
};

function setupRating(container, variant) {
  const stars = [...container.querySelectorAll(".star")];
  const copy = document.querySelector(`#${variant}-copy`);
  const badge = variant === "premium" ? document.querySelector("#premium-badge") : null;

  function setRating(count) {
    stars.forEach((star, index) => {
      const selected = index < count;
      star.classList.toggle("selected", selected);
      star.textContent = selected ? "★" : "☆";
      star.setAttribute("aria-checked", String(index + 1 === count));
    });
    copy.textContent = `You rated ${count} out of 5`;
    if (badge) {
      badge.hidden = false;
      badge.querySelector(".emoji").textContent = labels[count].emoji;
      badge.querySelector(".status").textContent = labels[count].text;
    }
  }

  stars.forEach((star) => {
    star.addEventListener("click", () => setRating(Number(star.dataset.rate)));
    star.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const current = Number(star.dataset.rate);
        const next = Math.min(5, Math.max(1, current + (event.key === "ArrowRight" ? 1 : -1)));
        stars[next - 1].focus();
        setRating(next);
      }
    });
  });
}

setupRating(document.querySelector('[data-rating="basic"]'), "basic");
setupRating(document.querySelector('[data-rating="premium"]'), "premium");
