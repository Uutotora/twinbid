const platformUrl = "https://twinbid.io/";

function NavigationLinks() {
  return (
    <>
      <a href="#platform">Product</a>
      <a href="#workflow">How it works</a>
      <a href="#capabilities">Capabilities</a>
    </>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <nav className="header-inner section-shell" aria-label="Main navigation">
        <a className="brand" href="#main" aria-label="TwinBid, back to top">
          <img src="/twinbid-mark.svg" width="36" height="36" alt="" />
          <span translate="no">TwinBid</span>
        </a>
        <div className="desktop-nav"><NavigationLinks /></div>
        <div className="header-actions">
          <a className="sign-in" href={platformUrl}>Sign in</a>
          <a className="button button-small button-primary" href={platformUrl}>Start now <span aria-hidden="true">→</span></a>
        </div>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">
            <span /><span />
          </summary>
          <div className="mobile-nav-panel">
            <NavigationLinks />
            <a href={platformUrl}>Sign in</a>
            <a className="button button-primary" href={platformUrl}>Start with TwinBid →</a>
          </div>
        </details>
      </nav>
    </header>
  );
}
