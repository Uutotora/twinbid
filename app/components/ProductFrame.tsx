const navItems = ["Overview", "Campaigns", "Statistics", "Creative tools"];

export function ProductFrame() {
  return (
    <div className="product-frame" data-reveal>
      <div className="product-topbar">
        <div className="product-brand"><img src="/twinbid-mark.svg" width="24" height="24" alt="" /><span translate="no">TwinBid</span></div>
        <div className="product-status"><i /> System active</div>
        <div className="product-avatar">AD</div>
      </div>
      <div className="product-body">
        <aside className="product-sidebar" aria-label="Product preview navigation">
          {navItems.map((item, index) => <span className={index === 0 ? "active" : ""} key={item}>{item}</span>)}
          <div className="sidebar-balance"><small>Workspace balance</small><strong>Available</strong><i /></div>
        </aside>
        <div className="product-main">
          <div className="product-title-row">
            <div><span>Campaign workspace</span><h3>Performance overview</h3></div>
            <button type="button" disabled>Create campaign</button>
          </div>
          <div className="metric-grid">
            <div><span>Delivery</span><strong>Active</strong><small><i className="trend-up" /> Live status</small></div>
            <div><span>Buying model</span><strong>CPC / CPM</strong><small>Flexible setup</small></div>
            <div><span>Traffic quality</span><strong>Filtered</strong><small>Protection layer</small></div>
          </div>
          <div className="analytics-grid">
            <div className="chart-panel">
              <div className="panel-head"><div><span>Campaign signal</span><strong>Delivery over time</strong></div><small>Live view</small></div>
              <div className="chart-area" aria-hidden="true">
                <i className="gridline g1" /><i className="gridline g2" /><i className="gridline g3" />
                <div className="chart-fill" />
                <div className="chart-line"><b /><b /><b /><b /><b /><b /><b /></div>
              </div>
              <div className="chart-labels"><span>Launch</span><span>Learning</span><span>Optimizing</span><span>Scale</span></div>
            </div>
            <div className="source-panel">
              <div className="panel-head"><div><span>Traffic routing</span><strong>Quality layers</strong></div></div>
              <div className="source-list">
                <div><i className="source-color s1" /><span>Partner filtering</span><b /></div>
                <div><i className="source-color s2" /><span>TwinBid filtering</span><b /></div>
                <div><i className="source-color s3" /><span>Optimization</span><b /></div>
              </div>
              <small className="preview-note">Illustrative interface preview</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
