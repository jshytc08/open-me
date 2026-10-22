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
    // Completed one-shot animations no longer appear in getAnimations().
    // Flush the reset style so every CSS animation is recreated on replay.
    garden.classList.add("is-restarting");
    void garden.offsetWidth;
    garden.classList.remove("is-restarting", "is-paused");
    pause.setAttribute("aria-pressed", "false");
    pause.textContent = "Pause flowers";
  });
  motionPreference.addEventListener("change", syncMotionPreference);
  syncMotionPreference();
}
