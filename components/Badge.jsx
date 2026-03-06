"use client";
export default function Badge({ children }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 14px",
        background: "var(--color-primary-dim)",
        border: "1px solid rgba(232,197,71,0.3)",
        borderRadius: "var(--radius-pill)",
        fontSize: 12,
        fontWeight: 600,
        color: "var(--color-primary)",
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontFamily: "var(--font-body)",
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: "var(--color-primary)",
          position: "relative",
        }}
      >
        <span
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: "var(--color-primary)",
            animation: "pulse-ring 1.5s ease-out infinite",
          }}
        />
      </span>
      {children}
    </span>
  );
}
