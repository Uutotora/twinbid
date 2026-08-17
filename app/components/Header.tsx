import { ArrowUpRight } from "lucide-react";
import { ThemeSwitcher } from "./ThemeSwitcher";

const platformUrl = "https://twinbid.io/";

function NavigationLinks() {
  return <><a href="#product">Product</a><a href="#formats">Formats</a><a href="#workflow">How it works</a><a href="#capabilities">Capabilities</a></>;
}

export function Header() {
  return (
    <header className="site-header">
      <nav className="header-inner page-shell" aria-label="Main navigation">
        <a className="brand" href="#main" aria-label="TwinBid, back to top">
          <img src="/twinbid-mark.svg" width="36" height="36" alt="" />
          <span translate="no">TwinBid</span>
        </a>
        <div className="desktop-nav"><NavigationLinks /></div>
        <ThemeSwitcher />
        <div className="header-actions">
          <a className="sign-in" href={platformUrl}>Sign in</a>
          <a className="nav-cta" href={platformUrl}>Start now <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu"><span /><span /></summary>
          <div className="mobile-nav-panel">
            <NavigationLinks />
            <a href={platformUrl}>Sign in</a>
            <a className="nav-cta" href={platformUrl}>Start with TwinBid <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </details>
      </nav>
    </header>
  );
}
