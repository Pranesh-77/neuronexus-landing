import React, { useEffect, useMemo, useRef } from "react";
import { eventData } from "../data/eventData";

function buildTrackItems() {
  return eventData.domains.items.map((item, idx) => {
    const num = item.codename.match(/\d+/)?.[0] || String(idx + 1).padStart(2, "0");
    const code = item.codename.split("//")[1]?.trim() || item.codename;
    return {
      id: item.id,
      num,
      code,
      title: item.title,
    };
  });
}

/**
 * Continuous 60 FPS GPU-only CSS transform strip replacing heavy frame-by-frame scrubbers.
 * Pauses animation automatically when off-screen via IntersectionObserver.
 */
export default function SectorTickerStrip() {
  const stripRef = useRef(null);
  const items = useMemo(() => buildTrackItems(), []);

  useEffect(() => {
    const el = stripRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("is-paused", !entry?.isIntersecting);
      },
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const renderGroup = (prefix) => (
    <div className="sector-ticker-group" aria-hidden={prefix === "dup"}>
      {items.map((sector) => (
        <span key={`${prefix}-${sector.id}`} className="sector-ticker-item">
          <span className="sector-ticker-num">{sector.num}</span>
          <span className="sector-ticker-code">{sector.code}</span>
          <span className="sector-ticker-sep" aria-hidden="true">
            /
          </span>
          <span className="sector-ticker-title">{sector.title}</span>
          <span className="sector-ticker-dot" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={stripRef}
      className="sector-ticker-strip is-paused"
      role="region"
      aria-label="Problem domain sectors index"
    >
      <div className="sector-ticker-track">
        {renderGroup("main")}
        {renderGroup("dup")}
      </div>
    </div>
  );
}
