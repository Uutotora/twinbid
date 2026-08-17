import { ArrowDownRight, Bot, Gauge, Layers3, MousePointer2, ShieldCheck } from "lucide-react";

export function CampaignConsole() {
  return (
    <div className="campaign-console" aria-label="Illustrative TwinBid campaign workspace">
      <div className="console-bar">
        <div><i className="window-dot" /><span>Campaign / Momentum 01</span></div>
        <span className="console-live"><i /> LIVE</span>
      </div>
      <div className="console-body">
        <div className="console-sidebar">
          <img src="/twinbid-mark.svg" width="30" height="30" alt="" />
          <span className="active"><Gauge /></span><span><Layers3 /></span><span><Bot /></span><span><ShieldCheck /></span>
        </div>
        <div className="console-main">
          <div className="console-heading"><div><small>PERFORMANCE OVERVIEW</small><strong>Campaign signal</strong></div><button type="button" disabled>New campaign +</button></div>
          <div className="console-metrics">
            <div><span>Buying model</span><strong>CPC</strong><small>Active</small></div>
            <div><span>Delivery</span><strong>LIVE</strong><small>Learning</small></div>
            <div><span>Quality layer</span><strong>ON</strong><small>Filtering</small></div>
          </div>
          <div className="console-chart">
            <div className="chart-copy"><span>TRAFFIC FLOW</span><strong>Momentum</strong></div>
            <div className="hero-bars" aria-hidden="true">{[38,52,46,66,58,78,72,88,81,94].map((height, i) => <i style={{height: `${height}%`}} key={i} />)}</div>
            <span className="chart-marker"><i /> optimized route</span>
          </div>
        </div>
      </div>
      <span className="console-note">Illustrative interface preview</span>
    </div>
  );
}

export function ProductWorkspace() {
  return (
    <div className="workspace-wrap">
      <div className="workspace-halo" aria-hidden="true" />
      <div className="product-workspace">
        <aside className="workspace-nav">
          <div className="workspace-brand"><img src="/twinbid-mark.svg" width="28" height="28" alt="" loading="lazy" /><b>TwinBid</b></div>
          <div className="workspace-menu"><span className="active"><Gauge /> Overview</span><span><Layers3 /> Campaigns</span><span><Bot /> Creative tools</span><span><ShieldCheck /> Traffic quality</span></div>
          <div className="workspace-account"><i>TB</i><span>Advertiser<small>Workspace</small></span></div>
        </aside>
        <div className="workspace-main">
          <div className="workspace-top"><div><small>CAMPAIGN OPERATIONS</small><h3>Good signal. Clear next move.</h3></div><button type="button" disabled>Create campaign <span>+</span></button></div>
          <div className="workspace-cards">
            <div><span>Campaign status</span><strong><i className="green-dot" /> Active</strong><small>Delivery is running</small></div>
            <div><span>Buying options</span><strong>CPC / CPM</strong><small>Flexible setup</small></div>
            <div><span>Inventory access</span><strong>1M+ sites</strong><small>Aggregated reach</small></div>
          </div>
          <div className="workspace-grid">
            <div className="workspace-chart">
              <div className="workspace-panel-head"><div><span>Delivery signal</span><strong>Campaign momentum</strong></div><small>Last 7 days</small></div>
              <div className="line-chart" aria-hidden="true"><i /><i /><i /><i /><div className="line-fill" /><span className="line-node n1" /><span className="line-node n2" /><span className="line-node n3" /></div>
              <div className="line-labels"><span>Launch</span><span>Learning</span><span>Optimize</span><span>Scale</span></div>
            </div>
            <div className="workspace-quality">
              <div className="workspace-panel-head"><div><span>Traffic controls</span><strong>Quality route</strong></div><ShieldCheck /></div>
              <ul><li><span><i /> Partner filtering</span><b>ON</b></li><li><span><i /> TwinBid layer</span><b>ON</b></li><li><span><i /> Campaign optimization</span><b>LIVE</b></li></ul>
              <div className="quality-callout"><ArrowDownRight /><span>Suspicious activity is filtered before delivery.</span></div>
            </div>
          </div>
        </div>
      </div>
      <div className="workspace-pointer" aria-hidden="true"><MousePointer2 /><span>Everything in one workspace</span></div>
      <p className="workspace-disclaimer">Illustrative interface preview based on verified TwinBid capabilities.</p>
    </div>
  );
}
