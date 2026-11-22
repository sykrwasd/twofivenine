import Rich from "./Rich";

/** A small table; the first row is the header. Scrolls sideways on narrow screens instead of the page. */
export default function DataTable({ rows }: { rows: string[][] }) {
  const [head, ...body] = rows;
  const cell = "px-3 py-2";
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-surface-2">
          <tr>
            {head.map((h, i) => (
              <th key={i} className={`${cell} border-b border-line font-semibold whitespace-nowrap`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, i) => (
            <tr key={i} className="border-b border-line last:border-0">
              {r.map((c, j) => (
                <td key={j} className={`${cell} align-top ${j === 0 ? "font-medium" : "text-muted"}`}>
                  <Rich t={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
