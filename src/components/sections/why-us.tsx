import { SectionHeading } from "@/components/ui/section-heading";
import { home } from "@/content/copy";

export function WhyUs() {
  return (
    <section className="section">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={home.why.eyebrow}
            title={home.why.heading}
            lede={home.why.lede}
          />
        </div>

        <div className="lg:col-span-7">
          <div className="grid gap-px bg-line sm:grid-cols-2">
            {home.why.items.map((item, index) => (
              <div
                key={item.title}
                className="group relative bg-bg p-6 transition-colors duration-300 hover:bg-panel-raised sm:p-8"
                data-reveal
                style={{
                  ["--reveal-delay" as string]: `${index * 70}ms`,
                }}
              >
                <span className="kicker-number">0{index + 1}</span>
                <h3 className="mt-5 text-lg font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
                <span className="absolute bottom-0 left-0 h-px w-0 bg-orange transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
