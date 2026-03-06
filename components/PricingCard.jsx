"use client";
import { useState } from "react";

export default function PricingCard({
  plan,
  price,
  features,
  featured,
  delay,
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: 36,
        background: featured
          ? "linear-gradient(135deg, rgba(232,197,71,0.1), rgba(232,197,71,0.03))"
          : "var(--color-card-bg)",
        borderRadius: "var(--radius-lg)",
        border: `1px solid ${featured ? "rgba(232,197,71,0.35)" : "var(--color-border)"}`,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        animation: "fadeUp 0.6s ease both",
        animationDelay: delay,
        transform: hovered || featured ? "translateY(-4px)" : "translateY(0)",
        boxShadow: featured ? "0 20px 60px rgba(232,197,71,0.1)" : "none",
      }}
    >
      {featured && (
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            padding: "4px 12px",
            background: "var(--color-primary)",
            borderRadius: "var(--radius-pill)",
            fontSize: 10,
            fontWeight: 700,
            color: "#080B14",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Popular
        </div>
      )}
      <p
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: featured ? "var(--color-primary)" : "var(--color-muted)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: 8,
        }}
      >
        {plan}
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 4,
          marginBottom: 4,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1,
            color: "var(--color-text)",
          }}
        >
          {price}
        </span>
        {price !== "Free" && (
          <span
            style={{
              fontSize: 14,
              color: "var(--color-muted)",
              marginBottom: 8,
            }}
          >
            /mo
          </span>
        )}
      </div>
      <div
        style={{
          height: 1,
          background: "var(--color-border)",
          margin: "16px 0",
        }}
      />
      <div
        style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}
      >
        {features.map((f, i) => (
          <div
            key={i}
            style={{ display: "flex", gap: 10, alignItems: "flex-start" }}
          >
            <span
              style={{
                color: "var(--color-primary)",
                fontSize: 14,
                marginTop: 1,
              }}
            >
              ✓
            </span>
            <span
              style={{
                fontSize: 14,
                color: "var(--color-muted)",
                lineHeight: 1.4,
              }}
            >
              {f}
            </span>
          </div>
        ))}
      </div>
      <button
        style={{
          marginTop: 24,
          padding: "14px 24px",
          background: featured ? "var(--color-primary)" : "transparent",
          color: featured ? "#080B14" : "var(--color-text)",
          border: featured ? "none" : "1px solid var(--color-border)",
          borderRadius: "var(--radius-pill)",
          fontSize: 14,
          fontWeight: 700,
          cursor: "pointer",
          fontFamily: "var(--font-body)",
          transition: "all 0.2s",
          width: "100%",
        }}
      >
        {plan === "Starter" ? "Start Free" : "Get Started"}
      </button>
    </div>
  );
}
