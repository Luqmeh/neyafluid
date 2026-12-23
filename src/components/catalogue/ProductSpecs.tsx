import type { SpecSection, VariantTable } from "@/lib/product-specs";

export function ProductSpecs({
  highlights,
  specs,
  variantTable,
}: {
  highlights: string[];
  specs: SpecSection | null;
  variantTable: VariantTable | null;
}) {
  if (highlights.length === 0 && !specs && !variantTable) return null;

  return (
    <div className="mt-8 space-y-8">
      {highlights.length > 0 ? (
        <section>
          <h2 className="text-base font-semibold">Points clés</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {specs ? (
        <section>
          <h2 className="text-base font-semibold">{specs.title}</h2>
          {specs.rows.length > 0 ? (
            <dl className="mt-3 divide-y divide-line border-y border-line">
              {specs.rows.map((row) => (
                <div key={`${row.label}-${row.value}`} className="grid gap-1 py-2.5 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-6">
                  <dt className="text-sm font-medium">{row.label}</dt>
                  <dd className="text-sm leading-relaxed text-muted">{row.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {specs.notes.length > 0 ? (
            <ul className="mt-3 space-y-1 text-sm leading-relaxed text-muted">
              {specs.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      {variantTable ? (
        <section>
          <h2 className="text-base font-semibold">Variantes</h2>
          <div className="mt-3 overflow-x-auto border border-line">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-well text-xs tracking-wide text-muted uppercase">
                <tr>
                  {variantTable.columns.map((column) => (
                    <th key={column} className="px-3 py-2 font-semibold whitespace-nowrap">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {variantTable.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-t border-line">
                    {row.map((cell, cellIndex) => (
                      <td key={`${rowIndex}-${cellIndex}`} className="px-3 py-2 whitespace-nowrap text-muted">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
    </div>
  );
}
