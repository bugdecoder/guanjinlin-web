import { PageHeader } from "@/components/ui/page-header";

interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: readonly { heading: string; body: string }[];
}

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={doc.title} lede={doc.intro} />
      <section className="section">
        <div className="shell max-w-3xl">
          <p className="label">{doc.updated}</p>
          <div className="mt-8 space-y-9">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-medium text-ink">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
