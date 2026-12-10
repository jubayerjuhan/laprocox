import type { Metadata } from "next";
import Link from "next/link";
import "./page.css";

export const metadata: Metadata = { title: "Dispatch board" };

export default function Page() {
  return (
    <div className="p-case">
      <div className="ph-strip">
        <div className="lx-grid">
          <span className="lx-tbc">[TO CONFIRM]</span>
          <span>Demonstration project showing the page format. Replace with a real build before launch.</span>
        </div>
      </div>
      <section className="cs-top">
        <div className="lx-grid">
          <h1 className="display-2">Dispatch board</h1>
          <dl className="lx-titleblock">
            <div>
              <dt>Client</dt>
              <dd>
                <span className="lx-tbc">[TO CONFIRM]</span>
              </dd>
            </div>
            <div>
              <dt>Sector</dt>
              <dd>Heating and plumbing</dd>
            </div>
            <div>
              <dt>We did</dt>
              <dd>Scope, design, build</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>Next.js, Node, Postgres</dd>
            </div>
            <div>
              <dt>Live since</dt>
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
          </dl>
          <p className="lead">
            One screen that tells the office who is where, what is late, and what nobody has picked up yet.
          </p>
          <div className="fig">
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
      <section className="cs-prob">
        <div className="lx-grid">
          <h2 className="heading-1">The whiteboard was the system.</h2>
          <div className="x">
            <p>
              The day was planned on a whiteboard. It worked until someone phoned in sick, and then one person spent the
              morning on the phone, rubbing out names.
            </p>
            <p>
              The engineers could not see the board from the van. The office could not see the van from the board. Every
              change took two calls: one to ask, one to tell.
            </p>
          </div>
          <aside className="lx-note">Brief, in one line: keep the whiteboard, lose the phone calls.</aside>
        </div>
      </section>
      <section className="dec">
        <div className="lx-grid d1">
          <div
            className="lx-sheet lx-sheet--sunk crop"
            style={{ "--pad": "0px", "--r": "180px" } as React.CSSProperties}
          >
            <span className="lx-seated">Decision 1</span>
            <div className="ui" style={{ position: "absolute", left: "48px", top: "64px", width: "1500px" }}>
              <div style={{ padding: "10px 0 0" }}>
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
              </div>
            </div>
          </div>
          <div className="tx">
            <h3 className="heading-2">Keep the shape people knew.</h3>
            <p className="lx-2nd">
              People down the side, hours across the top, exactly like the board on the wall. Anyone who could read the
              wall can read this. The black line is now.
            </p>
          </div>
        </div>
        <div className="lx-grid d2">
          <div className="tx">
            <h3 className="heading-2">Late has an outline and a number.</h3>
            <p className="lx-2nd">
              Red alone is easy to miss and some people cannot see it. A late job gets an edge, and says how late in
              minutes.
            </p>
          </div>
          <div
            className="lx-sheet lx-sheet--sunk crop"
            style={{ "--pad": "0px", "--r": "140px" } as React.CSSProperties}
          >
            <span className="lx-seated">Decision 2</span>
            <div className="ui" style={{ position: "absolute", left: "40px", top: "88px", width: "620px" }}>
              <div style={{ paddingLeft: "0" }}>
                <div className="dsp-row" style={{ height: "88px" }}>
                  <div className="job g" style={{ left: "4%", width: "24%", fontSize: "16px", padding: "14px" }}>
                    <b>Valve swap</b>Done 11:30
                  </div>
                  <div className="job x" style={{ left: "34%", width: "32%", fontSize: "16px", padding: "14px" }}>
                    <b>Alarm fault</b>32 min late
                  </div>
                </div>
                <div className="dsp-row" style={{ height: "88px" }}>
                  <div className="job g" style={{ left: "0", width: "26%", fontSize: "16px", padding: "14px" }}>
                    <b>Heat pump</b>Done 11:10
                  </div>
                  <div className="job b" style={{ left: "34%", width: "40%", fontSize: "16px", padding: "14px" }}>
                    <b>Heat pump, stage 2</b>On site
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="lx-grid d3">
          <div
            className="lx-sheet lx-sheet--sunk crop"
            style={{ "--pad": "0px", "--r": "140px" } as React.CSSProperties}
          >
            <span className="lx-seated">Decision 3</span>
            <div className="ui" style={{ position: "absolute", left: "56px", top: "72px", width: "360px" }}>
              <div className="dsp-side" style={{ border: "0", fontSize: "16px", padding: "18px 18px 10px" }}>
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
          <div className="tx">
            <h3 className="heading-2">Unassigned work never scrolls away.</h3>
            <p className="lx-2nd">
              Jobs with no engineer stay pinned to the right until someone drags them onto a person. The list is short
              on purpose. If it grows, the day is overbooked.
            </p>
          </div>
        </div>
      </section>
      <section className="lx-section cs-res">
        <div className="lx-grid">
          <h2 className="heading-1">What changed</h2>
          <div className="t lx-scroll">
            <table className="lx-table">
              <thead>
                <tr>
                  <th>Measure</th>
                  <th>How we count it</th>
                  <th className="num">Before</th>
                  <th className="num">After</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Calls between office and vans</th>
                  <td className="lx-2nd">Phone log, weekly average</td>
                  <td className="num">
                    <span className="lx-tbc">[TO CONFIRM]</span>
                  </td>
                  <td className="num">
                    <span className="lx-tbc">[TO CONFIRM]</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Jobs finished on the day planned</th>
                  <td className="lx-2nd">Board history, monthly</td>
                  <td className="num">
                    <span className="lx-tbc">[TO CONFIRM]</span>
                  </td>
                  <td className="num">
                    <span className="lx-tbc">[TO CONFIRM]</span>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Time to replan after a sick call</th>
                  <td className="lx-2nd">Timed by the office</td>
                  <td className="num">
                    <span className="lx-tbc">[TO CONFIRM]</span>
                  </td>
                  <td className="num">
                    <span className="lx-tbc">[TO CONFIRM]</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="q">
            <figure className="lx-quote">
              <figcaption>
                <strong>
                  Name <span className="lx-tbc">[TO CONFIRM]</span>
                </strong>
                <br />
                <span className="lx-2nd">
                  Role and company <span className="lx-tbc">[TO CONFIRM]</span>
                </span>
              </figcaption>
              <blockquote>
                <span className="lx-tbc">[TO CONFIRM]</span> Two or three sentences the client wrote and approved, about
                what changed in their week.
              </blockquote>
            </figure>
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
          <h2 className="display-2">Got a whiteboard like that?</h2>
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
