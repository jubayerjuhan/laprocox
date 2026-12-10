import type { Metadata } from "next";
import "./page.css";
import ContactForm from "./ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return (
    <div className="p-contact">
      <section className="ct">
        <div className="lx-grid">
          <h1 className="display-2" style={{ maxWidth: "8em" }}>
            Describe the thing. We’ll ask the rest.
          </h1>
          <div style={{ gridColumn: "8/13" }}></div>
          <div className="side">
            <ol className="next">
              <li>
                <span className="lx-ref">1</span>
                <span>A person who builds software reads your brief.</span>
              </li>
              <li>
                <span className="lx-ref">2</span>
                <span>You get our questions back in writing.</span>
              </li>
              <li>
                <span className="lx-ref">3</span>
                <span>
                  We talk for 30 minutes <span className="lx-tbc">[TO CONFIRM]</span>, then send a scope and a price. Or
                  we tell you who would suit you better.
                </span>
              </li>
            </ol>
            <div>
              <h2 className="heading-3">Prefer email?</h2>
              <p className="lx-ic" style={{ marginTop: "8px" }}>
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
                  <path d="M2.75 4.75H17.25V15.25H2.75ZM2.75 5 10 11.5 17.25 5" />
                </svg>
                <a className="lx-link" href="#">
                  hello@laprocox.com
                </a>{" "}
                <span className="lx-tbc">[TO CONFIRM]</span>
              </p>
              <p className="body-sm lx-2nd" style={{ marginTop: "6px" }}>
                বাংলায় লিখতে পারেন। You can write to us in Bangla.
              </p>
            </div>
          </div>
          <div className="lx-sheet sheet">
            <span className="lx-seated">Project brief</span>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
