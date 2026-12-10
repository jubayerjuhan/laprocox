import type { Metadata } from "next";
import Link from "next/link";
import "./page.css";

export const metadata: Metadata = { title: "Brief sent" };

export default function Page() {
  return (
    <div className="p-sent">
      <section className="sent">
        <div className="lx-grid">
          <h1 className="display-2">Brief sent. A person will read it.</h1>
          <div className="x">
            <ol className="next" style={{ marginBottom: "40px" }}>
              <li
                className="lx-2nd"
                style={{
                  display: "grid",
                  gridTemplateColumns: "24px 1fr",
                  gap: "14px",
                  padding: "12px 0",
                  borderTop: "1px solid var(--line)",
                }}
              >
                <span className="lx-ref">1</span>
                <span>A person who builds software reads your brief.</span>
              </li>
              <li
                className="lx-2nd"
                style={{
                  display: "grid",
                  gridTemplateColumns: "24px 1fr",
                  gap: "14px",
                  padding: "12px 0",
                  borderTop: "1px solid var(--line)",
                }}
              >
                <span className="lx-ref">2</span>
                <span>
                  You get our questions back in writing within <span className="lx-tbc">[TO CONFIRM]</span>.
                </span>
              </li>
              <li
                className="lx-2nd"
                style={{
                  display: "grid",
                  gridTemplateColumns: "24px 1fr",
                  gap: "14px",
                  padding: "12px 0",
                  borderTop: "1px solid var(--line)",
                }}
              >
                <span className="lx-ref">3</span>
                <span>
                  We talk for 30 minutes, then send a scope and a price, or tell you who would suit you better.
                </span>
              </li>
            </ol>
            <Link className="lx-link--go lx-link " href="/process">
              <span>Read how we work</span>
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
          </div>
          <div className="lx-sheet lx-toast lx-toast--ink" role="status">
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
              <path d="M3.5 10.5 8 15 16.5 5.5" />
            </svg>
            <div>
              <b>Brief sent</b>To hello@laprocox.com <span className="lx-tbc">[TO CONFIRM]</span>. A copy is on its way
              to your inbox.
            </div>
            <button className="lx-x" aria-label="Dismiss">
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
                <path d="M4.5 4.5 15.5 15.5M15.5 4.5 4.5 15.5" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
