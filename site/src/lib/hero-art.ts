/** Atmospheric terminal output behind the CSS 3D panes, in a normalized 900 × 820 space. */
function terminalField(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const symbols = ["0", "1", "_", "/", ">", "$", "+", ":", "•", "{", "}"];
  const points = Array.from({ length: 540 }, (_, i) => ({
    x: Math.random() * 900,
    y: Math.random() * 820,
    z: Math.random(),
    char: i % 5 === 0 ? symbols[i % symbols.length] : "",
  }));

  return (time: number, yaw: number, pitch: number) => {
    ctx.clearRect(0, 0, 900, 820);
    ctx.fillStyle = "#fff";
    ctx.font = "11px monospace";
    for (const point of points) {
      const { z, char } = point;
      const x = point.x - yaw * z * 4;
      const y = (point.y + 820 - time * (2 + z * 5) % 820) % 820 + pitch * z * 3;
      const fade = Math.min(1, x / 180, (900 - x) / 140, y / 155, (820 - y) / 140);
      ctx.globalAlpha = Math.max(0, fade) * (.16 + .48 * z) * (.7 + .3 * Math.sin(point.y + time * 1.6));
      if (char) ctx.fillText(char, x, y);
      else ctx.fillRect(x, y, .6 + z, .6 + z);
    }
    // Two travelling waves of points, rising out of the floor on the right.
    for (let row = 0; row < 15; row++) {
      for (let col = 0; col < 115; col++) {
        const x = col * 8 + (time * 8) % 8;
        const phase = (x - time * 19) * .008;
        const y = 470 + 91 * Math.sin(phase - 1) + 50 * Math.sin(phase * 1.6)
          - .21 * (x - 450) + (row - 7) * (7 + 5 * Math.sin(phase * 1.4));
        ctx.globalAlpha = Math.max(0, Math.min(1, x / 200, (900 - x) / 160)) * (.32 - Math.abs(row - 7) * .04);
        ctx.fillRect(x, y, 1.3, 1.3);
      }
    }
  };
}

export function initHeroArt() {
  const hero = document.querySelector<HTMLElement>(".landing-hero")!;
  const stack = hero.querySelector<HTMLElement>(".stack")!;
  const canvas = hero.querySelector<HTMLCanvasElement>(".field")!;
  const control = hero.querySelector<HTMLButtonElement>(".motion-control")!;
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const field = terminalField(canvas);
  let visible = true;
  let paused = false;
  let frame = 0;
  let last = 0;
  let time = 0;
  let yaw = 0, pitch = 0, x = 0, y = 0;

  const draw = () => {
    stack.style.setProperty("--pitch", pitch.toFixed(2) + "deg");
    stack.style.setProperty("--yaw", yaw.toFixed(2) + "deg");
    field(time, yaw, pitch);
  };
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const dt = now - last;
    if (dt < 32) return;
    last = now;
    time += Math.min(dt, 64) / 1000;
    yaw += (x - yaw) * .16;
    pitch += (y - pitch) * .16;
    draw();
  };
  const update = () => {
    cancelAnimationFrame(frame);
    const idle = paused || reduced.matches || document.hidden || !visible;
    hero.toggleAttribute("data-idle", idle);
    control.hidden = reduced.matches;
    if (reduced.matches) {
      yaw = pitch = x = y = 0;
      draw();
    } else if (!idle) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };
  const toggle = () => {
    paused = !paused;
    root.toggleAttribute("data-paused", paused);
    control.setAttribute("aria-label", paused ? "Resume animations" : "Pause animations");
    document.dispatchEvent(new Event("termhq:motion"));
    update();
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || reduced.matches || paused) return;
    const rect = hero.getBoundingClientRect();
    x = (event.clientX / rect.width - .5) * 14;
    y = (.5 - (event.clientY - rect.top) / rect.height) * 12;
  };
  const reset = () => { x = y = 0; };
  const resize = () => {
    const scale = Math.min(2, devicePixelRatio * canvas.clientWidth / 900);
    canvas.width = Math.round(900 * scale);
    canvas.height = Math.round(820 * scale);
    canvas.getContext("2d")?.setTransform(scale, 0, 0, scale, 0, 0);
    draw();
  };
  const observer = "IntersectionObserver" in window ? new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }) : null;
  observer?.observe(hero);
  resize();
  update();
  const events = new AbortController();
  const options = { signal: events.signal };
  hero.addEventListener("pointermove", move, options);
  hero.addEventListener("pointerleave", reset, options);
  control.addEventListener("click", toggle, options);
  window.addEventListener("resize", resize, options);
  reduced.addEventListener("change", update, options);
  document.addEventListener("visibilitychange", update, options);
  document.querySelectorAll<HTMLElement>(".feature-grid .cell").forEach(cell => {
    cell.addEventListener("pointermove", event => {
      if (reduced.matches || paused || event.pointerType !== "mouse") return;
      const rect = cell.getBoundingClientRect();
      cell.style.setProperty("--x", event.clientX - rect.x + "px");
      cell.style.setProperty("--y", event.clientY - rect.y + "px");
    }, options);
  });
  return () => {
    events.abort();
    observer?.disconnect();
    cancelAnimationFrame(frame);
    root.removeAttribute("data-paused");
    control.hidden = true;
  };
}
