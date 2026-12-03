import { CountUp } from "@/components/ui/count-up";
import { home } from "@/content/copy";

export function StatsBar() {
  return (
    <section className="border-b border-line bg-panel/30">
      <div className="shell py-10 lg:py-12">
        <p className="label">{home.stats.heading}</p>
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {home.stats.items.map((item) => (
            <div key={item.label}>
              <p className="font-mono text-3xl leading-none text-ink sm:text-4xl">
                {"display" in item && item.display ? (
                  item.display
                ) : (
                  <CountUp
                    value={"value" in item ? (item.value ?? 0) : 0}
                    suffix={"suffix" in item ? (item.suffix ?? "") : ""}
                  />
                )}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
