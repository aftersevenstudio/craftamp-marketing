import Image from "next/image";

const FEATURES = [
  {
    icon: "✦",
    title: "AI-powered reports",
    description:
      "Automated monthly reports written by AI, delivered to your client's inbox.",
  },
  {
    icon: "◎",
    title: "Local opportunity insights",
    description:
      "Surface local SEO gaps and competitor opportunities your clients can act on.",
  },
  {
    icon: "⬡",
    title: "White-label ready",
    description: "Your brand, your clients. Built for agencies to run as their own.",
  },
];

export default function MarketingPage() {
  return (
    <div
      style={{ background: "#0f0f0f", color: "#F8F8F7" }}
      className="min-h-screen antialiased"
    >
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <Image
          src="/images/craftamp-dark.svg"
          alt="Craftamp"
          width={180}
          height={37}
          priority
          className="mb-10 h-8 w-auto"
        />

        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] max-w-3xl"
          style={{ color: "#F8F8F7" }}
        >
          The client portal for agencies that care about craft.
        </h1>

        <p
          className="mt-6 text-base sm:text-lg max-w-xl leading-relaxed"
          style={{ color: "#A0A09E" }}
        >
          Give your clients a branded home for reports, insights, and local
          opportunities - generated automatically every month.
        </p>

        <a
          href="mailto:hello@craftamp.com?subject=Craftamp%20Early%20Access"
          className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-colors bg-[#5046E4] text-white hover:bg-[#4038c7]"
        >
          Request early access
        </a>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl p-6"
              style={{
                background: "#1F1F1E",
                border: "1px solid #2E2E2C",
              }}
            >
              <div
                className="text-2xl mb-4 w-10 h-10 flex items-center justify-center rounded-lg"
                style={{ background: "rgba(80,70,228,0.15)", color: "#7c78ee" }}
              >
                {feature.icon}
              </div>
              <h3
                className="text-sm font-semibold mb-2"
                style={{ color: "#F8F8F7" }}
              >
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#A0A09E" }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="px-6 py-6" style={{ borderTop: "1px solid #2E2E2C" }}>
        <div
          className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ color: "#A0A09E" }}
        >
          <span className="font-semibold tracking-tight">craftamp</span>
          <span>Marketing website</span>
          <span>A product by After Seven Studio</span>
        </div>
      </footer>
    </div>
  );
}
