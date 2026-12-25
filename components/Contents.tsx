import { ui } from "@/content/en/shared";

type ContentsProps = { items: readonly { id: string; title: string }[]; numbered?: boolean };

/** In-page navigation. Sticky beside the text on wide screens, a plain list on small ones. */
export function Contents({ items, numbered = false }: ContentsProps) {
  return (
    <nav className="contents" aria-labelledby="contents-title">
      <p className="contents-title" id="contents-title">
        {ui.contents}
      </p>
      <ol className="contents-list">
        {items.map((item, index) => (
          <li key={item.id}>
            <a className="contents-link" href={`#${item.id}`}>
              {numbered ? <span className="contents-number">{index + 1}</span> : null}
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
