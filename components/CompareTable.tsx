import type { pricing } from "@/content/en/pricing";

type Compare = (typeof pricing)["compare"];
type CompareProps = Pick<Compare, "caption" | "feature" | "columns" | "rows">;
const offerKeys = ["project", "institute", "platform"] as const;

/** From 768px and on paper: one table with four columns. */
function WideTable({ caption, feature, columns, rows }: CompareProps) {
  return (
    <table className="compare-table">
      <caption className="visually-hidden">{caption}</caption>
      <thead className="compare-head">
        <tr>
          <th className="compare-column" scope="col">
            <span className="visually-hidden">{feature}</span>
          </th>
          {offerKeys.map((key) => (
            <th className="compare-column" scope="col" key={key}>
              {columns[key].name}
              <span className="visually-hidden">, </span>
              <span className="compare-price">{columns[key].price}</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="compare-body">
        {rows.map((row) => (
          <tr className="compare-row" key={row.label}>
            <th className="compare-label" scope="row">
              {row.label}
            </th>
            {offerKeys.map((key) => (
              <td className="compare-cell" key={key}>
                {row[key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** On phones: one offer after the other, so each can be read from top to bottom. */
function OfferByOffer({ columns, rows }: CompareProps) {
  return (
    <div className="compare-offers">
      {offerKeys.map((key) => (
        <div className="compare-offer" key={key}>
          <h3 className="compare-name">
            {columns[key].name} <span className="compare-price">{columns[key].price}</span>
          </h3>
          <dl className="compare-points">
            {rows.map((row) => (
              <div className="compare-point" key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row[key]}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

/** The same facts twice. Styles show one of the two, so nobody meets both. */
export function CompareTable(props: CompareProps) {
  return (
    <>
      <OfferByOffer {...props} />
      <WideTable {...props} />
    </>
  );
}
