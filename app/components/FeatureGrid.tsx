export function FeatureGrid() {
  return (
    <div className="feature-grid">
      <article className="feature-card network-card" data-reveal>
        <div className="card-label"><span>01</span> Unified access</div>
        <h3>One dashboard instead of dozens of platforms.</h3>
        <p>One account, one balance, shared statistics, and a consistent campaign workflow.</p>
        <div className="mini-network" aria-hidden="true"><i /><i /><i /><i /><b>T</b></div>
      </article>
      <article className="feature-card model-card" data-reveal>
        <div className="card-label"><span>02</span> Flexible buying</div>
        <h3>CPC or CPM, selected around the campaign.</h3>
        <div className="model-switch" aria-label="CPC and CPM are available"><span className="active">CPC</span><span>CPM</span></div>
        <div className="model-meter" aria-hidden="true"><i /></div>
        <p>Configure budgets and delivery without splitting the workflow across different tools.</p>
      </article>
      <article className="feature-card quality-card" data-reveal>
        <div className="quality-orbit" aria-hidden="true"><i /><i /><b>✓</b></div>
        <div>
          <div className="card-label"><span>03</span> Traffic quality</div>
          <h3>Protection is part of the route.</h3>
          <p>The system filters suspicious activity to reduce low-quality traffic and wasted budget.</p>
        </div>
      </article>
      <article className="feature-card ai-card" data-reveal>
        <div className="card-label"><span>04</span> AI assistance</div>
        <h3>More useful tools inside the campaign context.</h3>
        <p>Prepare creative assets and support campaign optimization without leaving the platform.</p>
        <div className="ai-console" aria-hidden="true">
          <span><i /> Format analyzed</span><span><i /> Placement ready</span><span><i /> Campaign learning</span>
        </div>
      </article>
      <article className="feature-card analytics-card" data-reveal>
        <div className="card-label"><span>05</span> Clear analytics</div>
        <div className="analytics-copy"><h3>Read the campaign without decoding the dashboard.</h3><p>Shared statistics keep buying decisions close to campaign operations.</p></div>
        <div className="mini-chart" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
      </article>
    </div>
  );
}
