// The "Try the selection" box, the copy buttons, and respecting reduced motion for the video.

const stage = document.querySelector("[data-stage]");
if (stage) {
  const selection = stage.querySelector("[data-selection]");
  const hint = stage.querySelector("[data-hint]");
  const result = document.querySelector("[data-result]");
  let start = null;

  const point = (e) => {
    const r = stage.getBoundingClientRect();
    return { x: Math.min(Math.max(e.clientX - r.left, 0), r.width), y: Math.min(Math.max(e.clientY - r.top, 0), r.height) };
  };
  const box = (a, b) => ({ x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) });
  const reset = () => { start = null; selection.hidden = true; hint.hidden = false; result.textContent = ""; };

  stage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    stage.setPointerCapture(e.pointerId);
    start = point(e);
    hint.hidden = true;
    result.textContent = "";
    Object.assign(selection.style, { left: `${start.x}px`, top: `${start.y}px`, width: "0px", height: "0px" });
    selection.hidden = false;
  });
  stage.addEventListener("pointermove", (e) => {
    if (!start) return;
    const b = box(start, point(e));
    Object.assign(selection.style, { left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px`, height: `${b.h}px` });
  });
  stage.addEventListener("pointerup", (e) => {
    if (!start) return;
    const b = box(start, point(e));
    start = null;
    if (b.w < 4 || b.h < 4) return reset(); // a click, not a drag, cancels like in the app
    // The app captures physical pixels, which on high-DPI screens is more than CSS pixels.
    const dpr = window.devicePixelRatio || 1;
    const size = document.createElement("strong");
    size.textContent = `${Math.round(b.w * dpr)} × ${Math.round(b.h * dpr)} pixels.`;
    result.replaceChildren(size, " In the app, that area's link would already be on your clipboard.");
  });
  stage.addEventListener("pointercancel", reset);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") reset(); });
}

for (const button of document.querySelectorAll("[data-copy]")) {
  button.addEventListener("click", async () => {
    const text = document.getElementById(button.dataset.copy).textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Select and copy";
    }
    setTimeout(() => { button.textContent = "Copy"; }, 2000);
  });
}

if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (const video of document.querySelectorAll("video[autoplay]")) {
    video.pause();
    video.controls = true;
  }
}
