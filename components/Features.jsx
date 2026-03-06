import Badge from "./Badge";
import FeatureCard from "./FeatureCard";

const features = [
  {
    icon: "⬡",
    title: "Token Extraction",
    description:
      "Pull every color, font, spacing value from Figma automatically.",
  },
  {
    icon: "◈",
    title: "Component Mapping",
    description: "Every Figma frame becomes a React component.",
  },
  {
    icon: "⟡",
    title: "Pixel-Perfect Output",
    description: "Zero deviation from the design. Every shadow, every radius.",
  },
  {
    icon: "◎",
    title: "Responsive Breakpoints",
    description: "Multiple Figma frames automatically become CSS breakpoints.",
  },
  {
    icon: "⬡",
    title: "Asset Pipeline",
    description:
      "SVGs, PNGs, and icons are extracted and imported automatically.",
  },
  {
    icon: "◈",
    title: "Live Sync",
    description:
      "Connect your Figma file and push updates directly to your codebase.",
  },
];

export default function Features() {
  return (
    <section
      style={{
        padding: "80px clamp(20px, 5vw, 64px)",
        maxWidth: 1200,
        margin: "0 auto",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          animation: "fadeUp 0.6s ease both",
        }}
      >
        <Badge>Features</Badge>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(36px, 4vw, 56px)",
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          Everything you need
        </h2>
        <p
          style={{
            fontSize: 16,
            color: "var(--color-muted)",
            maxWidth: 440,
            lineHeight: 1.6,
          }}
        >
          The complete Figma-to-React pipeline.
        </p>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 20,
        }}
      >
        {features.map((f, i) => (
          <FeatureCard key={i} {...f} delay={`${0.1 + i * 0.08}s`} />
        ))}
      </div>
    </section>
  );
}
