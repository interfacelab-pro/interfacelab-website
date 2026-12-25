import { artefacts } from "@/content/en/samples";

const { design, build, accessibility, maintenance, migration, tag } = artefacts;

/** A sheet is a picture for assistive technology: its content is an invented sample. */
function Sheet({ kind, title, alt, note = tag, children }: { kind: string; title: string; alt: string; note?: string; children: React.ReactNode }) {
  return (
    <div className={`artefact-sheet sheet-${kind}`} role="img" aria-label={alt} data-nosnippet="">
      <p className="artefact-head">
        <span className="artefact-title">{title}</span>
        <span className="artefact-tag">{note}</span>
      </p>
      {children}
    </div>
  );
}

function PageKey({ type }: { type: string }) {
  return <span className={`page-key page-key-${type.toLowerCase()}`}>{type}</span>;
}

function DesignSheet() {
  return (
    <Sheet kind="design" title={design.title} alt={design.alt}>
      <p className="map-home">
        <PageKey type="A" />
        {design.home}
      </p>
      <div className="map-branches">
        {design.branches.map((branch) => (
          <div className="map-branch" key={branch.name}>
            <p className="map-page map-section">
              <PageKey type={branch.type} />
              {branch.name}
            </p>
            {branch.pages.map(([name, type]) => (
              <p className="map-page" key={name}>
                <PageKey type={type} />
                {name}
              </p>
            ))}
          </div>
        ))}
      </div>
      <div className="map-types">
        {design.types.map((type) => (
          <p className="map-type" key={type.key}>
            <span className={`map-layout map-layout-${type.key.toLowerCase()}`}>
              <span />
              <span />
              <span />
            </span>
            <span className="map-type-name">
              <PageKey type={type.key} />
              {type.name}
            </span>
          </p>
        ))}
      </div>
    </Sheet>
  );
}

function BuildSheet() {
  const { title, date, image, alt, text } = build.fields;
  return (
    <Sheet kind="build" title={build.title} alt={build.alt}>
      <p className="editor-languages">
        {build.languages.map((language, index) => (
          <span className={index === 0 ? "editor-language editor-language-current" : "editor-language"} key={language}>
            {language}
          </span>
        ))}
        <span className="editor-state">{build.state}</span>
      </p>
      <p className="editor-label">{title[0]}</p>
      <p className="editor-field editor-field-title">{title[1]}</p>
      <div className="editor-image">
        <svg className="editor-thumb" viewBox="0 0 120 90" aria-hidden="true" focusable="false">
          <path className="editor-thumb-sky" d="M0 0h120v90H0z" />
          <path className="editor-thumb-far" d="M0 42c22-9 38-3 60-6s42-10 60-4v58H0z" />
          <path className="editor-thumb-water" d="M0 60c30-7 52 5 78 1 18-3 30-4 42-1v30H0z" />
          <path className="editor-thumb-line" d="M0 24h120M84 24v43" />
          <circle className="editor-thumb-mic" cx="84" cy="70" r="4" />
        </svg>
        <div>
          <p className="editor-label">{alt[0]}</p>
          <p className="editor-field editor-field-focus">{alt[1]}</p>
          <p className="editor-help">{build.help}</p>
        </div>
      </div>
      <p className="editor-label">{text[0]}</p>
      <p className="editor-field editor-field-text">{text[1]}</p>
      <p className="editor-foot">
        <span className="editor-date">
          {date[0]}: {date[1]}
        </span>
        <span className="editor-action">{build.actions[0]}</span>
        <span className="editor-action editor-action-main">{build.actions[1]}</span>
      </p>
    </Sheet>
  );
}

function AccessibilitySheet() {
  return (
    <div className="report-stack">
      <Sheet kind="report" title={accessibility.title} alt={accessibility.alt}>
        <p className="report-page">{accessibility.page}</p>
        {accessibility.rows.map(([check, finding, state]) => (
          <div className="report-row" key={check}>
            <p className="report-check">{check}</p>
            <p className={state === "Open" ? "report-state report-state-open" : "report-state"}>{state}</p>
            <p className="report-finding">{finding}</p>
          </div>
        ))}
        <p className="artefact-foot">{accessibility.next}</p>
      </Sheet>
    </div>
  );
}

function MaintenanceSheet() {
  return (
    <Sheet kind="maintenance" title={maintenance.title} alt={maintenance.alt}>
      <div className="year">
        {maintenance.rounds.map(([month, text]) => (
          <div className="year-round" key={month}>
            <p className="year-month">{month}</p>
            <p className="year-text">{text}</p>
          </div>
        ))}
      </div>
      <div className="year-facts">
        {maintenance.facts.map(([label, text]) => (
          <div key={label}>
            <p className="year-label">{label}</p>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

function MigrationSheet() {
  return (
    <Sheet kind="migration" title={migration.title} alt={migration.alt}>
      <p className="redirect redirect-head">
        <span>{migration.columns[0]}</span>
        <span>{migration.columns[1]}</span>
      </p>
      {migration.rows.map(([from, to]) => (
        <p className="redirect" key={from}>
          <span className="redirect-old">{from}</span>
          <span className={to.startsWith("/") ? "redirect-new" : "redirect-removed"}>{to}</span>
        </p>
      ))}
    </Sheet>
  );
}

const sheets = {
  design: DesignSheet,
  build: BuildSheet,
  accessibility: AccessibilitySheet,
  maintenance: MaintenanceSheet,
  migration: MigrationSheet,
};

export type ArtefactId = keyof typeof sheets;

/** What the client receives, shown as a sheet of paper with a caption. */
export function Artefact({ id }: { id: ArtefactId }) {
  const Content = sheets[id];
  return (
    <figure className={`artefact artefact-${id}`} data-reveal>
      <Content />
      <figcaption className="artefact-caption">
        {tag}. {artefacts[id].caption}
      </figcaption>
    </figure>
  );
}
