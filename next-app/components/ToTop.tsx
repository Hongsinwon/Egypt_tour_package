"use client";

import { useEffect, useState } from "react";

export default function ToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const toggle = () => setShow(scrollY > 600);
    toggle();
    addEventListener("scroll", toggle, { passive: true });
    return () => removeEventListener("scroll", toggle);
  }, []);

  return (
    <button
      type="button"
      className={show ? "to-top show" : "to-top"}
      aria-label="맨 위로 이동"
      onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>
      <span>TOP</span>
    </button>
  );
}
