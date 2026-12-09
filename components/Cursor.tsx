"use client";

import { useEffect, useState } from "react";

export default function Cursor() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <div
      className="fixed w-5 h-5 rounded-full bg-cyan-400/40 pointer-events-none z-[9999] blur-sm transition-transform duration-75"
      style={{
        left: position.x - 10,
        top: position.y - 10,
      }}
    />
  );
}