import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Truck, Package, Users } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm font-medium text-primary mb-8 opacity-0 animate-fade-in">
            <Package size={14} />
            India's Smartest Freight Platform
          </div>

          {/* Headline */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight text-foreground mb-6 opacity-0 animate-fade-in-delay-1">
            Smart Freight,{" "}
            <span className="gradient-text">Simplified.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in-delay-2">
            Manage shipments, track fleets, match loads to carriers, and grow your logistics business — all from one powerful platform.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 opacity-0 animate-fade-in-delay-3">
            <Button size="lg" className="gradient-btn border-0 rounded-full px-8 text-base h-12">
              Start Free <ArrowRight size={18} />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 text-base h-12 border-border hover:bg-secondary"
            >
              <Play size={16} className="mr-1" /> Watch Demo
            </Button>
          </div>

          {/* Floating Stats */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 opacity-0 animate-fade-in-delay-4">
            <StatBadge icon={<Truck size={18} />} value="500+" label="Carriers" delay={0} />
            <StatBadge icon={<Package size={18} />} value="10K+" label="Loads Delivered" delay={1} />
            <StatBadge icon={<Users size={18} />} value="2K+" label="Active Users" delay={2} />
          </div>
        </div>
      </div>
    </section>
  );
};

const StatBadge = ({
  icon,
  value,
  label,
  delay,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  delay: number;
}) => (
  <div
    className={`glass-card rounded-2xl px-5 py-3 flex items-center gap-3 ${delay === 1 ? "animate-float-delayed" : "animate-float"}`}
  >
    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
      {icon}
    </div>
    <div className="text-left">
      <div className="font-heading font-bold text-foreground text-lg leading-tight">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  </div>
);

export default HeroSection;
