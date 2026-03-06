import Badge from "./Badge";
import PricingCard from "./PricingCard";

const plans = [
  {
    plan: "Starter",
    price: "Free",
    features: [
      "Up to 3 Figma files",
      "Token extraction",
      "Basic component export",
      "Community support",
    ],
  },
  {
    plan: "Pro",
    price: "$29",
    featured: true,
    features: [
      "Unlimited files",
      "Live sync",
      "All component types",
      "Responsive breakpoints",
      "Priority support",
    ],
  },
  {
    plan: "Team",
    price: "$79",
    features: [
      "Everything in Pro",
      "5 team members",
      "Shared token libraries",
      "API access",
      "Dedicated support",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      style={{
        padding: "80px clamp(20px, 5vw, 64px)",
        maxWidth: 1100,
        margin: "0 auto",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
          animation: "fadeUp 0.6s ease both",
        }}
      >
        <Badge>Pricing</Badge>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(36px, 4vw, 56px)",
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          Simple, honest pricing
        </h2>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20,
        }}
      >
        {plans.map((p, i) => (
          <PricingCard key={i} {...p} delay={`${0.1 + i * 0.1}s`} />
        ))}
      </div>
    </section>
  );
}
