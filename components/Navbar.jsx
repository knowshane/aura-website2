"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        .nav-links { display: flex; }
        .nav-cta   { display: flex; }
        .hamburger { display: none; }
        
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .nav-cta   { display: none; }
          .hamburger { display: flex; }
        }
      `}</style>

      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: 72,
          padding: "0 clamp(20px, 5vw, 64px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled ? "rgba(8,11,20,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid var(--color-border)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        {/* Logo */}
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 24,
            fontWeight: 700,
            color: "var(--color-text)",
            letterSpacing: "-0.02em",
          }}
        >
          Aura<span style={{ color: "var(--color-primary)" }}>.</span>
        </div>

        {/* Desktop Links */}
        <div className="nav-links" style={{ gap: 32, alignItems: "center" }}>
          {["Features", "Pricing", "About", "Blog"].map((link) => (
            <a
              key={link}
              href="#"
              style={{
                color: "var(--color-muted)",
                textDecoration: "none",
                fontSize: 14,
                fontWeight: 500,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--color-text)")}
              onMouseLeave={(e) =>
                (e.target.style.color = "var(--color-muted)")
              }
            >
              {link}
            </a>
          ))}
        </div>

        {/* Desktop Button */}
        <button
          className="nav-cta"
          style={{
            padding: "10px 24px",
            background: "var(--color-primary)",
            color: "#080B14",
            border: "none",
            borderRadius: "var(--radius-pill)",
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "var(--font-body)",
            letterSpacing: "0.04em",
            transition: "transform 0.15s, box-shadow 0.15s",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-1px)";
            e.target.style.boxShadow = "0 8px 24px rgba(232,197,71,0.3)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "none";
          }}
        >
          Get Started
        </button>

        {/* Hamburger Button — mobile only */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "2px solid var(--color-border)",
            borderRadius: "var(--radius-sm)",
            cursor: "pointer",
            color: "var(--color-text)",
            fontSize: 20,
            padding: "4px 10px",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: 72,
            left: 0,
            right: 0,
            zIndex: 99,
            background: "rgba(8,11,20,0.97)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid var(--color-border)",
            padding: "24px clamp(20px, 5vw, 64px)",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {["Features", "Pricing", "About", "Blog"].map((link) => (
            <a
              key={link}
              href="#"
              onClick={() => setMenuOpen(false)}
              style={{
                color: "var(--color-muted)",
                textDecoration: "none",
                fontSize: 16,
                fontWeight: 500,
              }}
            >
              {link}
            </a>
          ))}
          <button
            style={{
              padding: "12px 24px",
              background: "var(--color-primary)",
              color: "#080B14",
              border: "none",
              borderRadius: "var(--radius-pill)",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "var(--font-body)",
              width: "fit-content",
            }}
          >
            Get Started
          </button>
        </div>
      )}
    </>
  );
}
