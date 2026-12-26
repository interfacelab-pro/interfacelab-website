import { Pending, isPending } from "@/components/Pending";
import { PlainText } from "@/components/RichText";
import type { Pending as PendingFact } from "@/content/en/types";

type FactsProps = {
  items: readonly { label: string; value: string | PendingFact }[];
};

/** Label and value pairs. Quiet labels, no lines. */
export function Facts({ items }: FactsProps) {
  return (
    <dl className="facts">
      {items.map(({ label, value }) => (
        <div className="facts-row" key={label}>
          <dt className="facts-label">{label}</dt>
          <dd className="facts-value">
            {isPending(value) ? <Pending id={value.id} needs={value.needs} /> : <PlainText text={value} />}
          </dd>
        </div>
      ))}
    </dl>
  );
}
