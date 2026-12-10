import type { Metadata } from "next";
import Link from "next/link";
import "./page.css";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return (
    <div className="p-about">
      <section className="nh ab-top">
        <div className="lx-grid">
          <h1 className="display-2">A small studio in Dhaka that writes its own code.</h1>
          <p className="lead lx-2nd">
            Laprocox designs and builds websites, mobile apps, CRMs and software products for founders and businesses.
            The people who scope your product are the people who build it.
          </p>
          <dl className="lx-titleblock ab-tb">
            <div>
              <dt>Studio</dt>
              <dd>Dhaka, Bangladesh</dd>
            </div>
            <div>
              <dt>Founded</dt>
              <dd>
                <span className="lx-tbc">[TO CONFIRM]</span>
              </dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>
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
          </dl>
        </div>
      </section>
      <div style={{ height: "96px" }}></div>
      <section className="lx-sunk pri">
        <div className="lx-grid">
          <h2 className="heading-1">How we work</h2>
          <ol>
            <li>
              <span className="spec">
                <svg
                  className="lx-icon"
                  width="22"
                  height="22"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M4.75 2.75H11V6.5H15.25V17.25H4.75ZM7.5 10H12.5M7.5 13.5H12.5" />
                </svg>
              </span>
              <div>
                <b>Write the scope first</b>
                <p>
                  A page of plain sentences beats a month of assumptions. If we cannot write it down, we are not ready
                  to build it.
                </p>
              </div>
            </li>
            <li>
              <span className="spec">
                <svg
                  className="lx-icon"
                  width="22"
                  height="22"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M2.75 2.75H10V5.5H13.25V13H2.75ZM6.5 13V17.25H17.25V9H13.25" />
                </svg>
              </span>
              <div>
                <b>Show the software</b>
                <p>You see a working link in the first week, and every week after. Opinions get settled by clicking.</p>
              </div>
            </li>
            <li>
              <span className="spec">
                <svg
                  className="lx-icon"
                  width="22"
                  height="22"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M3.5 10H16.5" />
                </svg>
              </span>
              <div>
                <b>Say what is left out</b>
                <p>Every scope has a list of things we are not building. It protects your budget and our promise.</p>
              </div>
            </li>
            <li>
              <span className="spec">
                <svg
                  className="lx-icon"
                  width="22"
                  height="22"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M10 3V12.5M5.5 8 10 12.5 14.5 8M3 16.5H17" />
                </svg>
              </span>
              <div>
                <b>Hand over the keys</b>
                <p>
                  The code, the hosting and the accounts are yours. Leaving us has to be easy, or staying means nothing.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section className="lx-ground tz">
        <div className="lx-grid">
          <div style={{ gridColumn: "1/6" }}>
            <h2 className="heading-1">Across time zones</h2>
            <p className="lead2 lx-2nd" style={{ marginTop: "20px", maxWidth: "30ch" }}>
              Most of the work is written down and happens in a build you can open any time. One call a week, at an hour
              that suits you.
            </p>
          </div>
          <div
            className="ch"
            role="img"
            aria-label="Office hours of Dhaka, London, New York and Sydney on one 24-hour line in UTC, December"
          >
            <div className="tzh">
              <span></span>
              <div>
                <span>00</span>
                <span>06</span>
                <span>12</span>
                <span>18</span>
                <span>24</span>
              </div>
            </div>
            <div className="tzr">
              <span>Dhaka</span>
              <div className="tzb">
                <i className="on" style={{ left: "12.500%", width: "37.500%" }}></i>
              </div>
            </div>
            <div className="tzr">
              <span>London</span>
              <div className="tzb">
                <i className="ov" style={{ left: "37.500%", width: "12.500%" }}></i>
                <i className="" style={{ left: "50.000%", width: "25.000%" }}></i>
              </div>
            </div>
            <div className="tzr">
              <span>New York</span>
              <div className="tzb">
                <i className="" style={{ left: "58.333%", width: "37.500%" }}></i>
              </div>
            </div>
            <div className="tzr">
              <span>Sydney</span>
              <div className="tzb">
                <i className="" style={{ left: "0.000%", width: "12.500%" }}></i>
                <i className="ov" style={{ left: "12.500%", width: "16.667%" }}></i>
                <i className="" style={{ left: "91.667%", width: "8.333%" }}></i>
              </div>
            </div>
            <p className="caption lx-2nd lx-ic" style={{ marginTop: "14px", alignItems: "flex-start", gap: "12px" }}>
              <svg
                className="lx-icon"
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M2.75 4.75H17.25V17.25H2.75ZM2.75 8.75H17.25M6.5 2.5V6.5M13.5 2.5V6.5" />
              </svg>
              <span>
                Office hours 09:00 to 18:00 local time, December, shown in UTC. Grey is overlap with Dhaka. New York has
                none, so the weekly call is at 10:00 there and 21:00 here. Guaranteed overlap hours{" "}
                <span className="lx-tbc">[TO CONFIRM]</span>
              </span>
            </p>
          </div>
        </div>
      </section>
      <section className="lx-ground ppl">
        <div className="lx-grid">
          <h2 className="heading-1">Who you will talk to</h2>
          <div className="g">
            <div className="lx-sheet">
              <span className="lx-seated">Scope and design</span>
              <h3 className="heading-3">
                Name <span className="lx-tbc">[TO CONFIRM]</span>
              </h3>
              <p className="body-sm lx-2nd" style={{ marginTop: "8px" }}>
                Writes the scope and draws every screen.
              </p>
            </div>
            <div className="lx-sheet">
              <span className="lx-seated">Engineering</span>
              <h3 className="heading-3">
                Name <span className="lx-tbc">[TO CONFIRM]</span>
              </h3>
              <p className="body-sm lx-2nd" style={{ marginTop: "8px" }}>
                Writes and tests the code you will own.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        className="lx-ground lx-joint cta"
        data-theme="dark"
        style={{ "--run": "33.333%" } as React.CSSProperties}
      >
        <div className="lx-seat" data-theme="light">
          <span>Next</span>
          <span>Your brief</span>
        </div>
        <div className="lx-grid" style={{ paddingBlock: "168px 120px" }}>
          <h2 className="display-2">Tell us what you need built.</h2>
          <div className="a">
            <Link className="lx-btn " href="/contact">
              Start a project
              <svg
                className="lx-icon"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M3 10H16.5M11 4.5 16.5 10 11 15.5" />
              </svg>
            </Link>
            <a className="lx-btn lx-btn--2nd " href="mailto:hello@laprocox.com">
              Email us instead
              <svg
                className="lx-icon"
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M2.75 4.75H17.25V15.25H2.75ZM2.75 5 10 11.5 17.25 5" />
              </svg>
            </a>
          </div>
          <p className="b lx-2nd">Three plain sentences are enough. We reply with questions.</p>
        </div>
      </section>
    </div>
  );
}
