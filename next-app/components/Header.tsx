"use client";

import { useEffect, useState } from "react";

const LINKS = [
  ["about", "소개"],
  ["highlight", "하이라이트"],
  ["itinerary", "일정"],
  ["hotel", "호텔"],
  ["include", "포함 · 불포함 사항"],
  ["price", "요금"],
  ["notes", "유의사항"],
];

export default function Header() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      let current = "";
      for (const [id] of LINKS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top < 120) current = id;
      }
      setActive(current);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="top">
      <div className="wrap">
        <div className="logo">Pharaoh&apos;s staycation</div>
        <nav className="nav">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? "on" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a className="topcta" href="#contact">
          상담 예약
        </a>
      </div>
    </header>
  );
}
