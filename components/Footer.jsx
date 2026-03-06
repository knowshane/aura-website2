"use client";
export default function Footer() {
  return (
    <footer
      style={{
        padding: "48px clamp(20px, 5vw, 64px)",
        borderTop: "1px solid var(--color-border)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        maxWidth: 1200,
        margin: "0 auto",
        flexWrap: "wrap",
        gap: 16,
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 20,
          fontWeight: 700,
        }}
      >
        Aura<span style={{ color: "var(--color-primary)" }}>.</span>
      </div>
      <p style={{ fontSize: 13, color: "var(--color-muted)" }}>
        © 2025 Aura. Figma → React, perfectly.
      </p>
      <div style={{ display: "flex", gap: 24 }}>
        {["Twitter", "GitHub", "Discord"].map((s) => (
          <a
            key={s}
            href="#"
            style={{
              fontSize: 13,
              color: "var(--color-muted)",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "var(--color-text)")}
            onMouseLeave={(e) => (e.target.style.color = "var(--color-muted)")}
          >
            {s}
          </a>
        ))}
      </div>
    </footer>
  );
}
