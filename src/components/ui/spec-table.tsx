import type { Spec } from "@/lib/types";

export function SpecTable({
  specs,
  title,
}: {
  specs: Spec[];
  title?: string;
}) {
  return (
    <table className="spec-table">
      {title && <caption className="sr-only">{title}</caption>}
      <tbody>
        {specs.map((spec) => (
          <tr key={`${spec.label}-${spec.value}`}>
            <th scope="row">{spec.label}</th>
            <td>{spec.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
