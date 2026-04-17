import { useLayoutContext } from "@/components/Layout";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const { openModal } = useLayoutContext();

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      data-ocid="hero.section"
      className="relative min-h-[92vh] flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-celebration.dim_1400x800.jpg"
          alt="Unscripted celebration moment in Bangalore"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
      </div>

      {/* Decorative petal accent */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-16 right-8 w-72 h-72 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute bottom-24 right-24 w-48 h-48 rounded-full bg-accent/10 blur-2xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8 py-24">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <p className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-primary" />
            Bangalore's Premier Event Studio
          </p>

          {/* Headline */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-foreground leading-[1.05] mb-6 text-balance">
            We handle the script
            <br />
            <em className="text-primary italic font-light">so you can live</em>
            <br />
            the moment.
          </h1>

          {/* Subheadline */}
          <p className="font-body text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl">
            Curating bespoke celebrations and unforgettable surprises across
            Bangalore — where meticulous planning meets the magic of the
            unexpected.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              data-ocid="hero.plan_surprise.primary_button"
              onClick={openModal}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-accent font-body tracking-wider rounded-full px-8 py-3 text-base shadow-luxury hover:shadow-luxury-hover transition-smooth"
            >
              Plan Your Surprise ✦
            </Button>
            <Button
              data-ocid="hero.discover_more.secondary_button"
              onClick={scrollToAbout}
              variant="outline"
              size="lg"
              className="border-primary/40 text-foreground hover:bg-primary/5 hover:border-primary font-body tracking-wider rounded-full px-8 py-3 text-base transition-smooth"
            >
              Discover Our Story
            </Button>
          </div>

          {/* Trust markers */}
          <div className="flex flex-wrap gap-6 mt-14 pt-8 border-t border-border/40">
            {[
              { stat: "200+", label: "Surprises Curated" },
              { stat: "4.9★", label: "Client Rating" },
              { stat: "5 yrs", label: "In Bangalore" },
            ].map(({ stat, label }) => (
              <div key={label} className="flex flex-col">
                <span className="font-display text-2xl text-foreground">
                  {stat}
                </span>
                <span className="font-body text-xs text-muted-foreground tracking-wide">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
