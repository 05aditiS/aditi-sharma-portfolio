import React, { useEffect, useState } from "react";

export const CursorGlow = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable cursor glow for devices with a fine pointer (like a mouse)
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener("pointermove", handleMouseMove);
    return () => {
      window.removeEventListener("pointermove", handleMouseMove);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "350px",
        height: "350px",
        background: "radial-gradient(circle, rgba(167, 139, 250, 0.12) 0%, rgba(96, 165, 250, 0) 70%)",
        borderRadius: "50%",
        transform: `translate(${position.x - 175}px, ${position.y - 175}px)`,
        pointerEvents: "none",
        zIndex: 9998,
        mixBlendMode: "screen",
        transition: "transform 0.15s cubic-bezier(0.1, 0.8, 0.3, 1)",
      }}
    />
  );
};
