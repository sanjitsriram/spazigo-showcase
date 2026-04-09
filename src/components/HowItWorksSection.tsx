import { Upload, Handshake, BadgeCheck } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const steps = [
  {
    icon: <Upload size={28} />,
    title: "Post Your Load",
    description: "List your shipment or publish available truck space in seconds — no middlemen needed.",
  },
  {
    icon: <Handshake size={28} />,
    title: "Get Matched",
    description: "Our smart engine connects you with verified carriers or shippers based on route, price, and rating.",
  },
  {
    icon: <BadgeCheck size={28} />,
    title: "Track & Get Paid",
    description: "Monitor your load in real time, collect ePOD, and get paid — all within the platform.",
  },
];

const HowItWorksSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: stepsRef, isVisible: stepsVisible } = useScrollReveal(0.1);

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full mb-4">
            How It Works
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
            Three steps to <span className="gradient-text">hassle-free freight</span>
          </h2>
          <p className="text-muted-foreground">
            Whether you're a shipper, transporter, or fleet owner — Spazigo gets you moving fast.
          </p>
        </div>

        <div ref={stepsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
          <div
            className={`hidden md:block absolute top-16 left-[16.5%] right-[16.5%] h-0.5 bg-border transition-all duration-1000 origin-left ${stepsVisible ? "scale-x-100" : "scale-x-0"}`}
          />

          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`relative text-center group transition-all duration-600 ${stepsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: stepsVisible ? `${i * 200}ms` : "0ms" }}
            >
              <div className="relative mx-auto w-16 h-16 rounded-full gradient-btn flex items-center justify-center text-primary-foreground mb-6 z-10 group-hover:scale-110 transition-transform">
                {step.icon}
              </div>
              <div className="absolute top-0 right-[calc(50%-40px)] w-6 h-6 rounded-full bg-foreground text-background text-xs font-bold flex items-center justify-center z-20">
                {i + 1}
              </div>
              <h3 className="font-heading font-semibold text-xl text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
