import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="lx-footer" data-theme="dark">
      <div className="lx-grid">
        <div className="lx-footer__brand">
          <Logo height={34.1} width={179.3} />
          <p className="body-sm lx-2nd" style={{ marginTop: "20px", maxWidth: "30ch" }}>
            Custom websites, mobile apps, CRMs and software products.
          </p>
        </div>
        <nav className="lx-footer__nav" aria-label="Footer">
          <Link href="/services">Services</Link>
          <Link href="/work">Work</Link>
          <Link href="/process">Process</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <dl className="lx-titleblock">
          <div>
            <dt>Studio</dt>
            <dd>Dhaka, Bangladesh</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <span className="lx-ic">
                <svg
                  className="lx-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M2.75 4.75H17.25V15.25H2.75ZM2.75 5 10 11.5 17.25 5" />
                </svg>
                <span>hello@laprocox.com</span>
              </span>{" "}
              <span className="lx-tbc">[TO CONFIRM]</span>
            </dd>
          </div>
          <div>
            <dt>Local time</dt>
            <dd>UTC+6</dd>
          </div>
          <div>
            <dt>We work in</dt>
            <dd>English, Bangla</dd>
          </div>
          <div>
            <dt>Quotes in</dt>
            <dd>USD</dd>
          </div>
          <div>
            <dt>Registered as</dt>
            <dd>
              <span className="lx-tbc">[TO CONFIRM]</span>
            </dd>
          </div>
        </dl>
        <div className="lx-footer__legal">
          <span>© 2026 Laprocox</span>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}
