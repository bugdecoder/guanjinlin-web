import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/copy";

export function Process() {
  return (
    <section className="section border-y border-line bg-panel/20">
      <div className="shell">
        <SectionHeading
          eyebrow={home.process.eyebrow}
          title={home.process.heading}
          lede={home.process.lede}
          className="max-w-2xl"
        />

        <div className="mt-12 grid gap-px bg-line md:grid-cols-2 xl:grid-cols-4">
          {home.process.steps.map((step, index) => (
            <div
              key={step.title}
              className="group relative bg-bg p-6 transition-colors duration-300 hover:bg-panel-raised sm:p-8"
              data-reveal
              style={{
                ["--reveal-delay" as string]: `${index * 70}ms`,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl text-line-strong transition-colors duration-300 group-hover:text-orange">
                  0{index + 1}
                </span>
                <span className="h-px w-10 bg-line transition-colors duration-300 group-hover:bg-orange" />
              </div>
              <h3 className="mt-10 text-lg font-medium text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
