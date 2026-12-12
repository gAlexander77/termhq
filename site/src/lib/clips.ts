/** Autoplay only visible demos. Native controls work without JS and take over on pause. */
export function initClips(): () => void {
  const clips = [...document.querySelectorAll<HTMLVideoElement>("video.clip-video")];
  if (!clips.length || !("IntersectionObserver" in window)) return () => {};

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const visible = new Set<HTMLVideoElement>();
  const manual = new Set<HTMLVideoElement>();
  const exposed = new Set<HTMLVideoElement>();
  const auto = () => !reduced.matches && !document.documentElement.hasAttribute("data-paused");
  const sync = (video: HTMLVideoElement) => {
    video.controls = !auto() || exposed.has(video);
    if (!visible.has(video) || document.hidden || !auto()) video.pause();
    else if (!manual.has(video)) video.play().catch(error => {
      if (error.name !== "AbortError") video.controls = true;
    });
  };
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target as HTMLVideoElement;
      if (entry.intersectionRatio >= .15) visible.add(video);
      else visible.delete(video);
      sync(video);
    }
  }, { threshold: .15 });
  const update = () => clips.forEach(sync);
  const events = new AbortController();
  const options = { signal: events.signal };
  clips.forEach(video => {
    // Reveal the native seek, pause and fullscreen controls on interaction.
    const enable = () => {
      exposed.add(video);
      video.controls = true;
    };
    video.tabIndex = 0;
    video.addEventListener("focus", enable, options);
    video.addEventListener("pointerenter", enable, options);
    // A pointer passing over a demo should not cancel future playback.
    video.addEventListener("pause", () => {
      if (visible.has(video) && !document.hidden && auto() && video.controls) manual.add(video);
    }, options);
    video.addEventListener("play", () => manual.delete(video), options);
    observer.observe(video);
  });
  reduced.addEventListener("change", update, options);
  document.addEventListener("termhq:motion", update, options);
  document.addEventListener("visibilitychange", update, options);
  return () => {
    events.abort();
    observer.disconnect();
    clips.forEach(video => { video.controls = true; });
  };
}
