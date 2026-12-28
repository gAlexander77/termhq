/** Play visible demos like GIFs. Click, Space or Enter pauses one; docs clips show native controls instead. */
export function initClips(): () => void {
  const clips = [...document.querySelectorAll<HTMLVideoElement>("video.clip-video")];
  if (!clips.length || !("IntersectionObserver" in window)) return () => {};

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const visible = new Set<HTMLVideoElement>();
  const manual = new Set<HTMLVideoElement>();
  const exposed = new Set<HTMLVideoElement>();
  const play = (video: HTMLVideoElement) => video.play().catch(error => {
    if (error.name !== "AbortError") video.controls = true;
  });
  const sync = (video: HTMLVideoElement) => {
    video.controls = reduced.matches || exposed.has(video);
    if (!visible.has(video) || document.hidden || reduced.matches) video.pause();
    else if (!manual.has(video)) play(video);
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
    video.tabIndex = 0;
    if (video.closest(".prose")) {
      // Readers following a guide get the native seek, pause and fullscreen controls.
      const enable = () => {
        exposed.add(video);
        video.controls = true;
      };
      video.addEventListener("focus", enable, options);
      video.addEventListener("pointerenter", enable, options);
    } else {
      const toggle = () => {
        if (video.controls) return; // Native controls already handle this input.
        if (video.paused) play(video);
        else {
          manual.add(video);
          video.pause();
        }
      };
      video.addEventListener("click", toggle, options);
      video.addEventListener("keydown", event => {
        if (video.controls || event.repeat || (event.key !== " " && event.key !== "Enter")) return;
        event.preventDefault();
        toggle();
      }, options);
    }
    // A pointer passing over a demo should not cancel future playback.
    video.addEventListener("pause", () => {
      if (visible.has(video) && !document.hidden && !reduced.matches && video.controls) manual.add(video);
    }, options);
    video.addEventListener("play", () => manual.delete(video), options);
    observer.observe(video);
  });
  reduced.addEventListener("change", update, options);
  document.addEventListener("visibilitychange", update, options);
  return () => {
    events.abort();
    observer.disconnect();
    clips.forEach(video => { video.controls = true; });
  };
}
