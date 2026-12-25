import { Young_Serif } from "next/font/google";
import { sample } from "@/content/en/samples";
import { clock, ridges, ridgeSize } from "@/components/sample/graphics";

/** Used only inside the sample, so it never loads on pages without it. */
const youngSerif = Young_Serif({ weight: "400", subsets: ["latin"], variable: "--font-sample", preload: false });

const { site } = sample;

/** Wraps every use of the sample: sets its font and holds the shared drawing. */
export function SampleStage({ className, alt, children }: { className: string; alt: string; children: React.ReactNode }) {
  return (
    <div className={`${youngSerif.variable} ${className}`} role="img" aria-label={alt} data-nosnippet="">
      <svg className="sample-defs" aria-hidden="true" focusable="false">
        <symbol id="sample-ridges" viewBox={`0 0 ${ridgeSize.width} ${ridgeSize.height}`} preserveAspectRatio="xMidYMin slice">
          {ridges.map(({ path, isNight }, row) => (
            <path className={isNight ? "sample-ridge sample-ridge-night" : "sample-ridge"} d={path} key={row} />
          ))}
        </symbol>
      </svg>
      {children}
    </div>
  );
}

export function SampleRidges({ className }: { className: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${ridgeSize.width} ${ridgeSize.height}`} aria-hidden="true" focusable="false">
      <use href="#sample-ridges" />
    </svg>
  );
}

export function SampleMark() {
  return (
    <span className="sample-mark">
      <svg className="sample-mark-sign" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
        <path d="M3 13c6 0 6-7 11.300-7S20 13 25.700 13 31 6 37 6M3 23.500c6 0 6-7 11.300-7s5.700 7 11.400 7 5.300-7 11.300-7M3 34c6 0 6-7 11.300-7s5.700 7 11.400 7 5.300-7 11.300-7" />
      </svg>
      {site.name}
    </span>
  );
}

function SampleBar({ current }: { current?: string }) {
  return (
    <div className="sample-bar">
      <SampleMark />
      <span className="sample-nav">
        {site.nav.map((item) => (
          <span className={item === current ? "sample-nav-current" : undefined} key={item}>
            {item}
          </span>
        ))}
      </span>
      <span className="sample-languages">
        {site.languages.map((language, index) => (
          <span className={index === 0 ? "sample-nav-current" : undefined} key={language}>
            {language}
          </span>
        ))}
      </span>
    </div>
  );
}

function ListenButton() {
  return (
    <span className="sample-listen">
      <svg className="sample-listen-sign" viewBox="0 0 12 14" aria-hidden="true" focusable="false">
        <path d="M0 0v14l12-7z" />
      </svg>
      {site.listen}
    </span>
  );
}

/** Home page, drawn 1200 units wide. Inside a screen, 1em is a 120th of its width. */
export function SampleHome({ className = "" }: { className?: string }) {
  return (
    <div className={`sample-screen ${className}`}>
      <div className="sample-page sample-home">
        <SampleBar />
        <div className="sample-home-head">
          <p className="sample-question">{site.question}</p>
          <div className="sample-home-side">
            <p className="sample-intro">{site.intro}</p>
            <ListenButton />
          </div>
        </div>
        <div className="sample-home-graphic">
          <span className="sample-hours">
            {site.hours.map((hour, index) => (
              <span key={index}>{hour}</span>
            ))}
          </span>
          <SampleRidges className="sample-ridges" />
        </div>
        <div className="sample-axis">
          <span>{site.low}</span>
          <span>{site.note}</span>
          <span>{site.high}</span>
        </div>
      </div>
    </div>
  );
}

function SampleClock() {
  return (
    <svg className="sample-clock" viewBox="60 20 680 640" aria-hidden="true" focusable="false">
      <circle className="sample-clock-ring" cx="400" cy="400" r="228" />
      <circle className="sample-clock-ring" cx="400" cy="400" r="138" />
      <circle className="sample-clock-ring" cx="400" cy="400" r="74" />
      <path className="sample-clock-gravel" d={clock.gravel} />
      <path className="sample-clock-plants" d={clock.plants} />
      <path className="sample-clock-insects" d={clock.insects} />
    </svg>
  );
}

export function SampleResults({ className = "" }: { className?: string }) {
  return (
    <div className={`sample-screen ${className}`}>
      <div className="sample-page sample-results">
        <SampleBar current={site.nav[2]} />
        <div className="sample-results-body">
          <div className="sample-results-graphic">
            <p className="sample-clock-title">{site.clockTitle}</p>
            <div className="sample-clock-face">
              {site.clockHours.map((hour, index) => (
                <span className={`sample-clock-hour sample-clock-hour-${index + 1}`} key={hour}>
                  {hour}
                </span>
              ))}
              <SampleClock />
            </div>
            <p className="sample-voices">
              {site.voices.map((voice, index) => (
                <span className={`sample-voice sample-voice-${index + 1}`} key={voice}>
                  {voice}
                </span>
              ))}
              <span className="sample-voices-note">{site.note}</span>
            </p>
          </div>
          <div className="sample-results-list">
            <p className="sample-results-title">{site.results}</p>
            <p className="sample-filters">
              {site.filters.map((filter, index) => (
                <span className={index === 0 ? "sample-filter sample-filter-current" : "sample-filter"} key={filter}>
                  {filter}
                </span>
              ))}
            </p>
            {site.entries.map((entry) => (
              <p className="sample-entry" key={entry.title}>
                <span className="sample-entry-type">{entry.type}</span>
                <span className="sample-entry-title">{entry.title}</span>
                <span className="sample-entry-files">{entry.files}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SamplePhone({ className = "" }: { className?: string }) {
  return (
    <div className={`sample-phone ${className}`}>
      <div className="sample-phone-page">
        <div className="sample-phone-bar">
          <SampleMark />
          <span className="sample-phone-menu" />
        </div>
        <p className="sample-phone-question">{site.question}</p>
        <SampleRidges className="sample-phone-ridges" />
        <p className="sample-phone-intro">{site.intro}</p>
        <ListenButton />
      </div>
    </div>
  );
}
