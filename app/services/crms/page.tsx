import type { Metadata } from "next";
import Link from "next/link";
import "./page.css";

export const metadata: Metadata = { title: "CRMs" };

export default function Page() {
  return (
    <div className="p-crms">
      <section className="sv-h">
        <div className="lx-grid">
          <h1 className="display-2">A CRM shaped like the way you already sell.</h1>
          <div className="go">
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
          </div>
          <p className="lead">
            Most teams bend their process to fit the software, then keep the real numbers in a spreadsheet. We build it
            the other way round.
          </p>
        </div>
      </section>
      <section className="sv-draw lx-joint" style={{ "--run": "25%" } as React.CSSProperties}>
        <div className="lx-seat" data-theme="light">
          <span>Fig. 1</span>
          <span>Sample data</span>
        </div>
        <div className="lx-grid">
          <div className="sv-fig">
            <div className="in">
              <span className="lx-ref" style={{ left: "-12px", top: "102px" }}>
                1
              </span>
              <span className="lx-ref" style={{ left: "69%", top: "152px" }}>
                2
              </span>
              <span className="lx-ref" style={{ left: "calc(100% - 12px)", top: "152px" }}>
                3
              </span>
              <span className="lx-ref" style={{ left: "calc(100% - 226px)", top: "-12px" }}>
                4
              </span>
              <div className="ui crm" role="img" aria-label="Quote pipeline from a freight CRM, shown with sample data">
                <div className="ui-bar">
                  <b>Freight desk</b>
                  <span className="on">Quotes</span>
                  <span>Companies</span>
                  <span>Lanes</span>
                  <span>Reports</span>
                  <div className="ui-find">Find a lane or company</div>
                </div>
                <div className="ui-head">
                  <strong>Open quotes</strong>
                  <span className="ui-btn ui-btn--q">Filter</span>
                  <span className="ui-btn">New quote</span>
                </div>
                <div className="crm-stages">
                  <div>
                    <b>6</b>New
                  </div>
                  <div>
                    <b>9</b>Priced
                  </div>
                  <div>
                    <b>14</b>Sent
                  </div>
                  <div>
                    <b>5</b>Won
                  </div>
                </div>
                <table>
                  <tbody>
                    <tr>
                      <th>Ref</th>
                      <th>Company</th>
                      <th>Lane</th>
                      <th className="r">Value, USD</th>
                      <th>Stage</th>
                      <th>Owner</th>
                      <th>Next step</th>
                    </tr>
                    <tr>
                      <td className="mut">Q-2291</td>
                      <td>
                        <b>Halden Timber</b>
                      </td>
                      <td>Oslo → Hull</td>
                      <td className="r">18,400</td>
                      <td>
                        <span className="st b">Sent</span>
                      </td>
                      <td>Mira</td>
                      <td className="mut">Call Thu 10:00</td>
                    </tr>
                    <tr>
                      <td className="mut">Q-2290</td>
                      <td>
                        <b>Corrigan Glass</b>
                      </td>
                      <td>Cork → Boston</td>
                      <td className="r">42,150</td>
                      <td>
                        <span className="st ">Priced</span>
                      </td>
                      <td>Tomas</td>
                      <td className="mut">Send today</td>
                    </tr>
                    <tr className="sel">
                      <td className="mut">Q-2288</td>
                      <td>
                        <b>Aster & Dunn</b>
                      </td>
                      <td>Porto → Newark</td>
                      <td className="r">27,900</td>
                      <td>
                        <span className="st b">Sent</span>
                      </td>
                      <td>Mira</td>
                      <td className="mut">Chase Fri</td>
                    </tr>
                    <tr>
                      <td className="mut">Q-2285</td>
                      <td>
                        <b>Weller Optics</b>
                      </td>
                      <td>Hamburg → Austin</td>
                      <td className="r">9,730</td>
                      <td>
                        <span className="st g">Won</span>
                      </td>
                      <td>Ines</td>
                      <td className="mut">Book carrier</td>
                    </tr>
                    <tr>
                      <td className="mut">Q-2284</td>
                      <td>
                        <b>Pell Marine</b>
                      </td>
                      <td>Bergen → Halifax</td>
                      <td className="r">61,200</td>
                      <td>
                        <span className="st x">Overdue</span>
                      </td>
                      <td>Tomas</td>
                      <td>Reply, 2 days late</td>
                    </tr>
                    <tr>
                      <td className="mut">Q-2280</td>
                      <td>
                        <b>Lindqvist Paper</b>
                      </td>
                      <td>Gothenburg → Savannah</td>
                      <td className="r">33,480</td>
                      <td>
                        <span className="st ">Priced</span>
                      </td>
                      <td>Ines</td>
                      <td className="mut">Check fuel rate</td>
                    </tr>
                    <tr>
                      <td className="mut">Q-2279</td>
                      <td>
                        <b>Orchard Tools</b>
                      </td>
                      <td>Leeds → Chicago</td>
                      <td className="r">12,060</td>
                      <td>
                        <span className="st ">New</span>
                      </td>
                      <td>Mira</td>
                      <td className="mut">Price by Wed</td>
                    </tr>
                    <tr>
                      <td className="mut">Q-2277</td>
                      <td>
                        <b>Brandt Ceramics</b>
                      </td>
                      <td>Gdansk → Baltimore</td>
                      <td className="r">24,610</td>
                      <td>
                        <span className="st b">Sent</span>
                      </td>
                      <td>Ines</td>
                      <td className="mut">Call Mon 09:30</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <ol className="sv-notes">
            <li>
              <span className="lx-ref">1</span>
              <div>
                <b>Your stages, at their real size</b>Each bar is as wide as the number of quotes in it. A pile-up is
                visible from across the room.
              </div>
            </li>
            <li>
              <span className="lx-ref">2</span>
              <div>
                <b>A stage is a word first</b>Colour helps, the word decides. It still reads in a black-and-white
                printout.
              </div>
            </li>
            <li>
              <span className="lx-ref">3</span>
              <div>
                <b>No quote without a next step</b>Owner and next step are required, so nothing goes quiet by accident.
              </div>
            </li>
            <li>
              <span className="lx-ref">4</span>
              <div>
                <b>Search the way people ask</b>“Who do we know going Cork to Boston?” is a question the search box
                answers.
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section className="lx-section sv-first">
        <div className="lx-grid">
          <h2 className="heading-1">What is in a first version</h2>
          <div className="t lx-scroll">
            <table className="lx-table">
              <thead>
                <tr>
                  <th style={{ width: "24%" }}>Part</th>
                  <th style={{ width: "42%" }}>What it does</th>
                  <th>Also included</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">People and companies</th>
                  <td>Every contact, who knows them, and the whole history in one column</td>
                  <td className="lx-2nd">Import from spreadsheets or your current CRM</td>
                </tr>
                <tr>
                  <th scope="row">Pipeline</th>
                  <td>Your stages, your rules for moving between them</td>
                  <td className="lx-2nd">Automatic reminders when something sits too long</td>
                </tr>
                <tr>
                  <th scope="row">Quotes and documents</th>
                  <td>Priced, sent and signed without leaving the record</td>
                  <td className="lx-2nd">Your template, your numbering</td>
                </tr>
                <tr>
                  <th scope="row">Email</th>
                  <td>Sent and received mail filed against the right company</td>
                  <td className="lx-2nd">Gmail and Outlook</td>
                </tr>
                <tr>
                  <th scope="row">Reports</th>
                  <td>The five numbers you already look at every Monday</td>
                  <td className="lx-2nd">Export to a spreadsheet, always</td>
                </tr>
                <tr>
                  <th scope="row">Roles</th>
                  <td>Who can see, change and delete</td>
                  <td className="lx-2nd">A log of who did what</td>
                </tr>
              </tbody>
            </table>
            <p className="caption lx-2nd" style={{ marginTop: "14px" }}>
              A typical starting list. Yours is agreed in the scope, and may be shorter. Starting price: USD{" "}
              <span className="lx-tbc">[TO CONFIRM]</span>
            </p>
          </div>
        </div>
      </section>
      <section className="sv-buy">
        <div className="lx-grid">
          <div className="l">
            <h2 className="display-2">Sometimes you should buy one.</h2>
            <p>
              An off-the-shelf CRM costs less than anything we could build, and for plenty of companies it is the right
              answer. We will say so on the first call if it is yours.
            </p>
            <p>
              Custom starts to make sense when your team keeps a second system beside the first one, or when the way you
              sell is the reason customers pick you.
            </p>
          </div>
          <div className="r2">
            <h3 className="heading-3" style={{ marginBottom: "16px" }}>
              Buy one if
            </h3>
            <ul>
              <li>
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
                <span>You sell one thing, one way, to one kind of customer</span>
              </li>
              <li>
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
                <span>You have been trading for less than a year and the process still changes monthly</span>
              </li>
              <li>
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
                <span>Your team is happy in the tool and only the reports annoy you</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <nav className="sv-other" aria-label="Other services">
        <a href="#">
          <h3 className="heading-2">SaaS products</h3>
          <p className="body-sm lx-2nd">
            Accounts, billing, roles and the one feature people will pay for. Built to be sold.
          </p>
        </a>
        <a href="#">
          <h3 className="heading-2">Mobile apps</h3>
          <p className="body-sm lx-2nd">
            iPhone and Android from one codebase, including the admin side that keeps the app running.
          </p>
        </a>
        <a href="#">
          <h3 className="heading-2">Websites</h3>
          <p className="body-sm lx-2nd">
            Marketing sites, booking sites and shops, designed for your content and quick on a bad connection.
          </p>
        </a>
      </nav>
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
          <h2 className="display-2">Show us the spreadsheet.</h2>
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
