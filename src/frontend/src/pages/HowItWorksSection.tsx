const STEPS = [
  {
    number: "01",
    title: "Understand Your Vision",
    description:
      "We begin with an intimate consultation — listening deeply to your story, your relationship, and the emotions you wish to evoke. No two conversations are ever the same.",
    detail: "Discovery call · Vision mapping · Budget alignment",
  },
  {
    number: "02",
    title: "Craft the Perfect Plan",
    description:
      "Our creative team designs a bespoke proposal tailored entirely around your narrative — selecting venues, styling, performers, and every considered detail.",
    detail: "Concept board · Vendor curation · Timeline design",
  },
  {
    number: "03",
    title: "Execute Flawlessly",
    description:
      "On the day, we are invisible architects. Our team manages every element from behind the curtain, so your guests experience only the magic — never the machinery.",
    detail: "Day-of coordination · Live troubleshooting · Backup plans",
  },
  {
    number: "04",
    title: "You Live the Moment",
    description:
      "All you have to do is be present. The script is ours. The memory is yours — raw, real, and yours to carry forever.",
    detail: "Photography coordination · Keepsake curation · Follow-up care",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      data-ocid="how-it-works.section"
      className="py-24 bg-muted/30"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-4 flex items-center justify-center gap-3">
            <span className="inline-block w-8 h-px bg-primary" />
            Our Process
            <span className="inline-block w-8 h-px bg-primary" />
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-4 text-balance">
            From First Spark to
            <br />
            Lasting Memory
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed">
            A seamless four-act process — designed so you feel guided, never
            overwhelmed.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical connector line */}
          <div className="hidden md:block absolute left-[3.25rem] top-12 bottom-12 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />

          <div className="space-y-8">
            {STEPS.map((step, idx) => (
              <div
                key={step.number}
                data-ocid={`how-it-works.step.${idx + 1}`}
                className="group flex gap-8 items-start"
              >
                {/* Step number */}
                <div className="flex-shrink-0 w-[6.5rem] flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-card border-2 border-primary/40 group-hover:border-primary group-hover:bg-primary/10 flex items-center justify-center shadow-luxury transition-smooth z-10">
                    <span className="font-display text-sm text-primary font-semibold">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 bg-card rounded-2xl p-7 shadow-luxury hover:shadow-luxury-hover transition-smooth border border-border/60 -mt-1">
                  <h3 className="font-display text-xl text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                    {step.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-primary text-xs">◆</span>
                    <span className="font-body text-xs text-muted-foreground/70 tracking-wide">
                      {step.detail}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
