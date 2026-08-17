export function HeroSignal() {
  return (
    <div className="hero-visual" aria-label="Traffic signals converge through TwinBid intelligence into an active campaign" data-reveal>
      <div className="network-map" aria-hidden="true">
        <div className="network-ring ring-one" />
        <div className="network-ring ring-two" />
        <div className="network-ring ring-three" />
        <span className="source-node source-one">01</span>
        <span className="source-node source-two">02</span>
        <span className="source-node source-three">03</span>
        <span className="source-node source-four">04</span>
        <div className="flow-line flow-one"><i /></div>
        <div className="flow-line flow-two"><i /></div>
        <div className="flow-line flow-three"><i /></div>
        <div className="intelligence-core">
          <span className="core-kicker">TwinBid</span>
          <strong>Signal<br />engine</strong>
          <small>Filtering · Routing · Learning</small>
        </div>
      </div>
      <div className="campaign-float">
        <div className="float-head"><span>Campaign delivery</span><i>LIVE</i></div>
        <div className="float-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
        <div className="float-meta"><span>Quality traffic</span><strong>Optimizing</strong></div>
      </div>
      <div className="format-float">
        <span>Buying model</span>
        <strong>CPC <i>/</i> CPM</strong>
      </div>
    </div>
  );
}
