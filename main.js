const garden = document.querySelector(".garden");
const controls = document.querySelector(".gift-controls");
const pause = document.querySelector("#pause");
const replay = document.querySelector("#replay");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if (garden && controls && pause && replay) {
  controls.hidden = false;
  function syncMotionPreference() {
    controls.hidden = motionPreference.matches;
    garden.classList.remove("is-paused");
    pause.setAttribute("aria-pressed", "false");
    pause.textContent = "Pause flowers";
  }
  pause.addEventListener("click", () => {
    const paused = garden.classList.toggle("is-paused");
    pause.setAttribute("aria-pressed", String(paused));
    pause.textContent = paused ? "Resume flowers" : "Pause flowers";
  });
  replay.addEventListener("click", () => {
    garden.getAnimations({ subtree: true }).forEach((animation) => {
      animation.currentTime = 0;
    });
    garden.classList.remove("is-paused");
    pause.setAttribute("aria-pressed", "false");
    pause.textContent = "Pause flowers";
  });
  motionPreference.addEventListener("change", syncMotionPreference);
  syncMotionPreference();
}
