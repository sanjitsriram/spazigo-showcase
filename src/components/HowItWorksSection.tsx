import { Upload, Handshake, BadgeCheck } from "lucide-react";

const steps = [
  {
    icon: <Upload size={28} />,
    title: "Post Your Load",
    description:
      "List your shipment or publish available truck space in seconds — no middlemen needed.",
  },
  {
    icon: <Handshake size={28} />,
    title: "Get Matched",
    description:
      "Our smart engine connects you with verified carriers or shippers based on route, price, and rating.",
  },
  {
    icon: <BadgeCheck size={28} />,
    title: "Track & Get Paid",
    description:
      "Monitor your load in real time, collect ePOD, and get paid — all within the platform.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full mb-4">
            How It Works
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
            Three steps to{" "}
            <span className="gradient-text">hassle-free freight</span>
          </h2>
          <p className="text-muted-foreground">
            Whether you're a shipper, transporter, or fleet owner — Spazigo gets you moving fast.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[16.5%] right-[16.5%] h-0.5 bg-border" />

          {steps.map((step, i) => (
            <div key={step.title} className="relative text-center group">
              {/* Step number circle */}
              <div className="relative mx-auto w-16 h-16 rounded-full gradient-btn flex items-center justify-center text-primary-foreground mb-6 z-10 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              {/* Step number badge */}
              <div className="absolute top-0 right-[calc(50%-40px)] w-6 h-6 rounded-full bg-foreground text-background text-xs font-bold flex items-center justify-center z-20">
                {i + 1}
              </div>
              <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
