"use client";
import Badge from "./Badge";
import SocialProof from "./SocialProof";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "160px clamp(20px, 5vw, 64px) 80px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        position: "relative",
        gap: 24,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(232,197,71,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{ animation: "fadeUp 0.6s ease both", animationDelay: "0.1s" }}
      >
        <Badge>Now in Public Beta</Badge>
      </div>
      <h1
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(48px, 7vw, 96px)",
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          maxWidth: 780,
          color: "var(--color-text)",
          animation: "fadeUp 0.6s ease both",
          animationDelay: "0.2s",
        }}
      >
        Design Systems
        <br />
        <span
          style={{
            background:
              "linear-gradient(90deg, var(--color-primary), #F5A623, var(--color-primary))",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "shimmer 3s linear infinite",
            display: "inline-block",
          }}
        >
          Built Different
        </span>
      </h1>
      <p
        style={{
          fontSize: 18,
          fontWeight: 400,
          lineHeight: 1.7,
          color: "var(--color-muted)",
          maxWidth: 520,
          animation: "fadeUp 0.6s ease both",
          animationDelay: "0.35s",
        }}
      >
        Transform your Figma designs into production-ready React code. Every
        token, every component, pixel-perfect.
      </p>
      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 8,
          animation: "fadeUp 0.6s ease both",
          animationDelay: "0.45s",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <button
          style={{
            padding: "16px 36px",
            background: "var(--color-primary)",
            color: "#080B14",
            border: "none",
            borderRadius: "var(--radius-pill)",
            fontSize: 15,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "var(--font-body)",
            letterSpacing: "0.02em",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
        >
          Start Free Trial
        </button>
        <button
          style={{
            padding: "16px 36px",
            background: "transparent",
            color: "var(--color-text)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-pill)",
            fontSize: 15,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "var(--font-body)",
            transition: "border-color 0.2s, background 0.2s",
          }}
        >
          Watch Demo →
        </button>
      </div>
      <SocialProof />
    </section>
  );
}
