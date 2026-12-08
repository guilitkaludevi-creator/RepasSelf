(() => {
  "use strict";
  const header = document.querySelector("#auth-app .lg-header");
  const mark = header.querySelector(".motion-mark");
  const button = document.querySelector('#login-view button[onclick="toggleAuthView(\'register\')"]');
  const enabled = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

  function reset() {
    header.classList.remove("motion-lit");
    header.style.removeProperty("--light-x");
    header.style.removeProperty("--light-y");
    mark.style.removeProperty("transform");
    button.style.removeProperty("translate");
  }

  header.addEventListener("pointermove", event => {
    if (!enabled.matches || event.pointerType !== "mouse") return;
    const rect = header.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    header.style.setProperty("--light-x", `${x * 100}%`);
    header.style.setProperty("--light-y", `${y * 100}%`);
    header.classList.add("motion-lit");
    mark.style.transform = `perspective(500px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg)`;
  });
  header.addEventListener("pointerleave", reset);
  button.addEventListener("pointermove", event => {
    if (!enabled.matches || event.pointerType !== "mouse") return;
    const rect = button.getBoundingClientRect();
    button.style.translate = `${((event.clientX - rect.left) / rect.width - 0.5) * 4}px ${((event.clientY - rect.top) / rect.height - 0.5) * 4}px`;
  });
  const release = () => button.style.removeProperty("translate");
  button.addEventListener("pointerleave", release);
  button.addEventListener("blur", release);
  enabled.addEventListener("change", reset);
})();
