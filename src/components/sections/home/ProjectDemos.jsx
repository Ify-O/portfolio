// Animated project previews. Pure CSS animation (see .demo-* in
// components.css); everything stops for people who prefer reduced motion.
// Messages are made-up examples, not real customer data.

import kiakiaLogo from "../../../assets/kiakia-logo.svg";
import trinillianLogo from "../../../assets/trinillian-logo.svg";
import trinSite1 from "../../../assets/trinillian-site-1.jpg";
import trinSite2 from "../../../assets/trinillian-site-2.jpg";
import trinSite3 from "../../../assets/trinillian-site-3.jpg";
import trinSite4 from "../../../assets/trinillian-site-4.jpg";

const TRIN_SITE = [trinSite1, trinSite2, trinSite3, trinSite4];

export function KiakiaDemo() {
  return (
    <div className="project-image demo demo-kiakia" aria-hidden="true">
      <div className="kk-app">
        <div className="kk-bar">
          <img src={kiakiaLogo} alt="" />
          <span>Kiakia</span>
          <span className="kk-badge">3</span>
        </div>

        <div className="kk-agent">
          <img className="kk-avatar" src={kiakiaLogo} alt="" />
          <div className="kk-bubbles">
            <p className="kk-say kk-say-1">What can I help you with today?</p>
            <p className="kk-say kk-say-2">You've got 3 new messages.</p>
          </div>
        </div>

        <ul className="kk-list">
          <li style={{ "--i": 0 }}>
            <b>Telegram</b> Is the gold set still available?
          </li>
          <li style={{ "--i": 1 }}>
            <b>Email</b> Can you send your price list?
          </li>
          <li style={{ "--i": 2 }}>
            <b>Voice note</b> 0:12, transcribed
          </li>
        </ul>

        <div className="kk-draft">
          <span>Draft reply ready</span>
          <b>Review and send</b>
        </div>
      </div>
    </div>
  );
}

export function TrinillianDemo() {
  return (
    <div className="project-image demo demo-trin" aria-hidden="true">
      <div className="tr-window">
        <div className="tr-bar">
          <i />
          <i />
          <i />
          <span>Client site · Trinillian Digital</span>
        </div>

        <div className="tr-body">
          <div className="tr-brand">
            <img src={trinillianLogo} alt="" />
            <div>
              <b>Book a call</b>
              <small>Trinillian Digital</small>
            </div>
          </div>

          <div className="tr-form">
            <span className="tr-field" style={{ "--i": 0 }}>
              Name <em />
            </span>
            <span className="tr-field" style={{ "--i": 1 }}>
              Email <em />
            </span>
            <span className="tr-field" style={{ "--i": 2 }}>
              Date <em />
            </span>
          </div>

          <ul className="tr-checks">
            <li style={{ "--i": 0 }}>Encrypted with AES-256-GCM</li>
            <li style={{ "--i": 1 }}>Booking confirmed by email</li>
            <li style={{ "--i": 2 }}>Two-factor admin sign-in</li>
          </ul>
        </div>
      </div>

      <div className="tr-site">
        <div className="tr-bar">
          <i />
          <i />
          <i />
          <span>trinillian digital · home</span>
        </div>
        <div className="tr-site-view">
          <div className="tr-site-strip">
            {TRIN_SITE.map((src) => (
              <img key={src} src={src} alt="" width="800" height="500" loading="lazy" decoding="async" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScrollShot({ src, title }) {
  return (
    <div className="project-image demo demo-scroll">
      <div className="ss-bar">
        <i />
        <i />
        <i />
      </div>
      <div className="ss-view">
        <img src={src} alt={`${title}, scrolling preview`} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}
