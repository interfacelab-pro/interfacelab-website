type FoldProps = {
  id?: string;
  /** `row`: a full-width line in a list. `inline`: a quiet line below other text. */
  kind?: "row" | "inline";
  summary: React.ReactNode;
  children: React.ReactNode;
};

/**
 * Text that is one step away. A native <details>, closed at first, so it works without JavaScript.
 * DisclosureBehaviour opens it for a link to it, and it is always open in print.
 */
export function Fold({ id, kind = "inline", summary, children }: FoldProps) {
  return (
    <details className={`fold fold-${kind}`} id={id}>
      <summary className="fold-summary">
        <span className="fold-label">{summary}</span>
        <span className="fold-mark" aria-hidden="true" />
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}
