"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  /** When provided, a real <a> (next/link) is rendered: crawlable, middle-click and Ctrl+click work. */
  href?: string;
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  type = "button",
  href
}: MagneticButtonProps) {
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    setOffset({ x, y });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: "transform 0.18s ease-out"
  };

  if (href) {
    return (
      <Link
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={style}
        className={className}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={style}
      className={className}
    >
      {children}
    </button>
  );
}
