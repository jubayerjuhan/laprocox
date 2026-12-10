import Link from "next/link";
import "./page.css";

export default function Page() {
  return (
    <div className="p-main">
      <section className="hero">
        <div className="lx-grid">
          <h1 className="display-1">
            Custom software, <br className="d" />
            built from scratch.
          </h1>
          <div className="hero-mark" aria-hidden="true">
            <svg viewBox="0 0 340 300" width="340" height="300">
              <g transform="translate(64 24)">
                <path className="pa" d="M0 0H91V117H130V156H0Z" fill="currentColor" />
                <path className="pb" d="M0 169H143V117H208V208H0Z" fill="currentColor" />
                <rect className="scan" x="0" y="0" width="3" height="208" fill="var(--surface)" />
              </g>
              <path className="dm" d="M64.5 252V262M272.5 252V262M64 257.5H272" stroke="currentColor" fill="none" />
              <text x="168" y="284" textAnchor="middle">
                16 units
              </text>
              <path className="dm" d="M36 24.5H46M36 232.5H46M41.5 24V232" stroke="currentColor" fill="none" />
              <text x="26" y="132" textAnchor="end">
                16
              </text>
              <text x="272" y="16" textAnchor="end">
                Fig. 0
              </text>
            </svg>
          </div>
        </div>
        <div className="hero-l" data-theme="dark">
          <div className="hero-line" aria-hidden="true">
            <ol>
              <li>Scope</li>
              <li>Design</li>
              <li>Build</li>
              <li>Test</li>
              <li>Launch</li>
              <i></i>
            </ol>
          </div>
          <div className="hero-cut" data-theme="light">
            <p className="lead">We build your product. Idea to launch. Nothing off a shelf.</p>
            <div>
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
              <Link className="lx-btn lx-btn--2nd " href="/work">
                See the work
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
                  <path d="M10 3V16.5M4.5 11 10 16.5 15.5 11" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="lx-grid">
            <div className="hero-crm">
              <div className="lx-dim hero-dim">Quote desk for a freight broker, 7 columns</div>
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
                    <tr>
                      <td className="mut">Q-2271</td>
                      <td>
                        <b>Tarn Outdoor</b>
                      </td>
                      <td>Glasgow → Denver</td>
                      <td className="r">15,320</td>
                      <td>
                        <span className="st ">Priced</span>
                      </td>
                      <td>Tomas</td>
                      <td className="mut">Check weight</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="hero-ph">
              <div
                className="ui phone"
                style={{ height: "512px" }}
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
                </ol>
              </div>
              <p className="lx-note n1">The next stop is the biggest thing on screen.</p>
              <p className="lx-note">One large button, because the driver is wearing gloves.</p>
              <p className="lx-note n3">Built to work with a weak or missing signal.</p>
            </div>
          </div>
          <div className="hero-mini-w">
            <div className="lx-dim">Quote desk, sample data</div>
            <div
              className="ui hero-mini"
              role="img"
              aria-label="Quote pipeline summary from a freight CRM, shown with sample data"
            >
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
                    <th>Company</th>
                    <th>Lane</th>
                    <th>Stage</th>
                  </tr>
                  <tr>
                    <td>
                      <b>Halden Timber</b>
                    </td>
                    <td>Oslo → Hull</td>
                    <td>
                      <span className="st b">Sent</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <b>Corrigan Glass</b>
                    </td>
                    <td>Cork → Boston</td>
                    <td>
                      <span className="st">Priced</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <b>Pell Marine</b>
                    </td>
                    <td>Bergen → Halifax</td>
                    <td>
                      <span className="st x">Overdue</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <section className="lx-ground lx-joint lx-section reg" style={{ "--run": "25%" } as React.CSSProperties}>
        <div className="lx-seat" data-theme="dark">
          <span>Sheet 2</span>
          <span>Services</span>
        </div>
        <div className="lx-grid" style={{ paddingTop: "40px" }}>
          <div className="intro">
            <h2 className="heading-1" style={{ maxWidth: "14em" }}>
              Four kinds of work, one way of working.
            </h2>
            <p className="lx-2nd">
              The same people scope, design and write the code, so what you approve is what gets built.
            </p>
          </div>
          <ol>
            <li>
              <Link href="/services">
                <span className="spec">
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
                <h3 className="display-3">Websites</h3>
                <p>
                  Marketing sites, booking sites and shops, designed for your content and quick on a bad connection.
                </p>
                <svg
                  className="lx-icon"
                  width="24"
                  height="24"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M3 10H16.5M11 4.5 16.5 10 11 15.5" />
                </svg>
              </Link>
            </li>
            <li>
              <Link href="/services">
                <span className="spec">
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
                <h3 className="display-3">Mobile apps</h3>
                <p>iPhone and Android from one codebase, including the admin side that keeps the app running.</p>
                <svg
                  className="lx-icon"
                  width="24"
                  height="24"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M3 10H16.5M11 4.5 16.5 10 11 15.5" />
                </svg>
              </Link>
            </li>
            <li>
              <Link href="/services/crms">
                <span className="spec">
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
                <h3 className="display-3">CRMs</h3>
                <p>A customer system shaped like your sales process, with your stages, your words and your reports.</p>
                <svg
                  className="lx-icon"
                  width="24"
                  height="24"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M3 10H16.5M11 4.5 16.5 10 11 15.5" />
                </svg>
              </Link>
            </li>
            <li>
              <Link href="/services">
                <span className="spec">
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
                <h3 className="display-3">SaaS products</h3>
                <p>Accounts, billing, roles and the one feature people will pay for. Built to be sold.</p>
                <svg
                  className="lx-icon"
                  width="24"
                  height="24"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M3 10H16.5M11 4.5 16.5 10 11 15.5" />
                </svg>
              </Link>
            </li>
          </ol>
        </div>
      </section>
      <section
        className="lx-ground lx-joint lx-section proc"
        data-theme="dark"
        style={{ "--run": "33.333%" } as React.CSSProperties}
      >
        <div className="lx-seat" data-theme="light">
          <span>Sheet 3</span>
          <span>Process</span>
        </div>
        <div className="lx-grid" style={{ paddingTop: "56px" }}>
          <h2 className="display-2">Every stage laps the next.</h2>
          <p className="side lx-2nd">
            The people who design your product are still there when it is tested. Work overlaps at each joint, so
            nothing is thrown over a wall.
          </p>
          <ol className="lx-beam">
            <li>
              <div className="seg">
                <b className="lx-ic">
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
                    <path d="M4.75 2.75H11V6.5H15.25V17.25H4.75ZM7.5 10H12.5M7.5 13.5H12.5" />
                  </svg>
                  <span>Scope</span>
                </b>
                <i>You describe, we write</i>
              </div>
              <div className="out">
                <strong>A scope you can hold us to</strong>Screens, data, what is left out, and the price.
              </div>
            </li>
            <li>
              <div className="seg">
                <b className="lx-ic">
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
                    <path d="M2.75 2.75H13.75V4.75H17.25V17.25H2.75ZM2.75 8H17.25M5.75 11.25H10.5M5.75 14H8.5" />
                  </svg>
                  <span>Design</span>
                </b>
                <i>Real screens, real words</i>
              </div>
              <div className="out">
                <strong>Every screen, clickable</strong>Drawn with your content, so problems show up now.
              </div>
            </li>
            <li>
              <div className="seg">
                <b className="lx-ic">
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
                    <path d="M2.75 2.75H10V5.5H13.25V13H2.75ZM6.5 13V17.25H17.25V9H13.25" />
                  </svg>
                  <span>Build</span>
                </b>
                <i>A working link from week one</i>
              </div>
              <div className="out">
                <strong>A build you can open any day</strong>It grows in front of you. One call a week to steer it.
              </div>
            </li>
            <li>
              <div className="seg">
                <b className="lx-ic">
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
                    <path d="M3.5 10.5 8 15 16.5 5.5" />
                  </svg>
                  <span>Test</span>
                </b>
                <i>We try to break it</i>
              </div>
              <div className="out">
                <strong>Everything we found</strong>On real phones and slow connections, then fixed.
              </div>
            </li>
            <li>
              <div className="seg">
                <b className="lx-ic">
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
                    <path d="M5 15 15 5M7 5H15V13" />
                  </svg>
                  <span>Launch</span>
                </b>
                <i>In your name</i>
              </div>
              <div className="out">
                <strong>The keys</strong>Repository, hosting, documents and a walkthrough.
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section className="lx-ground lx-joint lx-section work" style={{ "--run": "41.666%" } as React.CSSProperties}>
        <div className="lx-seat" data-theme="dark">
          <span>Sheet 4</span>
          <span>Selected work</span>
        </div>
        <div className="lx-grid" style={{ paddingTop: "56px" }}>
          <div className="h">
            <h2 className="heading-1">Selected work</h2>
            <Link className="lx-link--go lx-link " href="/work">
              <span>All projects</span>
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
          <Link className="lx-case w1" href="/work/dispatch-board" style={{}}>
            <div className="lx-sheet lx-sheet--sunk lx-case__fig" style={{ height: "536px" }}>
              <span className="lx-seated lx-ic">
                <svg
                  className="lx-icon"
                  width="14"
                  height="14"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M2.75 2.75H10V5.5H13.25V13H2.75ZM6.5 13V17.25H17.25V9H13.25" />
                </svg>
                <span>SaaS product</span>
              </span>
              <div
                style={{
                  position: "absolute",
                  left: "40px",
                  top: "76px",
                  width: "calc(100% - 80px)",
                  minWidth: "922px",
                }}
              >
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
            <div className="lx-case__meta">
              <h3 className="heading-2">
                <span>Dispatch board</span>
              </h3>
              <svg
                className="lx-icon"
                width="24"
                height="24"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M5 15 15 5M7 5H15V13" />
              </svg>
              <p>Field engineers, jobs and parts on one screen, for a heating company’s office.</p>
            </div>
          </Link>
          <p className="lx-note w1m">
            Screens here are demonstration builds with sample data. Client names and results are added once each client
            has approved them.
          </p>
          <Link className="lx-case w2" href="/work/dispatch-board" style={{}}>
            <div className="lx-sheet lx-sheet--sunk lx-case__fig" style={{ height: "724px" }}>
              <span className="lx-seated lx-ic">
                <svg
                  className="lx-icon"
                  width="14"
                  height="14"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M5.75 2.75H11V5.5H14.25V17.25H5.75ZM8.5 14.5H11.5" />
                </svg>
                <span>Mobile app</span>
              </span>
              <div style={{ position: "absolute", left: "50%", marginLeft: "-148px", top: "72px" }}>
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
            <div className="lx-case__meta">
              <h3 className="heading-2">
                <span>Driver app</span>
              </h3>
              <svg
                className="lx-icon"
                width="24"
                height="24"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M5 15 15 5M7 5H15V13" />
              </svg>
              <p>Deliver, count, sign, next stop. Works without a signal.</p>
            </div>
          </Link>
          <Link className="lx-case w3" href="/work/dispatch-board" style={{}}>
            <div className="lx-sheet lx-sheet--sunk lx-case__fig" style={{ height: "576px" }}>
              <span className="lx-seated lx-ic">
                <svg
                  className="lx-icon"
                  width="14"
                  height="14"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M2.75 2.75H13.75V4.75H17.25V17.25H2.75ZM2.75 8H17.25M5.75 11.25H10.5M5.75 14H8.5" />
                </svg>
                <span>Website</span>
              </span>
              <div style={{ position: "absolute", left: "40px", top: "72px", width: "680px" }}>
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
            <div className="lx-case__meta">
              <h3 className="heading-2">
                <span>Island ferry timetable</span>
              </h3>
              <svg
                className="lx-icon"
                width="24"
                height="24"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M5 15 15 5M7 5H15V13" />
              </svg>
              <p>The next boat is the headline. Everything else comes second.</p>
            </div>
          </Link>
        </div>
      </section>
      <section className="lx-ground price" style={{ paddingBottom: "120px" }}>
        <div className="lx-grid">
          <div className="h">
            <h2 className="display-3">Three ways to hire us.</h2>
            <p className="lx-2nd" style={{ marginTop: "20px", maxWidth: "52ch" }}>
              You see the price before any code is written. If the scope changes, the document changes first.
            </p>
          </div>
          <div className="lx-schedule">
            <div className="seat">Start here</div>
            <div className="k head">Engagement</div>
            <div className="head main" style={{ "--i": "0" } as React.CSSProperties}>
              <h3 className="heading-2">Fixed scope</h3>
              <p className="body-sm" style={{ marginTop: "10px", maxWidth: "30ch" }}>
                A defined product at a price agreed before we start.
              </p>
            </div>
            <div className="head" style={{ "--i": "1" } as React.CSSProperties}>
              <h3 className="heading-2">Monthly team</h3>
              <p className="body-sm" style={{ marginTop: "10px", maxWidth: "30ch" }}>
                Ongoing work on a product that is already live.
              </p>
            </div>
            <div className="head" style={{ "--i": "2" } as React.CSSProperties}>
              <h3 className="heading-2">Take over and fix</h3>
              <p className="body-sm" style={{ marginTop: "10px", maxWidth: "30ch" }}>
                Someone else started it. It needs finishing.
              </p>
            </div>
            <div className="k lx-ic">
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
                <path d="M4.75 2.75H11V6.5H15.25V17.25H4.75ZM7.5 10H12.5M7.5 13.5H12.5" />
              </svg>
              <span>Good for</span>
            </div>
            <div className="main" style={{ "--i": "0" } as React.CSSProperties}>
              <span className="m">Good for</span>First versions, websites, internal tools with a clear job
            </div>
            <div className="" style={{ "--i": "1" } as React.CSSProperties}>
              <span className="m">Good for</span>Products with users and a list that keeps growing
            </div>
            <div className="" style={{ "--i": "2" } as React.CSSProperties}>
              <span className="m">Good for</span>Stalled builds, slow apps, code nobody wants to touch
            </div>
            <div className="k lx-ic">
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
                <path d="M10 3V12.5M5.5 8 10 12.5 14.5 8M3 16.5H17" />
              </svg>
              <span>You get</span>
            </div>
            <div className="main" style={{ "--i": "0" } as React.CSSProperties}>
              <span className="m">You get</span>Written scope, design, build, testing, launch
            </div>
            <div className="" style={{ "--i": "1" } as React.CSSProperties}>
              <span className="m">You get</span>A set number of days each month, planned with you
            </div>
            <div className="" style={{ "--i": "2" } as React.CSSProperties}>
              <span className="m">You get</span>A free written report on what is there, then a fixed-scope repair
            </div>
            <div className="k">You pay</div>
            <div className="main" style={{ "--i": "0" } as React.CSSProperties}>
              <span className="m">You pay</span>By stage. Each stage ends with something you can open
            </div>
            <div className="" style={{ "--i": "1" } as React.CSSProperties}>
              <span className="m">You pay</span>Monthly in advance. Stop with notice
            </div>
            <div className="" style={{ "--i": "2" } as React.CSSProperties}>
              <span className="m">You pay</span>Nothing for the report. Then by stage, if you go ahead
            </div>
            <div className="k lx-ic">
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
                <path d="M2.75 4.75H17.25V17.25H2.75ZM2.75 8.75H17.25M6.5 2.5V6.5M13.5 2.5V6.5" />
              </svg>
              <span>Length</span>
            </div>
            <div className="main" style={{ "--i": "0" } as React.CSSProperties}>
              <span className="m">Length</span>
              <span className="lx-tbc">[TO CONFIRM]</span>
            </div>
            <div className="" style={{ "--i": "1" } as React.CSSProperties}>
              <span className="m">Length</span>
              <span className="lx-tbc">[TO CONFIRM]</span>
            </div>
            <div className="" style={{ "--i": "2" } as React.CSSProperties}>
              <span className="m">Length</span>
              <span className="lx-tbc">[TO CONFIRM]</span>
            </div>
            <div className="k">Price</div>
            <div className="main" style={{ "--i": "0" } as React.CSSProperties}>
              <span className="m">Price</span>
              <span className="price">From USD</span> <span className="lx-tbc">[TO CONFIRM]</span>
            </div>
            <div className="" style={{ "--i": "1" } as React.CSSProperties}>
              <span className="m">Price</span>
              <span className="price">USD</span> <span className="lx-tbc">[TO CONFIRM]</span> a month
            </div>
            <div className="" style={{ "--i": "2" } as React.CSSProperties}>
              <span className="m">Price</span>
              <span className="price">From USD</span> <span className="lx-tbc">[TO CONFIRM]</span>
            </div>
          </div>
          <div className="f">
            <Link className="lx-link--go lx-link " href="/process">
              <span>Compare in detail</span>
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
            <p className="caption lx-2nd">Quotes in USD. Tax is listed separately.</p>
          </div>
        </div>
      </section>
      <section className="lx-sunk lx-section faq">
        <div className="lx-grid">
          <h2 className="heading-1">Asked before most projects start</h2>
          <div className="lx-acc">
            <details open>
              <summary>
                <span>Do you start from templates or themes?</span>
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
                  <path d="M3.5 10H16.5" />
                  <path className="v" d="M10 3.5V16.5" />
                </svg>
              </summary>
              <div className="lx-answer">
                No. We use proven open-source tools underneath, because writing your own login encryption is a bad idea.
                The design, the data model and the code that makes your product yours are written for you.
              </div>
            </details>
            <details>
              <summary>
                <span>Who owns the code?</span>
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
                  <path d="M3.5 10H16.5" />
                  <path className="v" d="M10 3.5V16.5" />
                </svg>
              </summary>
              <div className="lx-answer">
                You do, once the invoice for that stage is paid. The repository, hosting and domain sit in accounts
                under your name from the first week, so there is nothing to hand over at the end.{" "}
                <span className="lx-tbc">[TO CONFIRM]</span>
              </div>
            </details>
            <details>
              <summary>
                <span>I only have an idea. Is that enough?</span>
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
                  <path d="M3.5 10H16.5" />
                  <path className="v" d="M10 3.5V16.5" />
                </svg>
              </summary>
              <div className="lx-answer">
                Yes. Bring the problem and who has it. The scope stage turns that into a short list of screens, a list
                of things we are leaving out, and a price. You can stop there and keep the document.
              </div>
            </details>
            <details>
              <summary>
                <span>How does it work across time zones?</span>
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
                  <path d="M3.5 10H16.5" />
                  <path className="v" d="M10 3.5V16.5" />
                </svg>
              </summary>
              <div className="lx-answer">
                We are in Dhaka, UTC+6. Most of the work happens in writing: a shared board, a build you can open any
                time, and one call a week at an hour that suits you. Guaranteed overlap hours:{" "}
                <span className="lx-tbc">[TO CONFIRM]</span>
              </div>
            </details>
            <details>
              <summary>
                <span>What do you build with?</span>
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
                  <path d="M3.5 10H16.5" />
                  <path className="v" d="M10 3.5V16.5" />
                </svg>
              </summary>
              <div className="lx-answer">
                Usually TypeScript end to end: React and Next.js on the web, React Native on phones, Node on the server.
                If you already have a codebase, we work in what is there.
              </div>
            </details>
            <details>
              <summary>
                <span>What happens after launch?</span>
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
                  <path d="M3.5 10H16.5" />
                  <path className="v" d="M10 3.5V16.5" />
                </svg>
              </summary>
              <div className="lx-answer">
                We fix defects in what we built at no charge for an agreed period{" "}
                <span className="lx-tbc">[TO CONFIRM]</span>. After that you can keep us on monthly, or take the
                repository to any other team. It is documented for that.
              </div>
            </details>
          </div>
        </div>
      </section>
      <section
        className="lx-ground lx-joint cta"
        data-theme="dark"
        style={{ "--run": "33.333%" } as React.CSSProperties}
      >
        <div style={{ background: "#f5f5f5" }} className="lx-seat" data-theme="light">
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
