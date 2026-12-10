import type { Metadata } from "next";
import Link from "next/link";
import "./page.css";

export const metadata: Metadata = { title: "Services" };

export default function Page() {
  return (
    <div className="p-services">
      <section className="nh">
        <div className="lx-grid">
          <h1 className="display-2">Four kinds of software, built from scratch.</h1>
          <p className="lead lx-2nd">
            Pick the nearest one. If your project sits between two, that is normal, and we scope it as one.
          </p>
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
            <Link className="lx-btn lx-btn--2nd " href="/process">
              How we work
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
        </div>
      </section>
      <div style={{ height: "24px" }}></div>
      <section className="lx-ground lx-section sv sv1">
        <div className="lx-grid" style={{ alignItems: "end" }}>
          <div className="tx">
            <span className="n">
              <span className="lx-ic">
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
                  <path d="M2.75 2.75H13.75V4.75H17.25V17.25H2.75ZM2.75 8H17.25M5.75 11.25H10.5M5.75 14H8.5" />
                </svg>
                <span>2.1</span>
              </span>
            </span>
            <h2 className="display-3">Websites</h2>
            <p>
              Marketing sites, booking sites and shops, designed around your content. We write the pages, the admin and
              the code, and aim for pages that open quickly on a poor connection.
            </p>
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
                <span>Pages you can edit yourself, without calling us</span>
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
                <span>Booking, payments or a shop, if the site needs one</span>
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
                <span>Written to load quickly on a phone</span>
              </li>
            </ul>
            <Link className="lx-link--go lx-link go" href="/process">
              <span>What a website project looks like</span>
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
          <div className="fg">
            <div className="lx-sheet lx-sheet--sunk" style={{ padding: "0" }}>
              <span className="lx-seated">Sample data</span>
              <div style={{ padding: "72px 24px 24px" }}>
                <div className="ui tt" role="img" aria-label="Ferry timetable website, shown with sample data">
                  <div className="tt-hero">
                    <nav>
                      <b>Sound Ferries</b>
                      <span>Timetable</span>
                      <span>Vehicles</span>
                      <span>My booking</span>
                    </nav>
                    <strong>Next boat to Skerry leaves at 13:15</strong>
                    <div className="tt-form">
                      <div>
                        <small>From</small>Mainland
                      </div>
                      <div>
                        <small>To</small>Skerry
                      </div>
                      <div>
                        <small>Date</small>Tue 13 Oct
                      </div>
                      <div>Book</div>
                    </div>
                  </div>
                  <table>
                    <tbody>
                      <tr>
                        <th>Leaves</th>
                        <th>Arrives</th>
                        <th>Sea</th>
                        <th className="r">Foot passenger</th>
                      </tr>
                      <tr>
                        <td>07:10</td>
                        <td>08:35</td>
                        <td>Calm</td>
                        <td className="r" style={{ paddingRight: "24px" }}>
                          $32
                        </td>
                      </tr>
                      <tr>
                        <td>09:40</td>
                        <td>11:05</td>
                        <td>Calm</td>
                        <td className="r" style={{ paddingRight: "24px" }}>
                          $32
                        </td>
                      </tr>
                      <tr style={{ fontWeight: "700" }}>
                        <td>13:15</td>
                        <td>14:45</td>
                        <td>Choppy</td>
                        <td className="r" style={{ paddingRight: "24px" }}>
                          $28
                        </td>
                      </tr>
                      <tr>
                        <td>17:50</td>
                        <td>19:15</td>
                        <td>Calm</td>
                        <td className="r" style={{ paddingRight: "24px" }}>
                          $36
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="lx-ground lx-joint sv sv2"
        data-theme="dark"
        style={{ "--run": "33.333%" } as React.CSSProperties}
      >
        <div className="lx-seat" data-theme="light">
          <span>Sheet 2</span>
          <span>Mobile apps</span>
        </div>
        <div className="lx-grid" style={{ paddingTop: "0", alignItems: "end" }}>
          <div className="fg">
            <div>
              <div
                className="ui phone"
                style={{ height: "580px" }}
                role="img"
                aria-label="Delivery driver app, shown with sample data"
              >
                <div className="sb">
                  <span>13:20</span>
                  <span>Route 12</span>
                </div>
                <div className="ph">
                  <strong>Stop 4 of 11</strong>
                  <span className="mut">On time. Next break 14:30</span>
                </div>
                <div className="card">
                  <span className="st b">Arriving</span>
                  <strong style={{ marginTop: "8px" }}>Holm Dental Supply</strong>21 Canal Row, side door
                  <small style={{ marginTop: "6px" }}>8 boxes. Ask for Ruth at the desk.</small>
                  <span className="ui-btn">Confirm delivery</span>
                </div>
                <ol style={{ listStyle: "none", margin: "0", padding: "0" }}>
                  <li>
                    <span className="mut">5</span>
                    <b>
                      Quay House<small>14 boxes</small>
                    </b>
                    <span>13:50</span>
                  </li>
                  <li>
                    <span className="mut">6</span>
                    <b>
                      Marlow Street 88<small>2 pallets</small>
                    </b>
                    <span>14:15</span>
                  </li>
                  <li>
                    <span className="mut">7</span>
                    <b>
                      St Anne’s School<small>6 boxes</small>
                    </b>
                    <span>14:40</span>
                  </li>
                  <li>
                    <span className="mut">8</span>
                    <b>
                      Fenwick Bakery<small>1 pallet</small>
                    </b>
                    <span>15:05</span>
                  </li>
                  <li>
                    <span className="mut">9</span>
                    <b>
                      Dock Road 3<small>9 boxes</small>
                    </b>
                    <span>15:30</span>
                  </li>
                </ol>
              </div>
            </div>
            <div style={{ marginTop: "96px" }}>
              <div className="ui phone" role="img" aria-label="Proof of delivery screen, shown with sample data">
                <div className="sb">
                  <span>13:26</span>
                  <span>Route 12</span>
                </div>
                <div className="ph">
                  <strong>Holm Dental Supply</strong>
                  <span className="mut">Stop 4. Count, then sign.</span>
                </div>
                <ol style={{ listStyle: "none", margin: "0", padding: "0" }}>
                  <li>
                    <span style={{ color: "var(--product-green)" }}>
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
                        <path d="M3.5 10.5 8 15 16.5 5.5" />
                      </svg>
                    </span>
                    <b>
                      Gloves, medium<small>5 boxes</small>
                    </b>
                    <span>5 / 5</span>
                  </li>
                  <li>
                    <span style={{ color: "var(--product-green)" }}>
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
                        <path d="M3.5 10.5 8 15 16.5 5.5" />
                      </svg>
                    </span>
                    <b>
                      Sterile wrap<small>2 boxes</small>
                    </b>
                    <span>2 / 2</span>
                  </li>
                  <li>
                    <span style={{ color: "var(--product-red)" }}>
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
                        <path d="M10 3.5V12M10 14.5V17" />
                      </svg>
                    </span>
                    <b>
                      Mouth mirrors<small>1 box, damaged</small>
                    </b>
                    <span>0 / 1</span>
                  </li>
                </ol>
                <div
                  style={{
                    margin: "12px 14px",
                    border: "1px solid #c3c8d0",
                    borderRadius: "8px",
                    padding: "10px 12px",
                  }}
                >
                  <small>Signed by Ruth Holm</small>
                  <svg
                    width="220"
                    height="84"
                    viewBox="0 0 220 84"
                    fill="none"
                    stroke="#16181d"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <path d="M14 62C26 30 34 12 42 14s-4 26-14 32c14-4 22 2 26 16 6-14 12-16 14-12s-2 12 4 12 10-14 12-14-4 16 4 14 14-40 18-40-12 44-6 42 6-16 12-16 2 16 10 14M150 20c-4 16-8 32-8 44M176 18c-4 14-8 32-8 46M142 42c10-2 22-2 32-4M184 60c4-2 14-4 24-12" />
                  </svg>
                </div>
                <div style={{ margin: "auto 14px 18px" }}>
                  <span className="ui-btn ui-btn--q" style={{ width: "100%", height: "44px", marginBottom: "8px" }}>
                    Report damage
                  </span>
                  <span className="ui-btn" style={{ width: "100%", height: "46px", fontSize: "15px" }}>
                    Finish stop
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="tx">
            <span className="n">
              <span className="lx-ic">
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
                  <path d="M5.75 2.75H11V5.5H14.25V17.25H5.75ZM8.5 14.5H11.5" />
                </svg>
                <span>2.2</span>
              </span>
            </span>
            <h2 className="display-3">Mobile apps</h2>
            <p>
              iPhone and Android from one codebase, plus the admin side that keeps the app running. Built for the person
              holding it, in the situation they are really in.
            </p>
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
                <span>One team, one codebase, both phones</span>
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
                <span>Works with a weak or missing signal where it has to</span>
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
                <span>A web admin so your team can run it</span>
              </li>
            </ul>
            <Link className="lx-link--go lx-link go" href="/process">
              <span>What an app project looks like</span>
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
        </div>
      </section>
      <section className="lx-sunk sv sv3">
        <div className="lx-grid" style={{ alignItems: "center" }}>
          <div className="tx">
            <span className="n">
              <span className="lx-ic">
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
                  <path d="M2.75 2.75H13.75V4.75H17.25V17.25H2.75ZM2.75 8H17.25M2.75 12.6H17.25M8 8V17.25" />
                </svg>
                <span>2.3</span>
              </span>
            </span>
            <h2 className="display-3">CRMs</h2>
            <p>A customer system shaped like your sales process, with your stages, your words and your reports.</p>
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
                <span>Your stages, not a template’s</span>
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
                <span>Import from the spreadsheets you use today</span>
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
                <span>Reports for the numbers you already check</span>
              </li>
            </ul>
            <Link className="lx-link--go lx-link go" href="/services/crms">
              <span>See the CRM service</span>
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
          <div className="fg">
            <div style={{ padding: "0 0 0 0" }}>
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
                    <tr>
                      <td className="mut">Q-2274</td>
                      <td>
                        <b>Novak Cycles</b>
                      </td>
                      <td>Trieste → Seattle</td>
                      <td className="r">38,900</td>
                      <td>
                        <span className="st g">Won</span>
                      </td>
                      <td>Mira</td>
                      <td className="mut">Send papers</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="lx-ground sv sv4">
        <div className="lx-grid">
          <div className="tx">
            <span className="n">
              <span className="lx-ic">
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
                  <path d="M2.75 2.75H10V5.5H13.25V13H2.75ZM6.5 13V17.25H17.25V9H13.25" />
                </svg>
                <span>2.4</span>
              </span>
            </span>
            <h2 className="display-3">SaaS products</h2>
            <p>
              Accounts, billing, roles and the one feature people will pay for. Built to be sold, so the plumbing is
              done properly from day one.
            </p>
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
                <span>Sign-up, plans and invoices</span>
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
                <span>Teams and roles, so one customer can invite their staff</span>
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
                <span>An admin view for you, not only for customers</span>
              </li>
            </ul>
            <Link className="lx-link--go lx-link go" href="/process">
              <span>What a SaaS project looks like</span>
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
          <div className="fg">
            <div className="ui" role="img" aria-label="Dispatch board for field engineers, shown with sample data">
              <div className="ui-bar">
                <b>Dispatch</b>
                <span className="on">Today</span>
                <span>Week</span>
                <span>Engineers</span>
                <span>Parts</span>
                <div className="ui-find">Find a job or address</div>
              </div>
              <div className="ui-head">
                <strong>Tuesday 13 October</strong>
                <span className="st g">7 done</span>
                <span className="st b">3 on site</span>
                <span className="st x">1 late</span>
                <span className="ui-btn" style={{ marginLeft: "8px" }}>
                  Add job
                </span>
              </div>
              <div className="dsp">
                <div className="dsp-lanes">
                  <div className="dsp-hours">
                    <span>08:00</span>
                    <span>09:00</span>
                    <span>10:00</span>
                    <span>11:00</span>
                    <span>12:00</span>
                    <span></span>
                    <span>14:00</span>
                    <span>15:00</span>
                    <span>16:00</span>
                    <span>17:00</span>
                  </div>
                  <div className="dsp-row">
                    <span>
                      Amara O.<small>North</small>
                    </span>
                    <div className="job g" style={{ left: "5.0%", width: "calc(20% - 3px)" }}>
                      <b>Boiler service</b>Done 10:20
                    </div>
                    <div className="job g" style={{ left: "30%", width: "calc(18.0% - 3px)" }}>
                      <b>Leak, kitchen</b>Done 12:45
                    </div>
                    <div className="job b" style={{ left: "50%", width: "calc(25.0% - 3px)" }}>
                      <b>Pump replacement</b>On site
                    </div>
                    <div className="job " style={{ left: "80%", width: "calc(15.0% - 3px)" }}>
                      <b>Inspection</b>16:00
                    </div>
                  </div>
                  <div className="dsp-row">
                    <span>
                      Jonas B.<small>Harbour</small>
                    </span>
                    <div className="job g" style={{ left: "10%", width: "calc(25.0% - 3px)" }}>
                      <b>Valve swap</b>Done 11:30
                    </div>
                    <div className="job x" style={{ left: "40%", width: "calc(15.0% - 3px)" }}>
                      <b>Alarm fault</b>32 min late
                    </div>
                    <div className="job " style={{ left: "60%", width: "calc(30% - 3px)" }}>
                      <b>Radiator install</b>14:00
                    </div>
                  </div>
                  <div className="dsp-row">
                    <span>
                      Petra K.<small>East</small>
                    </span>
                    <div className="job g" style={{ left: "0%", width: "calc(32.0% - 3px)" }}>
                      <b>Heat pump, stage 1</b>Done 11:10
                    </div>
                    <div className="job b" style={{ left: "40%", width: "calc(30% - 3px)" }}>
                      <b>Heat pump, stage 2</b>On site
                    </div>
                    <div className="job " style={{ left: "75.0%", width: "calc(15.0% - 3px)" }}>
                      <b>Handover</b>15:30
                    </div>
                  </div>
                  <div className="dsp-row">
                    <span>
                      Sami R.<small>South</small>
                    </span>
                    <div className="job g" style={{ left: "20%", width: "calc(20% - 3px)" }}>
                      <b>Gas check</b>Done 11:55
                    </div>
                    <div className="job b" style={{ left: "46.0%", width: "calc(16.0% - 3px)" }}>
                      <b>Meter move</b>On site
                    </div>
                    <div className="job " style={{ left: "70%", width: "calc(24.0% - 3px)" }}>
                      <b>Boiler service</b>15:00
                    </div>
                  </div>
                  <div className="dsp-row">
                    <span>
                      Lena V.<small>West</small>
                    </span>
                    <div className="job g" style={{ left: "5.0%", width: "calc(15.0% - 3px)" }}>
                      <b>No hot water</b>Done 09:50
                    </div>
                    <div className="job g" style={{ left: "25.0%", width: "calc(20% - 3px)" }}>
                      <b>Pipe repair</b>Done 12:30
                    </div>
                    <div className="job " style={{ left: "60%", width: "calc(20% - 3px)" }}>
                      <b>Survey</b>14:00
                    </div>
                  </div>
                  <div className="now" style={{ left: "calc(124px + (100% - 124px)*.533)" }}>
                    <i>13:20</i>
                  </div>
                </div>
                <div className="dsp-side">
                  <b>Not assigned, 3</b>
                  <div>
                    <b>Burst pipe</b>
                    <span className="st x">Today</span> East, 2 h
                  </div>
                  <div>
                    <b>Annual service</b>
                    <span className="mut">By Friday. North, 1 h</span>
                  </div>
                  <div>
                    <b>Thermostat swap</b>
                    <span className="mut">By Friday. West, 1 h</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="lx-sunk no">
        <div className="lx-grid">
          <h2 className="heading-1">What we leave out</h2>
          <div className="c">
            <div>
              <h3 className="heading-3">We do not</h3>
              <ul>
                <li className="lx-ic2">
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
                    <path d="M4.5 4.5 15.5 15.5M15.5 4.5 4.5 15.5" />
                  </svg>
                  <span>Resell a template and call it custom</span>
                </li>
                <li className="lx-ic2">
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
                    <path d="M4.5 4.5 15.5 15.5M15.5 4.5 4.5 15.5" />
                  </svg>
                  <span>Start building before you have approved a written scope</span>
                </li>
                <li className="lx-ic2">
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
                    <path d="M4.5 4.5 15.5 15.5M15.5 4.5 4.5 15.5" />
                  </svg>
                  <span>Hide the price until the end of a call</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="heading-3">You may be better off elsewhere if</h3>
              <ul>
                <li className="lx-ic2">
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
                    <path d="M10 3.5V12M10 14.5V17" />
                  </svg>
                  <span>A ready-made tool already does the job</span>
                </li>
                <li className="lx-ic2">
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
                    <path d="M10 3.5V12M10 14.5V17" />
                  </svg>
                  <span>
                    You need a team inside your office every day <span className="lx-tbc">[TO CONFIRM]</span>
                  </span>
                </li>
                <li className="lx-ic2">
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
                    <path d="M10 3.5V12M10 14.5V17" />
                  </svg>
                  <span>You want a fixed price with no written scope</span>
                </li>
              </ul>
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
