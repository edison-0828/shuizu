// Shared logical height. In a portrait WebView rotate the stage and invert touch coordinates.
export const screenFit = { width: 1280, rotated: false };
export function fit(canvas: HTMLCanvasElement) {
  const host = canvas.parentElement!;
  // Keep the host capsule out of the pointer surface. Browser builds retain full height.
  if ("tap" in window) host.style.top = "max(env(safe-area-inset-top), 48px)";
  const a = host.clientWidth,
    b = host.clientHeight;
  if (!a || !b) return;
  const wide = Math.max(a, b),
    short = Math.min(a, b);
  const w = (screenFit.width = Math.max(
    1160,
    Math.min(1640, Math.round((wide * 720) / short)),
  ));
  const k = Math.min(wide / w, short / 720);
  screenFit.rotated = b > a;
  canvas.style.transform = screenFit.rotated ? "rotate(90deg)" : "none";
  canvas.style.width = w * k + "px";
  canvas.style.height = 720 * k + "px";
  if (canvas.width !== w * 2) canvas.width = 2 * w;
  canvas.getContext("2d")!.setTransform(2, 0, 0, 2, 0, 0);
}
export function pointer(canvas: HTMLCanvasElement, e: PointerEvent) {
  const r = canvas.getBoundingClientRect(),
    u = (e.clientX - r.left) / r.width,
    v = (e.clientY - r.top) / r.height;
  return screenFit.rotated
    ? { x: v * screenFit.width, y: (1 - u) * 720 }
    : { x: u * screenFit.width, y: v * 720 };
}
export const mapLeft = () => Math.floor((screenFit.width - 821) / 2);
export const mapTop = 54;
