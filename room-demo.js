const room = document.querySelector(".room-image");
const readout = document.querySelector(".room-readout");
const title = readout.querySelector("strong");
const detail = readout.querySelector("p");
const descriptions = {
  lamp: "The lamp casts a warm glow over the seating area.",
  porch: "The exterior lights brighten the view through the window.",
  dinner: "The dining area shifts to warmer evening lighting.",
};

for (const button of room.querySelectorAll(".room-pin")) {
  button.addEventListener("click", () => {
    const light = button.dataset.preview;
    const isOn = button.getAttribute("aria-pressed") === "false";
    button.setAttribute("aria-pressed", String(isOn));
    room.classList.toggle(light + "-on", isOn);
    const name = button.getAttribute("aria-label");
    title.textContent = name + (isOn ? " · On" : " · Off");
    detail.textContent = isOn ? descriptions[light] : name + " is off in this preview.";
  });
}
