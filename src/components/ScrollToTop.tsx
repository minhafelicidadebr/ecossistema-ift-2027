import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      return;
    }

    const targetId = hash.replace(/^#/, "");
    let attempts = 0;
    let timerId: number | undefined;

    const tryScroll = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      attempts += 1;
      if (attempts < 12) {
        timerId = window.setTimeout(tryScroll, 80);
      }
    };

    tryScroll();
    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [pathname, hash]);

  return null;
}
