"use client";

import { useEffect, useRef, useState } from "react";
import Photo from "./Photo";

type Option = { name: string; price: string; image: string };

export default function OptionSlider({ options }: { options: Option[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft <= 2,
        end: el.scrollLeft >= el.scrollWidth - el.clientWidth - 2,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector(".opt");
    const gap = parseFloat(getComputedStyle(el).columnGap) || 14;
    const step = card ? card.getBoundingClientRect().width + gap : el.clientWidth;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="opt-slider">
      <button
        type="button"
        className="opt-nav prev"
        aria-label="이전 선택관광"
        disabled={edge.start}
        onClick={() => move(-1)}>
        &#8249;
      </button>
      <div className="opts opts-slide" ref={track}>
        {options.map((o) => (
          <div className="opt" key={o.name}>
            <Photo
              className="oph"
              src={o.image}
              alt={o.name}
              sizes="(max-width: 560px) 78vw, (max-width: 900px) 50vw, 270px"
            />
            <div>
              <strong>{o.name}</strong>
              <span>{o.price}</span>
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="opt-nav next"
        aria-label="다음 선택관광"
        disabled={edge.end}
        onClick={() => move(1)}>
        &#8250;
      </button>
    </div>
  );
}
