import {
  Package,
  MapPin,
  Zap,
  BarChart3,
  IndianRupee,
  FileCheck,
} from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const features = [
  {
    icon: <Package size={24} />,
    title: "Shipment Management",
    description: "Track every load end-to-end with real-time status updates — from booking to delivery.",
  },
  {
    icon: <MapPin size={24} />,
    title: "Fleet Tracking",
    description: "Live GPS tracking with capacity meters so you always know where your fleet is.",
  },
  {
    icon: <Zap size={24} />,
    title: "Smart Dispatch",
    description: "Publish free spaces and get matched with the right loads or carriers instantly.",
  },
  {
    icon: <BarChart3 size={24} />,
    title: "Analytics Dashboard",
    description: "Revenue trends, route performance, and KPI insights at a glance.",
  },
  {
    icon: <IndianRupee size={24} />,
    title: "Dynamic Pricing",
    description: "AI-powered rate suggestions that keep you competitive and profitable.",
  },
  {
    icon: <FileCheck size={24} />,
    title: "ePOD & Invoicing",
    description: "Digital proof of delivery and automated billing — zero paperwork.",
  },
];

const FeaturesSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal(0.1);

  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 -z-10 bg-secondary/30" />
      <div className="container mx-auto px-4">
        <div
          ref={headerRef}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full mb-4">
            Features
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
            Everything you need to move freight{" "}
            <span className="gradient-text">smarter</span>
          </h2>
          <p className="text-muted-foreground">
            Spazigo replaces scattered tools with one integrated hub built for Indian logistics.
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`group glass-card rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ${gridVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: gridVisible ? `${i * 100}ms` : "0ms" }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
