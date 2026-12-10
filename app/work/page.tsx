import type { Metadata } from "next";
import Link from "next/link";
import "./page.css";

export const metadata: Metadata = { title: "Work" };

export default function Page() {
  return (
    <div className="p-work">
      <section className="wk-top">
        <div className="lx-grid">
          <h1 className="display-2">Selected work</h1>
          <p className="lx-note note">
            Screens here are demonstration builds with sample data. Client names and results are added once each client
            has approved them.
          </p>
          <div className="wk-tabs">
            <div className="lx-tabs" role="tablist" aria-label="Filter by kind of work">
              <button role="tab" className="lx-tab" aria-selected="true">
                All, 3
              </button>
              <button role="tab" className="lx-tab" aria-selected="false">
                Websites
              </button>
              <button role="tab" className="lx-tab" aria-selected="false">
                Mobile apps
              </button>
              <button role="tab" className="lx-tab" aria-selected="false">
                CRMs
              </button>
              <button role="tab" className="lx-tab" aria-selected="false">
                SaaS
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="wk">
        <div className="lx-grid">
          <Link className="lx-case a" href="/work/dispatch-board" style={{}}>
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
          <div className="b">
            <p className="spec">3.1</p>
            <p className="lx-2nd" style={{ marginTop: "12px", maxWidth: "26ch" }}>
              Sample build. The client’s name and results go here once they have approved them.{" "}
              <span className="lx-tbc">[TO CONFIRM]</span>
            </p>
          </div>
          <Link className="lx-case c" href="/work/dispatch-board" style={{}}>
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
          <div className="d">
            <div className="lx-sheet">
              <span className="lx-seated">Next</span>
              <h2 className="heading-2">Your project could sit here.</h2>
              <p className="body-sm lx-2nd">
                We only list work a client has approved. A first project of yours would be one of them.
              </p>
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
          </div>
          <Link className="lx-case e" href="/work/dispatch-board" style={{}}>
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
              <div style={{ position: "absolute", left: "32px", top: "72px", width: "640px" }}>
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
