import type { pricing } from "@/content/en/pricing";

type Compare = (typeof pricing)["compare"];
const offerKeys = ["project", "institute", "platform"] as const;

/** Four columns from 768px. Below that each row is a block, with the offer name beside each value. */
export function CompareTable({ caption, feature, columns, rows }: Pick<Compare, "caption" | "feature" | "columns" | "rows">) {
  return (
    <table className="compare-table" role="table">
      <caption className="visually-hidden">{caption}</caption>
      <thead className="compare-head" role="rowgroup">
        <tr role="row">
          <th className="compare-column" role="columnheader" scope="col">
            <span className="visually-hidden">{feature}</span>
          </th>
          {offerKeys.map((key) => (
            <th className="compare-column" role="columnheader" scope="col" key={key}>
              {columns[key].name}
              <span className="visually-hidden">, </span>
              <span className="compare-price">{columns[key].price}</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="compare-body" role="rowgroup">
        {rows.map((row) => (
          <tr className="compare-row" role="row" key={row.label}>
            <th className="compare-label" role="rowheader" scope="row">
              {row.label}
            </th>
            {offerKeys.map((key) => (
              <td className="compare-cell" role="cell" key={key}>
                <span className="compare-offer">{columns[key].name}</span>
                <span>{row[key]}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
