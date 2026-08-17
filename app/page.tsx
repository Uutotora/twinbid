import type { Metadata } from "next";
import { FeatureGrid } from "./components/FeatureGrid";
import { Header } from "./components/Header";
import { HeroSignal } from "./components/HeroSignal";
import { ProductFrame } from "./components/ProductFrame";
import { ArrowLink, SectionHeading } from "./components/ui";

export const metadata: Metadata = {
  title: "TwinBid — Traffic intelligence for performance advertising",
  description:
    "Buy CPC and CPM traffic from 1M+ websites, build campaigns, prepare creatives with AI tools, and track performance in one dashboard.",
};

const platformUrl = "https://twinbid.io/";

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
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow" data-reveal>
              Performance traffic infrastructure
            </p>
            <h1 id="hero-title" data-reveal>
              Turn fragmented traffic into <span>campaign momentum.</span>
            </h1>
            <p className="hero-lede" data-reveal>
              Buy CPC and CPM traffic from 1M+ websites. Launch campaigns,
              prepare creatives with built-in AI tools, and track performance
              from one focused workspace.
            </p>
            <div className="hero-actions" data-reveal>
              <a className="button button-primary" href={platformUrl}>
                Start with TwinBid <span aria-hidden="true">→</span>
              </a>
              <a className="button button-secondary" href="#platform">
                Explore the platform
              </a>
            </div>
            <ul className="hero-facts" aria-label="Platform highlights" data-reveal>
              <li>
                <strong>1M+</strong>
                <span>websites in reach</span>
              </li>
              <li>
                <strong>CPC + CPM</strong>
                <span>buying models</span>
              </li>
              <li>
                <strong>AI tools</strong>
                <span>inside the workflow</span>
              </li>
            </ul>
          </div>
          <HeroSignal />
        </section>

        <section className="signal-strip" aria-label="TwinBid workflow">
          <div className="section-shell signal-strip-inner">
            <span>Traffic supply</span>
            <i aria-hidden="true" />
            <span>Quality filtering</span>
            <i aria-hidden="true" />
            <span>Campaign intelligence</span>
            <i aria-hidden="true" />
            <span>Performance</span>
          </div>
        </section>

        <section className="platform-section section-shell" id="platform" aria-labelledby="platform-title">
          <SectionHeading
            eyebrow="One operating layer"
            title="See the system. Control the outcome."
            description="TwinBid brings traffic buying, campaign operations, creative preparation, and analytics into one continuous workflow."
            id="platform-title"
          />
          <ProductFrame />
        </section>

        <section className="workflow section-shell" id="workflow" aria-labelledby="workflow-title">
          <div className="workflow-intro">
            <SectionHeading
              eyebrow="How it works"
              title="From signal to scale, without platform sprawl."
              description="A deliberate path from inventory to insight. Each layer removes operational noise so your team can focus on the campaign."
              id="workflow-title"
            />
            <ArrowLink href={platformUrl}>Open TwinBid</ArrowLink>
          </div>
          <ol className="workflow-rail">
            <li data-reveal>
              <span className="step-index">01</span>
              <div>
                <h3>Connect to the traffic ecosystem</h3>
                <p>Reach inventory aggregated from hundreds of advertising networks through one account.</p>
              </div>
              <span className="step-state">Traffic</span>
            </li>
            <li data-reveal>
              <span className="step-index">02</span>
              <div>
                <h3>Shape the campaign</h3>
                <p>Choose CPC or CPM, configure targeting, set budgets, and prepare the creative.</p>
              </div>
              <span className="step-state">Control</span>
            </li>
            <li data-reveal>
              <span className="step-index">03</span>
              <div>
                <h3>Filter and optimize</h3>
                <p>TwinBid filters suspicious activity and directs delivery toward the most relevant segments and sources.</p>
              </div>
              <span className="step-state">Intelligence</span>
            </li>
            <li data-reveal>
              <span className="step-index">04</span>
              <div>
                <h3>Read performance clearly</h3>
                <p>Review campaign statistics in the same workspace and scale what is working.</p>
              </div>
              <span className="step-state">Performance</span>
            </li>
          </ol>
        </section>

        <section className="features-section section-shell" id="capabilities" aria-labelledby="features-title">
          <SectionHeading
            eyebrow="Built for campaign velocity"
            title="Serious infrastructure, surprisingly direct to use."
            description="Every capability supports the same goal: fewer operational gaps between an idea, a live campaign, and the data that guides the next move."
            id="features-title"
          />
          <FeatureGrid />
        </section>

        <section className="creative-section section-shell" aria-labelledby="creative-title">
          <div className="creative-copy">
            <p className="eyebrow">Creative workflow</p>
            <h2 id="creative-title">Prepare the asset where the campaign lives.</h2>
            <p>
              Upload an image, select the right area, fit it to the advertising format,
              and preview the placement before moderation — all inside TwinBid.
            </p>
            <ul className="check-list">
              <li>Built-in image editing</li>
              <li>Format-aware cropping</li>
              <li>Placement preview</li>
            </ul>
          </div>
          <div className="creative-studio" aria-label="Illustration of the TwinBid creative preparation workflow" data-reveal>
            <div className="studio-toolbar">
              <span>Creative workspace</span>
              <span className="live-dot">Preview</span>
            </div>
            <div className="studio-canvas">
              <div className="crop-guides" aria-hidden="true"><i /><i /><i /><i /></div>
              <div className="studio-creative">
                <span>YOUR<br />CREATIVE</span>
                <small>Format-ready</small>
              </div>
            </div>
            <div className="studio-footer">
              <span>Canvas ratio</span>
              <strong>Adaptive</strong>
              <span className="studio-action">Preview placement →</span>
            </div>
          </div>
        </section>

        <section className="final-cta section-shell" id="start" aria-labelledby="cta-title">
          <div className="cta-orbit" aria-hidden="true"><i /><i /><i /></div>
          <p className="eyebrow">Ready when you are</p>
          <h2 id="cta-title">Put your next campaign in motion.</h2>
          <p>
            Join TwinBid and receive +25% on your first deposit. Start with one account,
            one balance, and one clear view of your advertising.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={platformUrl}>
              Create an account <span aria-hidden="true">→</span>
            </a>
            <a className="button button-secondary" href="https://t.me/GregTwinbid">
              Contact support
            </a>
          </div>
          <small>Offer and account terms are provided in the TwinBid platform.</small>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-grid">
          <div className="footer-brand">
            <a className="brand" href="#main" aria-label="TwinBid, back to top">
              <img src="/twinbid-mark.svg" width="40" height="40" alt="" loading="lazy" />
              <span translate="no">TwinBid</span>
            </a>
            <p>Traffic intelligence for focused advertising teams.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2>Platform</h2>
            <a href="#platform">Product</a>
            <a href="#workflow">How it works</a>
            <a href="#capabilities">Capabilities</a>
          </nav>
          <nav aria-label="Legal navigation">
            <h2>Company</h2>
            <a href="https://t.me/twinbid">Telegram</a>
            <a href="https://twinbid.io/legal#privacy">Privacy policy</a>
            <a href="https://twinbid.io/legal#terms">Terms of service</a>
          </nav>
          <div className="footer-action">
            <h2>Campaign workspace</h2>
            <a className="button button-secondary" href={platformUrl}>Sign in →</a>
          </div>
        </div>
        <div className="section-shell footer-bottom">
          <span>© 2026 TwinBid</span>
          <span>Built for performance advertising</span>
        </div>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
