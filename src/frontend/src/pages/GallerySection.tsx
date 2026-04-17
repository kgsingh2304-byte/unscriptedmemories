import { useLayoutContext } from "@/components/Layout";
import { Button } from "@/components/ui/button";

const TESTIMONIALS = [
  {
    quote:
      "I had no words when the flash mob started. Watching my husband's face — that pure, unscripted shock — I realised this team had not just planned an event, they had captured a feeling I'd been searching for years to give him.",
    author: "Priya Mehta",
    role: "Client · Anniversary Surprise",
    initials: "PM",
  },
  {
    quote:
      "The dinner they curated was unlike anything I'd experienced. Every detail — from the lighting to the final dessert — felt like it had been whispered to them by someone who knows us intimately. Absolute magic.",
    author: "Rohan & Ananya Sharma",
    role: "Clients · Private Dining",
    initials: "RS",
  },
  {
    quote:
      "My parents' 30th anniversary surprise left the entire family in tears — happy ones. UnscriptedMemories didn't just plan the evening; they created a memory that will sit at the centre of our family story forever.",
    author: "Kavya Nair",
    role: "Client · Milestone Celebration",
    initials: "KN",
  },
];

export default function GallerySection() {
  const { openModal } = useLayoutContext();

  return (
    <section
      id="gallery"
      data-ocid="gallery.section"
      className="py-24 bg-background"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-4 flex items-center justify-center gap-3">
            <span className="inline-block w-8 h-px bg-primary" />
            Stories & Moments
            <span className="inline-block w-8 h-px bg-primary" />
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-4 text-balance">
            Words from Those
            <br />
            Who Lived the Moment
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed">
            Every testimonial is a moment preserved — shared with permission,
            held with reverence.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.author}
              data-ocid={`gallery.testimonial.${idx + 1}`}
              className="bg-card rounded-2xl p-8 shadow-luxury hover:shadow-luxury-hover transition-smooth border border-border/60 flex flex-col"
            >
              <div className="text-primary text-3xl font-display mb-5 opacity-40">
                "
              </div>
              <blockquote className="font-body text-sm text-muted-foreground leading-relaxed flex-1 mb-6 italic">
                {t.quote}
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0">
                  <span className="font-display text-xs text-primary">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className="font-body text-sm text-foreground font-medium">
                    {t.author}
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery mosaic */}
        <div className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              {
                id: "celebration",
                src: "/assets/generated/hero-celebration.dim_1400x800.jpg",
                alt: "Joyful celebration moment",
                span: "md:col-span-2 md:row-span-2",
              },
              {
                id: "surprise",
                src: "/assets/generated/service-surprise.dim_600x400.jpg",
                alt: "Romantic surprise proposal",
                span: "",
              },
              {
                id: "dining",
                src: "/assets/generated/service-dining.dim_600x400.jpg",
                alt: "Curated intimate dining",
                span: "",
              },
              {
                id: "atmospheric",
                src: "/assets/generated/service-atmospheric.dim_600x400.jpg",
                alt: "Atmospheric event decor",
                span: "",
              },
              {
                id: "choreography",
                src: "/assets/generated/service-choreography.dim_600x400.jpg",
                alt: "Choreography performance",
                span: "",
              },
            ].map(({ id, src, alt, span }, idx) => (
              <div
                key={id}
                data-ocid={`gallery.image.${idx + 1}`}
                className={`${span} relative overflow-hidden rounded-xl aspect-square group`}
              >
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-smooth rounded-xl" />
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div
          id="contact"
          className="relative bg-card rounded-3xl p-12 md:p-16 text-center shadow-luxury border border-border/60 overflow-hidden"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-primary/8 blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-accent/8 blur-3xl translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="relative z-10 max-w-xl mx-auto">
            <p className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-4">
              Ready to Begin?
            </p>
            <h3 className="font-display text-3xl md:text-4xl text-foreground leading-tight mb-4 text-balance">
              Every Extraordinary Memory Starts with a Single Conversation.
            </h3>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Tell us about the moment you want to create — we'll handle
              everything else. Discreet, bespoke, and entirely yours.
            </p>
            <Button
              data-ocid="contact.plan_surprise.primary_button"
              onClick={openModal}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-accent font-body tracking-wider rounded-full px-10 py-3 text-base shadow-luxury hover:shadow-luxury-hover transition-smooth"
            >
              Plan Your Surprise ✦
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
