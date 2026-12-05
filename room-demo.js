const room = document.querySelector(".room-image");
const readout = document.querySelector(".room-readout");
const title = readout.querySelector("strong");
const detail = readout.querySelector("p");
const clock = room.querySelector(".pin-porch");
const tick = clock.querySelector(".timer-tick");
const descriptions = {
  lamp: "The lamp casts a warm glow over the seating area.",
  dinner: "The dining area shifts to warmer evening lighting.",
};
let timer = null;

function setLight(button, on) {
  button.setAttribute("aria-pressed", String(on));
  room.classList.toggle(button.dataset.preview + "-on", on);
}

function clearLightTimer() {
  clearInterval(timer);
  timer = null;
  tick.hidden = true;
  clock.classList.remove("is-timing");
}

clock.addEventListener("click", () => {
  if (timer !== null) {
    clearLightTimer();
    title.textContent = "Timer Canceled";
    detail.textContent = "The outdoor lights are still off. Tap the clock to try again.";
    return;
  }
  if (clock.getAttribute("aria-pressed") === "true") {
    setLight(clock, false);
    tick.hidden = true;
    title.textContent = "Outdoor Lighting · Off";
    detail.textContent = "Tap the clock to set another three-second timer.";
    return;
  }

  let elapsed = 0;
  tick.textContent = "0";
  tick.hidden = false;
  clock.classList.add("is-timing");
  title.textContent = "Set Timers for Your Lights";
  detail.textContent = "Timer set for 3 seconds. Tap the clock again to cancel.";
  timer = setInterval(() => {
    elapsed += 1;
    tick.textContent = String(elapsed);
    if (elapsed < 3) {
      return;
    }
    clearLightTimer();
    tick.textContent = "3";
    tick.hidden = false;
    setLight(clock, true);
    title.textContent = "Outdoor Lighting · On";
    detail.textContent = "3 seconds elapsed. The timer turned on the outdoor lights.";
  }, 1000);
});

for (const button of room.querySelectorAll(".room-pin:not(.pin-porch)")) {
  button.addEventListener("click", () => {
    const isOn = button.getAttribute("aria-pressed") === "false";
    setLight(button, isOn);
    const name = button.getAttribute("aria-label");
    title.textContent = name + (isOn ? " · On" : " · Off");
    detail.textContent = isOn ? descriptions[button.dataset.preview] : name + " is off in this preview.";
  });
}
