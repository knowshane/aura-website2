"use client";
import { useState } from "react";

export default function SocialProof() {
  const [hovered, setHovered] = useState(false);
  const colors = ["#E8C547", "#F5A623", "#E8C547", "#F5A623"];
  const offsets = [-36, -12, 12, 36];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        marginTop: 16,
        animation: "fadeUp 0.6s ease both",
        animationDelay: "0.55s",
      }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: "flex",
          alignItems: "center",
          position: "relative",
          width: hovered ? 140 : 76,
          height: 36,
          cursor: "pointer",
          transition: "width 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        {colors.map((c, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: hovered
                ? `calc(50% + ${offsets[i]}px - 14px)`
                : `${i * 20}px`,
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: c,
              border: "2px solid var(--color-bg)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
              fontWeight: 700,
              color: "#080B14",
              transition: `left 0.4s cubic-bezier(0.34,1.56,0.64,1) ${i * 40}ms,
                         transform 0.3s ease ${i * 40}ms, box-shadow 0.3s ease`,
              transform: hovered
                ? "translateY(-3px) scale(1.12)"
                : "translateY(0) scale(1)",
              boxShadow: hovered ? `0 6px 18px ${c}55` : "none",
              zIndex: hovered ? i : 4 - i,
            }}
          >
            {String.fromCharCode(65 + i)}
          </div>
        ))}
      </div>
      <p
        style={{
          fontSize: 13,
          color: "var(--color-muted)",
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ color: "var(--color-text)", fontWeight: 600 }}>
          2,400+
        </span>{" "}
        designers already building
      </p>
    </div>
  );
}
