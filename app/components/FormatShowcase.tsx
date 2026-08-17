const formats = [
  {
    id: "popunder",
    index: "01",
    name: "Popunder",
    copy: "Full-screen visibility in a new tab — built for immediate attention.",
  },
  {
    id: "native",
    index: "02",
    name: "Native",
    copy: "Sponsored placements designed to sit naturally inside surrounding content.",
  },
  {
    id: "banner",
    index: "03",
    name: "Banner",
    copy: "Classic display inventory across familiar horizontal and rectangular sizes.",
  },
  {
    id: "inpage",
    index: "04",
    name: "In-page Push",
    copy: "Notification-style creative shown directly on the page — no subscription required.",
  },
] as const;

function FormatScene({ type }: { type: (typeof formats)[number]["id"] }) {
  if (type === "popunder") {
    return (
      <div className="format-visual popunder-visual" aria-hidden="true">
        <div className="under-window"><span /><span /><span /></div>
        <div className="front-window"><small>NEW TAB</small><strong>FULL<br />ATTENTION.</strong><i>Open placement →</i></div>
      </div>
    );
  }

  if (type === "native") {
    return (
      <div className="format-visual native-visual" aria-hidden="true">
        <div className="native-page"><span className="native-line wide" /><span className="native-line" /><span className="native-line short" />
          <div className="native-placement"><i>SPONSORED</i><b>Campaign creative that belongs in the flow.</b><span>Discover more →</span></div>
          <span className="native-line wide" /><span className="native-line short" />
        </div>
      </div>
    );
  }

  if (type === "banner") {
    return (
      <div className="format-visual banner-visual" aria-hidden="true">
        <div className="banner-page"><span /><span /><span /><span /></div>
        <div className="banner-wide"><small>728 × 90</small><strong>MAKE THE MOVE.</strong></div>
        <div className="banner-square"><small>300 × 250</small><b>TWIN<br />BID</b></div>
      </div>
    );
  }

  return (
    <div className="format-visual inpage-visual" aria-hidden="true">
      <div className="inpage-site"><span /><span /><span /><span /></div>
      <div className="push-card"><i>TB</i><div><small>SPONSORED</small><strong>A sharper route to performance.</strong><span>Open campaign →</span></div><b>×</b></div>
    </div>
  );
}

export function FormatShowcase() {
  return (
    <section className="formats-showcase" id="formats" aria-labelledby="formats-title">
      <div className="formats-sticky formats-desktop">
        <div className="page-shell formats-layout">
          <div className="formats-copy">
            <p className="section-kicker light">Ad inventory / 4 formats</p>
            <h2 id="formats-title">One platform.<br /><span>Four ways in.</span></h2>
            <div className="format-copy-stack">
              {formats.map((format, index) => (
                <article className={`format-copy${index === 0 ? " is-active" : ""}`} data-format-copy key={format.id}>
                  <span>{format.index} / {format.name}</span>
                  <h3>{format.name}</h3>
                  <p>{format.copy}</p>
                </article>
              ))}
            </div>
            <div className="format-progress" aria-hidden="true">{formats.map((format, index) => <i className={index === 0 ? "active" : ""} key={format.id} />)}</div>
          </div>
          <div className="format-stage">
            <div className="format-browser-bar"><span><i /><i /><i /></span><b>Placement preview</b><small>LIVE CANVAS</small></div>
            <div className="format-scene-stack">
              {formats.map((format, index) => (
                <div className={`format-scene${index === 0 ? " is-active" : ""}`} data-format-scene key={format.id}>
                  <FormatScene type={format.id} />
                </div>
              ))}
            </div>
            <div className="format-stage-footer"><span>TWINBID / FORMAT LAB</span><span>Scroll to transform ↓</span></div>
          </div>
        </div>
      </div>

      <div className="formats-mobile page-shell">
        <p className="section-kicker light">Ad inventory / 4 formats</p>
        <h2>One platform.<br /><span>Four ways in.</span></h2>
        {formats.map((format) => (
          <article className="format-mobile-card" key={format.id}>
            <div className="format-mobile-copy"><span>{format.index}</span><h3>{format.name}</h3><p>{format.copy}</p></div>
            <div className="format-mobile-scene"><FormatScene type={format.id} /></div>
          </article>
        ))}
      </div>
    </section>
  );
}
