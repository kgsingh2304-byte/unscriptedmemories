import { useLayoutContext } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const SERVICES = [
  {
    id: "signature-surprise",
    image: "/assets/generated/service-surprise.dim_600x400.jpg",
    badge: "Most Requested",
    title: "The Signature Surprise",
    description:
      "Orchestrated surprise events that steal breath and steal hearts. From intimate proposals to grand gestures — we choreograph every element so the magic unfolds perfectly.",
    highlights: [
      "Proposal experiences",
      "Milestone birthdays",
      "Anniversary surprises",
    ],
  },
  {
    id: "curated-dining",
    image: "/assets/generated/service-dining.dim_600x400.jpg",
    badge: "For Connoisseurs",
    title: "Curated Dining Experiences",
    description:
      "Bespoke private dining with handpicked cuisine, carefully considered ambience, and the kind of attention to detail that elevates a meal into a memory.",
    highlights: [
      "Private chef arrangements",
      "Exclusive venues",
      "Custom menus",
    ],
  },
  {
    id: "atmospheric-event",
    image: "/assets/generated/service-atmospheric.dim_600x400.jpg",
    badge: "Transform Any Space",
    title: "Atmospheric Events",
    description:
      "We reimagine spaces entirely — designing immersive environments of light, florals, and scent that transport your guests into a world crafted just for them.",
    highlights: ["Floral installations", "Lighting design", "Themed decor"],
  },
  {
    id: "choreography-entertainment",
    image: "/assets/generated/service-choreography.dim_600x400.jpg",
    badge: "Showstopping",
    title: "Choreography & Entertainment",
    description:
      "From surprise flash mobs to classical dance tributes, we cast and direct professional performers who turn your celebration into an unforgettable performance.",
    highlights: [
      "Flash mob surprises",
      "Classical performances",
      "Live acts & bands",
    ],
  },
];

export default function ServicesSection() {
  const { openModal } = useLayoutContext();

  return (
    <section
      id="services"
      data-ocid="services.section"
      className="py-24 bg-background"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-4 flex items-center justify-center gap-3">
            <span className="inline-block w-8 h-px bg-primary" />
            What We Create
            <span className="inline-block w-8 h-px bg-primary" />
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-4 text-balance">
            Experiences Crafted
            <br />
            for the Irreplaceable
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed">
            Four ways we transform ordinary occasions into the stories you'll
            tell for a lifetime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              data-ocid={`services.item.${idx + 1}`}
              className="group bg-card rounded-2xl overflow-hidden shadow-luxury hover:shadow-luxury-hover transition-smooth border border-border/60"
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary/90 text-primary-foreground text-xs font-body tracking-wide border-0 rounded-full px-3">
                    {service.badge}
                  </Badge>
                </div>
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 font-body text-xs text-muted-foreground"
                    >
                      <span className="text-primary text-xs">◆</span>
                      {h}
                    </li>
                  ))}
                </ul>
                <Button
                  data-ocid={`services.item.${idx + 1}.cta.button`}
                  variant="outline"
                  size="sm"
                  onClick={openModal}
                  className="border-primary/40 text-foreground hover:bg-primary/5 hover:border-primary font-body tracking-wide rounded-full transition-smooth"
                >
                  Enquire Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
