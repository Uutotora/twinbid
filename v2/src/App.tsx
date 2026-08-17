import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  Check,
  ChevronRight,
  Menu,
  MousePointer2,
  Play,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";

const platformUrl = "https://twinbid.io/";

const formats = [
  {
    name: "Popunder",
    index: "01",
    headline: "Own the moment.",
    copy: "Open a focused destination in a new browser context and give the offer the whole stage.",
    tag: "FULL ATTENTION",
  },
  {
    name: "Native",
    index: "02",
    headline: "Enter the flow.",
    copy: "Place creative inside the reading experience so the message feels useful, not interruptive.",
    tag: "CONTENT FIT",
  },
  {
    name: "Banner",
    index: "03",
    headline: "Stay in sight.",
    copy: "Run flexible display creative across global web inventory with clear CPC or CPM control.",
    tag: "GLOBAL DISPLAY",
  },
  {
    name: "In-page Push",
    index: "04",
    headline: "Prompt action.",
    copy: "Deliver a compact, focused message inside the active page—without a subscription prompt.",
    tag: "ACTIVE PAGE",
  },
];

const features = [
  { index: "01", title: "Traffic filtering", copy: "Keep campaign decisions focused on traffic that can move the outcome.", tone: "blue" },
  { index: "02", title: "Live analytics", copy: "Read spend, revenue and conversions beside the controls that shape delivery.", tone: "dark" },
  { index: "03", title: "AI creative tools", copy: "Prepare campaign assets faster and keep iteration inside the same operating flow.", tone: "white" },
  { index: "04", title: "Optional team support", copy: "Run self-service or bring in a TwinBid specialist when the campaign needs another pair of eyes.", tone: "dark" },
];

function Brand() {
  return (
    <span className="brand" translate="no">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
      TwinBid
    </span>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a href="#top" aria-label="TwinBid, back to top"><Brand /></a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <a href="#platform">Platform</a>
        <a href="#formats">Formats</a>
        <a href="#advantage">Why TwinBid</a>
      </nav>
      <div className="header-actions">
        <a className="login-link" href={platformUrl}>Log in</a>
        <a className="nav-cta" href={platformUrl}>Start a campaign <ArrowDownRight aria-hidden="true" /></a>
      </div>
      <button className="menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      {open ? (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <a href="#platform" onClick={() => setOpen(false)}>Platform</a>
          <a href="#formats" onClick={() => setOpen(false)}>Formats</a>
          <a href="#advantage" onClick={() => setOpen(false)}>Why TwinBid</a>
          <a href={platformUrl}>Start a campaign <ArrowRight aria-hidden="true" /></a>
        </nav>
      ) : null}
    </header>
  );
}

function GlowCursor() {
  const glowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    const glow = glowRef.current;
    if (!media.matches || !glow) return;
    let frame = 0;
    let x = -300;
    let y = -300;
    let nextX = x;
    let nextY = y;
    const move = (event: PointerEvent) => {
      nextX = event.clientX;
      nextY = event.clientY;
      glow.dataset.visible = "true";
    };
    const leave = () => { glow.dataset.visible = "false"; };
    const render = () => {
      x += (nextX - x) * .14;
      y += (nextY - y) * .14;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = requestAnimationFrame(render);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    render();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);
  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}

function FlowField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!canvas || !container || !media.matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width = 0;
    let height = 0;
    let frame = 0;
    let time = 0;
    let visible = true;
    const pointer = { x: .62, y: .54, tx: .62, ty: .54 };
    const streams = Array.from({ length: 22 }, (_, index) => ({
      offset: index / 21,
      speed: .45 + (index % 5) * .06,
      phase: index * .71,
      width: index % 5 === 0 ? 1.8 : .75,
    }));
    const resize = () => {
      const rect = container.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const onPointer = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = Math.max(.48, Math.min(.74, (event.clientX - rect.left) / rect.width));
      pointer.ty = Math.max(.32, Math.min(.7, (event.clientY - rect.top) / rect.height));
    };
    const draw = () => {
      if (visible) {
        time += .012;
        pointer.x += (pointer.tx - pointer.x) * .035;
        pointer.y += (pointer.ty - pointer.y) * .035;
        ctx.clearRect(0, 0, width, height);
        ctx.globalCompositeOperation = "lighter";
        streams.forEach((stream, index) => {
          const startY = height * (.12 + stream.offset * .78);
          const focusX = width * pointer.x;
          const focusY = height * pointer.y + Math.sin(time * 1.2 + stream.phase) * 12;
          const endY = focusY + (stream.offset - .5) * height * .22;
          const gradient = ctx.createLinearGradient(0, 0, width, 0);
          gradient.addColorStop(0, "rgba(48,72,255,0)");
          gradient.addColorStop(.42, index % 6 === 0 ? "rgba(110,132,255,.55)" : "rgba(54,80,255,.22)");
          gradient.addColorStop(.66, index % 6 === 0 ? "rgba(94,119,255,.8)" : "rgba(49,75,255,.34)");
          gradient.addColorStop(1, "rgba(34,56,185,0)");
          ctx.beginPath();
          ctx.moveTo(-40, startY);
          ctx.bezierCurveTo(width * .24, startY, focusX - width * .18, focusY, focusX, focusY);
          ctx.bezierCurveTo(focusX + width * .12, focusY, width * .84, endY, width + 40, endY);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = stream.width;
          ctx.stroke();
          const travel = (time * stream.speed + stream.phase) % 1;
          const px = travel < .62
            ? width * (travel / .62) * pointer.x
            : focusX + width * ((travel - .62) / .38) * (1 - pointer.x);
          const py = travel < .62
            ? startY + (focusY - startY) * Math.pow(travel / .62, 1.65)
            : focusY + (endY - focusY) * Math.pow((travel - .62) / .38, .72);
          ctx.beginPath();
          ctx.arc(px, py, index % 5 === 0 ? 2.6 : 1.4, 0, Math.PI * 2);
          ctx.fillStyle = index % 5 === 0 ? "rgba(173,188,255,.95)" : "rgba(71,99,255,.75)";
          ctx.fill();
        });
        const halo = ctx.createRadialGradient(width * pointer.x, height * pointer.y, 0, width * pointer.x, height * pointer.y, Math.min(width, height) * .24);
        halo.addColorStop(0, "rgba(62,88,255,.2)");
        halo.addColorStop(1, "rgba(62,88,255,0)");
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "source-over";
      }
      frame = requestAnimationFrame(draw);
    };
    resize();
    draw();
    const visibility = () => { visible = !document.hidden; };
    window.addEventListener("resize", resize, { passive: true });
    container.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  return <canvas ref={canvasRef} className="flow-field" aria-hidden="true" />;
}

function ProgressBar() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ref.current?.style.setProperty("--scroll", String(max > 0 ? window.scrollY / max : 0));
      frame = 0;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return <div className="progress-bar" aria-hidden="true"><span ref={ref} /></div>;
}

function PageReveal() {
  return (
    <div className="page-reveal" aria-hidden="true">
      <div className="reveal-panel reveal-panel-blue" />
      <div className="reveal-panel reveal-panel-ink" />
      <div className="reveal-brand"><Brand /><span>Performance traffic, reimagined.</span></div>
    </div>
  );
}

function MotionDirector() {
  useEffect(() => {
    const media = window.matchMedia("(min-width: 820px) and (prefers-reduced-motion: no-preference)");
    if (!media.matches) return;
    let cleanup = () => {};
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, triggerModule]) => {
      const gsap = gsapModule.default;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.from(element, {
            y: 24,
            opacity: 0,
            duration: .7,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 86%", once: true },
          });
        });

        gsap.to(".impact-word", {
          xPercent: -17,
          ease: "none",
          scrollTrigger: { trigger: ".impact", start: "top bottom", end: "bottom top", scrub: .8 },
        });

        gsap.fromTo(".engine-packet", { xPercent: -500 }, {
          xPercent: 520,
          ease: "none",
          stagger: .08,
          scrollTrigger: { trigger: ".engine-section", start: "top 75%", end: "bottom 25%", scrub: 1 },
        });

        gsap.from(".closing-line > span", {
          yPercent: 115,
          rotate: 2,
          duration: 1,
          stagger: .08,
          ease: "expo.out",
          scrollTrigger: { trigger: ".closing-title", start: "top 84%", once: true },
        });
      });
      cleanup = () => context.revert();
    });
    return () => cleanup();
  }, []);
  return null;
}

function CampaignSurface() {
  return (
    <div className="campaign-surface" aria-label="Illustrative TwinBid campaign workspace">
      <div className="surface-top">
        <Brand />
        <div><span className="live-dot" /> Campaign live</div>
        <button type="button" aria-label="Campaign options">•••</button>
      </div>
      <div className="surface-title">
        <div><small>CAMPAIGN</small><strong>Global Momentum</strong></div>
        <a href={platformUrl}>Open workspace <ArrowDownRight aria-hidden="true" /></a>
      </div>
      <div className="surface-body">
        <div className="surface-chart">
          <div className="chart-heading"><span>Conversions</span><strong>3,284 <small>+14.2%</small></strong></div>
          <div className="chart-bars" aria-hidden="true">
            {[28, 43, 34, 56, 48, 71, 64, 82, 75, 96, 88, 112].map((height, index) => <i key={index} style={{ "--height": `${height}px` } as React.CSSProperties} />)}
          </div>
          <div className="chart-labels"><span>01 AUG</span><span>NOW</span></div>
        </div>
        <div className="surface-stats">
          <article><small>SPEND</small><strong>$12,840</strong><span>+8.4%</span></article>
          <article><small>CPA</small><strong>$3.91</strong><span>−5.8%</span></article>
          <article><small>MODEL</small><strong>CPC</strong><span>ACTIVE</span></article>
        </div>
      </div>
    </div>
  );
}

function FormatStage({ active }: { active: number }) {
  const format = formats[active];
  return (
    <div className={`format-stage format-stage-${active}`} aria-live="polite">
      <div className="format-stage-head">
        <span>{format.index} / 04</span>
        <span>{format.tag}</span>
      </div>
      <div className="mock-browser">
        <div className="mock-browser-bar"><i /><i /><i /><span>campaign-preview.com</span></div>
        <div className="mock-page">
          <div className="mock-nav" /><div className="mock-headline" />
          <div className="mock-grid"><i /><i /><i /><i /><i /><i /></div>
        </div>
        <div className="ad-unit">
          <span>TWINBID / {format.name.toUpperCase()}</span>
          <strong>{format.headline}</strong>
          <div>See the offer <ArrowDownRight aria-hidden="true" /></div>
        </div>
      </div>
      <div className="format-stage-foot"><strong>{format.name}</strong><span>{format.copy}</span></div>
    </div>
  );
}

function FormatsSection() {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLElement | null>>([]);
  const visualRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 620px)");
    if (mobile.matches) {
      let frame = 0;
      const update = () => {
        const visual = visualRef.current;
        if (!visual) return;
        const rect = visual.getBoundingClientRect();
        const travel = Math.max(1, rect.height - window.innerHeight * .72);
        const progress = Math.max(0, Math.min(.999, (window.innerHeight * .28 - rect.top) / travel));
        setActive(Math.floor(progress * formats.length));
        frame = 0;
      };
      const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => {
        if (frame) cancelAnimationFrame(frame);
        window.removeEventListener("scroll", onScroll);
      };
    }
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(Number((visible.target as HTMLElement).dataset.format));
    }, { rootMargin: "-35% 0px -35% 0px", threshold: [0, .25, .5, .75, 1] });
    refs.current.forEach((element) => { if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, []);
  return (
    <section className="formats-section" id="formats" aria-labelledby="formats-title">
      <div className="formats-intro" data-reveal>
        <p className="eyebrow">AD FORMATS</p>
        <h2 id="formats-title">One campaign.<br /><span>Four ways in.</span></h2>
        <p>The format changes automatically as you move. The buying logic stays in one place.</p>
      </div>
      <div className="formats-layout">
        <div className="format-chapters">
          {formats.map((format, index) => (
            <article
              className={active === index ? "is-active" : ""}
              data-format={index}
              key={format.name}
              ref={(element) => { refs.current[index] = element; }}
            >
              <span>{format.index}</span>
              <div><h3>{format.name}</h3><p>{format.headline}</p></div>
              <ChevronRight aria-hidden="true" />
            </article>
          ))}
        </div>
        <div className="format-visual" ref={visualRef}><FormatStage active={active} /></div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <div className="site" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <PageReveal />
      <GlowCursor />
      <ProgressBar />
      <MotionDirector />
      <Header />

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <FlowField />
          <div className="hero-noise" aria-hidden="true" />
          <div className="hero-content">
            <p className="hero-kicker"><span /> Global web + in-app traffic</p>
            <h1 id="hero-title">
              <span className="hero-title-row"><span>Traffic, turned</span></span>
              <span className="hero-title-row hero-title-accent"><span>into growth.</span></span>
            </h1>
            <div className="hero-bottom">
              <p>Launch, track and optimize global performance campaigns from one intelligent platform.</p>
              <div className="hero-actions">
                <a className="primary-button" href={platformUrl}>Start a campaign <ArrowDownRight aria-hidden="true" /></a>
                <a className="text-button" href="#platform">See the platform <ArrowDown aria-hidden="true" /></a>
              </div>
            </div>
            <div className="hero-metric"><strong>2B</strong><span>available impressions<br />every day</span></div>
          </div>
          <div className="hero-scroll" aria-hidden="true"><MousePointer2 /><span>Scroll to run the system</span></div>
        </section>

        <section className="impact" aria-labelledby="impact-title">
          <div className="impact-word" aria-hidden="true">SIGNAL</div>
          <div className="impact-content">
            <p className="eyebrow">THE TWINBID DIFFERENCE</p>
            <h2 id="impact-title">More traffic is noise.<br />Better decisions are growth.</h2>
            <p>Hundreds of ad networks and more than one million websites become one market you can launch, measure and improve from a single account.</p>
            <div className="impact-stats">
              <div><strong>1M+</strong><span>websites</span></div>
              <div><strong>WEB + APP</strong><span>global inventory</span></div>
              <div><strong>CPC / CPM</strong><span>buying models</span></div>
            </div>
          </div>
        </section>

        <section className="platform-section" id="platform" aria-labelledby="platform-title">
          <div className="platform-heading" data-reveal>
            <p className="eyebrow">THE PRODUCT</p>
            <h2 id="platform-title">Everything that moves<br />a campaign. Together.</h2>
            <p>Campaign control and live results share one surface, so the next decision is always close.</p>
          </div>
          <div className="surface-wrap" data-reveal><CampaignSurface /></div>
          <div className="platform-ticker" aria-hidden="true"><div><span>LAUNCH</span><i /><span>TRACK</span><i /><span>FILTER</span><i /><span>OPTIMIZE</span><i /><span>LAUNCH</span><i /><span>TRACK</span><i /><span>FILTER</span><i /><span>OPTIMIZE</span><i /></div></div>
        </section>

        <section className="engine-section" aria-labelledby="engine-title">
          <div className="engine-heading" data-reveal>
            <p className="eyebrow">HOW IT WORKS</p>
            <h2 id="engine-title">Broad market in.<br /><span>Clear signal out.</span></h2>
          </div>
          <div className="engine-board">
            <div className="engine-side engine-input">
              <small>INPUT</small><strong>Global supply</strong>
              <span>Web</span><span>In-app</span><span>Ad networks</span>
            </div>
            <div className="engine-core">
              <Brand />
              <div className="engine-process"><span>FILTER</span><span>ROUTE</span><span>LEARN</span></div>
              <div className="engine-line"><i className="engine-packet" /><i className="engine-packet" /><i className="engine-packet" /></div>
            </div>
            <div className="engine-side engine-output">
              <small>OUTPUT</small><strong>Campaign signal</strong>
              <span><Check /> Conversions</span><span><Check /> Spend</span><span><Check /> Revenue</span>
            </div>
          </div>
        </section>

        <FormatsSection />

        <section className="advantage-section" id="advantage" aria-labelledby="advantage-title">
          <div className="advantage-heading" data-reveal>
            <p className="eyebrow">BUILT TO OUTMOVE</p>
            <h2 id="advantage-title">Less friction.<br />More leverage.</h2>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className={`feature-card feature-${feature.tone}`} key={feature.title} data-reveal>
                <span>{feature.index}</span>
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
                <ArrowDownRight aria-hidden="true" />
              </article>
            ))}
            <article className="feature-card feature-demo" data-reveal>
              <div className="demo-pulse"><Play aria-hidden="true" /></div>
              <span>05</span><h3>One live workspace</h3><p>From first setup to the next optimization move.</p>
            </article>
          </div>
        </section>

        <section className="closing-section" aria-labelledby="closing-title">
          <div className="closing-glow" aria-hidden="true" />
          <p className="eyebrow">READY WHEN YOU ARE</p>
          <h2 className="closing-title" id="closing-title">
            <span className="closing-line"><span>Make every</span></span>
            <span className="closing-line"><span>click count.</span></span>
          </h2>
          <p>Get +25% on your first deposit and put the full TwinBid platform to work.</p>
          <a className="primary-button primary-button-light" href={platformUrl}>Launch your campaign <ArrowDownRight aria-hidden="true" /></a>
          <div className="closing-badges"><span><ShieldCheck /> Traffic filtering</span><span><Sparkles /> AI creative tools</span><span><Zap /> Live analytics</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <div><Brand /><p>Global performance traffic,<br />controlled from one platform.</p></div>
        <nav aria-label="Footer navigation"><a href="#platform">Platform</a><a href="#formats">Formats</a><a href="#advantage">Why TwinBid</a></nav>
        <div className="footer-action"><span>Ready to move?</span><a href={platformUrl}>Start a campaign <ArrowRight aria-hidden="true" /></a></div>
        <div className="footer-bottom"><span>© 2026 TwinBid</span><span>Global web + in-app traffic</span></div>
      </footer>
    </div>
  );
}
