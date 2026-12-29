/*
  video.js — play a background video only while it is on screen.

  Teaching notes:
  - The <video> starts with preload="none" and no autoplay, so the file is
    not downloaded until we decide to play it.
  - When the hero leaves the viewport, we pause. That saves battery and data.
  - If the visitor prefers reduced motion, we never play. The poster image stays.
*/

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const videos = document.querySelectorAll("video[data-bg-video]");

if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target;
        if (!(video instanceof HTMLVideoElement)) continue;

        if (entry.isIntersecting) {
          video.preload = "metadata";
          const playAttempt = video.play();
          if (playAttempt) playAttempt.catch(() => {});
        } else {
          video.pause();
        }
      }
    },
    { threshold: 0.25 }
  );

  videos.forEach((video) => observer.observe(video));
}
