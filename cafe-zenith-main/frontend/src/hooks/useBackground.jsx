import { useEffect } from "react";

export default function useBackground(path) {
  useEffect(() => {
    const bgEl = document.getElementById("global-bg");
    if (!bgEl) return;
    const prev = bgEl.style.backgroundImage;
    // Try to preload the requested image; if it fails, fallback to the svg placeholder
    const tryPath = path || "/cafe-interior.jpg";
    const fallback = "/cafe-interior.svg";
    const img = new Image();
    let mounted = true;
    img.onload = () => {
      if (!mounted) return;
      bgEl.style.backgroundImage = `url('${tryPath}')`;
      bgEl.style.opacity = "1";
    };
    img.onerror = () => {
      if (!mounted) return;
      console.warn(`Background image failed to load: ${tryPath}, falling back to ${fallback}`);
      bgEl.style.backgroundImage = `url('${fallback}')`;
      bgEl.style.opacity = "1";
    };
    img.src = tryPath;

    return () => {
      mounted = false;
      if (prev) bgEl.style.backgroundImage = prev;
      else bgEl.style.removeProperty("background-image");
    };
  }, [path]);
}
