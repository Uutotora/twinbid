import type { Metadata } from "next";
import { ArrowUpRight, Check, MoveRight, Sparkles } from "lucide-react";
import { Header } from "./components/Header";
import { MotionDirector } from "./components/MotionDirector";
import { CampaignConsole, ProductWorkspace } from "./components/ProductExperience";
import { FormatShowcase } from "./components/FormatShowcase";

export const metadata: Metadata = {
  title: "TwinBid — Performance traffic, in one intelligent workspace",
  description:
    "Buy global web and in-app traffic, launch CPC and CPM campaigns, track conversions, and analyze spend and revenue in one TwinBid workspace.",
};

const platformUrl = "https://twinbid.io/";

const proof = [
  ["2B", "available impressions per day"],
  ["CPC / CPM", "flexible buying models"],
  ["Web + in-app", "global advertising inventory"],
];

const heroTape = [
  ["PLATFORM", "PERFORMANCE TRAFFIC"],
  ["SCALE", "2B IMPRESSIONS / DAY"],
  ["INVENTORY", "GLOBAL WEB + IN-APP"],
  ["BUYING", "CPC + CPM"],
  ["FORMATS", "NATIVE · BANNER · PUSH"],
  ["CONTROL", "CONVERSION TRACKING"],
  ["WORKSPACE", "ONE ACCOUNT · ONE BALANCE · ONE VIEW"],
  ["QUALITY", "FILTER · ROUTE · LEARN"],
];

const story = [
  {
    overline: "01 / ACCESS",
    title: "One entrance to a fragmented market.",
    copy: "Reach traffic aggregated from hundreds of advertising networks without rebuilding the same campaign across dozens of interfaces.",
    label: "Traffic connected",
    core: "CONNECT",
    status: "GLOBAL SUPPLY ONLINE",
  },
  {
    overline: "02 / QUALITY",
    title: "Every signal passes through a quality layer.",
    copy: "TwinBid filters suspicious activity before it becomes wasted attention, keeping campaign operations focused on useful traffic.",
    label: "Traffic filtered",
    core: "FILTER",
    status: "QUALITY LAYER ACTIVE",
  },
  {
    overline: "03 / CONTROL",
    title: "The campaign stays in your hands.",
    copy: "Choose CPC or CPM, configure targeting and budgets, prepare creatives, and keep the entire launch path in one workspace.",
    label: "Campaign live",
    core: "DELIVER",
    status: "READY FOR DELIVERY",
  },
  {
    overline: "04 / PERFORMANCE",
    title: "Learning becomes the next action.",
    copy: "Read campaign analytics beside the controls that shape delivery, then act on what the signal is telling you.",
    label: "Signal understood",
    core: "LEARN",
    status: "PERFORMANCE LOOP ACTIVE",
  },
];

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "TwinBid",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://twinbid.io/",
    description:
      "A traffic aggregation platform for launching, optimizing, and analyzing CPC and CPM advertising campaigns.",
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <MotionDirector />
      <Header />
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-noise" aria-hidden="true" />
          <div className="page-shell hero-inner">
            <h1 id="hero-title" className="hero-title" aria-label="Media buying moves at signal speed">
              <span className="hero-word"><span>Media buying</span></span>
              <span className="hero-word"><span>moves at</span></span>
              <span className="hero-word hero-word-accent"><span>signal speed.</span></span>
            </h1>

            <div className="bidstream" aria-hidden="true">
              <div className="bidstream-track">
                {[0, 1].map((group) => (
                  <div className="bidstream-group" key={group}>
                    {heroTape.map(([label, value], index) => (
                      <span className="signal-pill" data-tone={index % 4} key={`${group}-${label}`}>
                        <small>{label}</small><strong>{value}</strong>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-lower">
              <div className="hero-pitch">
                <p className="hero-lede">
                  Buy global <strong>web and in-app traffic</strong>, launch campaigns, and track conversions, spend, and revenue without switching platforms.
                </p>
                <div className="hero-actions">
                  <a className="button button-ink magnetic" href={platformUrl}>
                    Start with TwinBid <ArrowUpRight aria-hidden="true" />
                  </a>
                  <a className="text-link" href="#product">See the workspace <MoveRight aria-hidden="true" /></a>
                </div>
              </div>
              <CampaignConsole />
            </div>
          </div>
          <a className="scroll-cue" href="#proof" aria-label="Scroll to platform facts">
            <span>Scroll to follow the signal</span><i />
          </a>
        </section>

        <section className="proof-strip" id="proof" aria-label="TwinBid platform facts">
          <div className="page-shell proof-grid">
            <p>Global traffic.<br /><strong>One operating layer.</strong></p>
            {proof.map(([value, label]) => (
              <div className="proof-item" key={value}>
                <strong>{value}</strong><span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="flow-story" id="workflow" aria-labelledby="flow-title">
          <div className="flow-sticky">
            <div className="page-shell flow-layout">
              <div className="flow-copy">
                <p className="section-kicker light">How TwinBid works</p>
                <h2 id="flow-title" data-kinetic>From market noise<br />to a clear move.</h2>
                <div className="story-steps">
                  {story.map((step, index) => (
                    <article className={`story-step${index === 0 ? " is-active" : ""}`} data-story-step key={step.overline}>
                      <span>{step.overline}</span>
                      <h3 data-kinetic>{step.title}</h3>
                      <p>{step.copy}</p>
                    </article>
                  ))}
                </div>
                <div className="story-progress" aria-hidden="true"><i /></div>
              </div>

              <div className="signal-machine signal-block-machine" aria-label="TwinBid turns fragmented traffic into focused delivery">
                <div className="signal-block-canvas" aria-hidden="true">
                  <div className="signal-block-sources">
                    {[
                      ["01", "PUBLISHER", "SUPPLY"],
                      ["02", "AD NETWORK", "TRAFFIC"],
                      ["03", "CAMPAIGN", "INTENT"],
                    ].map(([index, first, second]) => (
                      <div className="signal-source-block" key={index}>
                        <small>{index}</small><strong>{first}<br />{second}</strong><span>→</span>
                      </div>
                    ))}
                  </div>
                  <div className="signal-block-core"><img src="/twinbid-mark.svg" width="48" height="48" alt="" loading="lazy" /><small data-core-state>{story[0].core}</small><strong>INTELLIGENCE<br />LAYER</strong></div>
                  <div className="signal-block-result"><small>LIVE OUTPUT</small><strong data-machine-label>{story[0].label}</strong><span><i /><b data-output-status>{story[0].status}</b></span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="product-section" id="product" aria-labelledby="product-title">
          <div className="page-shell product-intro reveal-group">
            <p className="section-kicker type-kicker"><span>A product, not a promise</span></p>
            <h2 id="product-title" data-kinetic>See the whole campaign.<br /><em>Then move.</em></h2>
            <p>Fund the balance, set targeting, add conversion tracking, and launch independently—or bring in the TwinBid team to help optimize.</p>
          </div>
          <ProductWorkspace />
        </section>

        <FormatShowcase />

        <section className="editorial-features" id="capabilities" aria-labelledby="capabilities-title">
          <div className="page-shell feature-heading reveal-group">
            <p className="section-kicker">Built around campaign momentum</p>
            <h2 id="capabilities-title" data-kinetic>Less platform sprawl.<br />More signal.</h2>
          </div>

          <article className="feature-chapter feature-access">
            <div className="page-shell chapter-grid">
              <div className="chapter-index">A</div>
              <div className="chapter-copy reveal-group">
                <h3 data-kinetic>Traffic access<br />without the maze.</h3>
                <p>One account opens access to inventory aggregated from hundreds of networks. The reach is broad; the workflow stays focused.</p>
              </div>
              <div className="inventory-stack" aria-label="Illustration of unified traffic inventory">
                {["Native", "Display", "Push", "In-page", "Video"].map((item, i) => <span style={{"--i": i} as React.CSSProperties} key={item}>{item}<i /></span>)}
                <b>1M+<small>websites</small></b>
              </div>
            </div>
          </article>

          <article className="feature-chapter feature-creative">
            <div className="page-shell chapter-grid">
              <div className="chapter-index">B</div>
              <div className="chapter-copy reveal-group">
                <h3 data-kinetic>Creative work<br />inside the launch.</h3>
                <p>Prepare, crop, and preview assets in the same place the campaign takes shape. Built-in AI tools support the work without hiding the controls.</p>
                <ul className="feature-checks">
                  <li><Check aria-hidden="true" /> Format-aware preparation</li>
                  <li><Check aria-hidden="true" /> Placement preview</li>
                  <li><Check aria-hidden="true" /> AI-assisted workflow</li>
                </ul>
              </div>
              <div className="creative-canvas" aria-label="Illustrative creative preparation workspace">
                <div className="canvas-top"><span>Creative / 1200 × 628</span><Sparkles aria-hidden="true" /></div>
                <div className="canvas-stage">
                  <div className="ad-art"><span>MAKE<br />THE<br />MOVE.</span><small>TWINBID</small></div>
                  <div className="crop-frame"><i /><i /><i /><i /></div>
                </div>
                <div className="canvas-tools"><span>Crop</span><span>Fit</span><span>Preview</span><b>Ready</b></div>
              </div>
            </div>
          </article>

          <article className="feature-chapter feature-analytics">
            <div className="page-shell chapter-grid">
              <div className="chapter-index">C</div>
              <div className="chapter-copy reveal-group">
                <h3 data-kinetic>Analytics that lead<br />to an action.</h3>
                <p>Campaign statistics live beside campaign operations, so teams can understand delivery and adjust without decoding disconnected reports.</p>
              </div>
              <div className="pulse-chart" aria-label="Illustrative campaign analytics chart">
                <div className="pulse-header"><span>Campaign signal</span><b>LIVE</b></div>
                <div className="pulse-lines" aria-hidden="true"><i /><i /><i /><i /></div>
                <div className="pulse-curve" aria-hidden="true"><span /><span /><span /><span /><span /></div>
                <div className="pulse-caption"><span>Launch</span><span>Learning</span><span>Momentum</span></div>
              </div>
            </div>
          </article>
        </section>

        <section className="offer-section" aria-labelledby="offer-title">
          <div className="offer-marquee" aria-hidden="true"><span /><span /></div>
          <div className="page-shell offer-inner">
            <p className="section-kicker">Your next campaign starts here</p>
            <h2 id="offer-title" data-kinetic><span>+25%</span> to put<br />the first signal<br />in motion.</h2>
            <p>Join TwinBid and receive +25% on your first deposit. One account, one balance, and a clearer route from idea to performance.</p>
            <div className="offer-actions">
              <a className="button button-ink magnetic" href={platformUrl}>Create an account <ArrowUpRight aria-hidden="true" /></a>
              <a className="text-link" href="https://t.me/GregTwinbid">Talk to support <MoveRight aria-hidden="true" /></a>
            </div>
            <small>Offer and account terms are provided in the TwinBid platform.</small>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-main">
          <a className="brand footer-logo" href="#main" aria-label="TwinBid, back to top">
            <img src="/twinbid-mark.svg" width="48" height="48" alt="" loading="lazy" />
            <span translate="no">TwinBid</span>
          </a>
          <p>Performance traffic.<br />One intelligent workspace.</p>
          <nav aria-label="Footer navigation"><a href="#product">Product</a><a href="#workflow">How it works</a><a href="#capabilities">Capabilities</a></nav>
          <nav aria-label="Company links"><a href="https://t.me/twinbid">Telegram</a><a href="https://twinbid.io/legal#privacy">Privacy</a><a href="https://twinbid.io/legal#terms">Terms</a></nav>
          <a className="footer-cta" href={platformUrl}>Open TwinBid <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="page-shell footer-bottom"><span>© 2026 TwinBid</span><span>CPC · CPM · AI creative tools · Analytics</span></div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
