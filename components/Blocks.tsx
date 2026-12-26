import type { Block } from "@/content/en/types";
import { Facts } from "@/components/Facts";
import { Pending, isPending } from "@/components/Pending";
import { RichText } from "@/components/RichText";

type BlocksProps = {
  blocks: readonly Block[];
  /** Level of the heading above, so "h3" blocks never skip a level. */
  headingLevel?: 3 | 4;
};

/** Renders the typed content blocks used by long pages. */
export function Blocks({ blocks, headingLevel = 3 }: BlocksProps) {
  const Heading = `h${headingLevel}` as const;

  return blocks.map((block, index) => {
    if (isPending(block)) {
      return (
        <p className="prose-text" key={index}>
          <Pending id={block.id} needs={block.needs} />
        </p>
      );
    }
    switch (block.type) {
      case "p":
        return (
          <p className="prose-text" key={index}>
            <RichText text={block.text} />
          </p>
        );
      case "note":
        return (
          <p className="prose-note" key={index}>
            <RichText text={block.text} />
          </p>
        );
      case "h3":
        return (
          <Heading className="prose-heading" key={index}>
            {block.text}
          </Heading>
        );
      case "facts":
        return <Facts items={block.items} key={index} />;
      case "table":
        return <ProseTable key={index} {...block} />;
      case "list": {
        const List = block.ordered ? "ol" : "ul";
        return (
          <List className={block.ordered ? "prose-steps" : "prose-list"} key={index}>
            {block.items.map((item, itemIndex) => (
              <li className="prose-item" key={itemIndex}>
                <RichText text={item} />
              </li>
            ))}
          </List>
        );
      }
    }
  });
}

/** Small table. Below 640px each row stacks, with the column name beside the value. */
function ProseTable({ caption, head, rows }: Extract<Block, { type: "table" }>) {
  const stacked = head.length > 2;
  return (
    <table className={stacked ? "prose-table prose-table-stacked" : "prose-table"} role="table">
      <caption className="prose-table-caption">{caption}</caption>
      <thead className="prose-table-head" role="rowgroup">
        <tr className="prose-table-row" role="row">
          {head.map((label) => (
            <th className="prose-table-column" role="columnheader" scope="col" key={label}>
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="prose-table-body" role="rowgroup">
        {rows.map((cells) => (
          <tr className="prose-table-row" role="row" key={cells[0]}>
            {cells.map((cell, column) =>
              column === 0 ? (
                <th className="prose-table-name" role="rowheader" scope="row" key={column}>
                  {cell}
                </th>
              ) : (
                <td className="prose-table-cell" role="cell" key={column}>
                  {stacked ? <span className="prose-table-inline" aria-hidden="true">{head[column]}</span> : null}
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
