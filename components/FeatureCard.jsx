"use client";
import { useState } from "react";

export default function FeatureCard({ icon, title, description, delay }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: 28,
        background: hovered ? "rgba(232,197,71,0.04)" : "var(--color-card-bg)",
        borderRadius: "var(--radius-lg)",
        border: `1px solid ${hovered ? "rgba(232,197,71,0.2)" : "var(--color-border)"}`,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        transition: "all 0.25s ease",
        cursor: "default",
        animation: "fadeUp 0.6s ease both",
        animationDelay: delay,
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: "var(--radius-md)",
          background: "var(--color-primary-dim)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
        }}
      >
        {icon}
      </div>
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 22,
          fontWeight: 600,
          lineHeight: 1.2,
          color: "var(--color-text)",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: 14,
          lineHeight: 1.65,
          color: "var(--color-muted)",
        }}
      >
        {description}
      </p>
    </div>
  );
}
