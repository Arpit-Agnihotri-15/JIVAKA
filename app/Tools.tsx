"use client";
import { useState, useEffect } from "react";
export default function Tools() {
  const [large, toggle] = useState(false);
  useEffect(() => {
    try {
      toggle(localStorage.getItem("large") === "yes");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("large", large);
  }, [large]);
  return (
    <button
      className="size"
      aria-pressed={large}
      onClick={() => {
        toggle(!large);
        try {
          localStorage.setItem("large", large ? "no" : "yes");
        } catch {}
      }}
    >
      {large ? "Standard text" : "Large text"}
    </button>
  );
}
