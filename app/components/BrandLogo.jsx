'use client';
import {useState} from 'react';
export default function BrandLogo({ dark = false, className = "h-12" }) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <svg
        viewBox="0 0 48 48"
        className={className}
        role="img"
        aria-label="Dhiman Enterprises"
        fill="none"
        stroke={dark ? "#fff" : "#171717"}
        strokeWidth="3"
      >
        <path d="M8 8h9c22 0 22 32 0 32H8z" />
        <path d="M42 10H25v14h13M25 24v14h17" />
      </svg>
    );
  return (
    <img
      src="/logo.png"
      alt="Dhiman Enterprises"
      onError={() => setFailed(true)}
      className={`${className} w-auto ${dark ? "brightness-0 invert" : "mix-blend-multiply"}`}
    />
  );
}
