import type { Metadata } from "next";
import Link from "next/link";
import "./page.css";

export const metadata: Metadata = { title: "Process" };

export default function Page() {
  return (
    <div className="p-process">
      <section className="nh pr-top">
        <div className="lx-grid">
          <h1 className="display-2">Five stages. Something real at the end of each.</h1>
          <p className="lead lx-2nd">
            You pay by stage. Each stage ends with something you can open, read or click, and you can stop at any of
            them.
          </p>
        </div>
      </section>
      <section className="lx-ground lx-section" style={{ paddingBlock: "112px 40px" }}>
        <div className="lx-grid">
          <ol className="lx-beam" style={{ gridColumn: "1/13" }}>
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
      <div style={{ paddingTop: "40px" }}>
        <section className="lx-ground stg ">
          <div className="lx-grid">
            <div className="p1">
              <span className="k lx-ic">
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
                  <path d="M4.75 2.75H11V6.5H15.25V17.25H4.75ZM7.5 10H12.5M7.5 13.5H12.5" />
                </svg>
                <span>Stage 01</span>
              </span>
              <h3 className="display-3">Scope</h3>
            </div>
            <div className="p2">
              <h4 className="lx-ic">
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
                <span>What we do</span>
              </h4>
              <p>You describe the problem and who has it. We reply in writing with questions, then write the scope.</p>
              <h4 className="lx-ic" style={{ marginTop: "28px" }}>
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
                <span>What you get</span>
              </h4>
              <p>A document you can hold us to: the screens, the data, what is left out, and a price.</p>
            </div>
            <div className="p3">
              <h4 className="lx-ic">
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
                <span>What we need from you</span>
              </h4>
              <p className="lx-2nd">
                Twenty minutes of your time to answer our questions, and someone who can say yes.
              </p>
            </div>
          </div>
        </section>
        <section className="lx-ground stg alt">
          <div className="lx-grid">
            <div className="p1">
              <span className="k lx-ic">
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
                <span>Stage 02</span>
              </span>
              <h3 className="display-3">Design</h3>
            </div>
            <div className="p2">
              <h4 className="lx-ic">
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
                <span>What we do</span>
              </h4>
              <p>We draw every screen with your real content, so problems appear on paper and not in code.</p>
              <h4 className="lx-ic" style={{ marginTop: "28px" }}>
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
                <span>What you get</span>
              </h4>
              <p>Every screen, clickable, with the words you will actually use.</p>
            </div>
            <div className="p3">
              <h4 className="lx-ic">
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
                <span>What we need from you</span>
              </h4>
              <p className="lx-2nd">One person who can give us a decision within two working days.</p>
            </div>
          </div>
        </section>
        <section className="lx-ground stg alt2">
          <div className="lx-grid">
            <div className="p1">
              <span className="k lx-ic">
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
                <span>Stage 03</span>
              </span>
              <h3 className="display-3">Build</h3>
            </div>
            <div className="p2">
              <h4 className="lx-ic">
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
                <span>What we do</span>
              </h4>
              <p>You get a working link in the first week. It grows in front of you.</p>
              <h4 className="lx-ic" style={{ marginTop: "28px" }}>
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
                <span>What you get</span>
              </h4>
              <p>A build you can open any day, a shared board, one call a week.</p>
            </div>
            <div className="p3">
              <h4 className="lx-ic">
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
                <span>What we need from you</span>
              </h4>
              <p className="lx-2nd">Your reactions to what you see, the week you see it.</p>
            </div>
          </div>
        </section>
        <section className="lx-ground stg ">
          <div className="lx-grid">
            <div className="p1">
              <span className="k lx-ic">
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
                <span>Stage 04</span>
              </span>
              <h3 className="display-3">Test</h3>
            </div>
            <div className="p2">
              <h4 className="lx-ic">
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
                <span>What we do</span>
              </h4>
              <p>We try to break it, on real phones and slow connections, then fix what we find.</p>
              <h4 className="lx-ic" style={{ marginTop: "28px" }}>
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
                <span>What you get</span>
              </h4>
              <p>A list of everything we found, and what we did about each.</p>
            </div>
            <div className="p3">
              <h4 className="lx-ic">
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
                <span>What we need from you</span>
              </h4>
              <p className="lx-2nd">A few of your real users or colleagues, if you can lend them.</p>
            </div>
          </div>
        </section>
        <section className="lx-ground stg alt">
          <div className="lx-grid">
            <div className="p1">
              <span className="k lx-ic">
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
                  <path d="M5 15 15 5M7 5H15V13" />
                </svg>
                <span>Stage 05</span>
              </span>
              <h3 className="display-3">Launch</h3>
            </div>
            <div className="p2">
              <h4 className="lx-ic">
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
                <span>What we do</span>
              </h4>
              <p>We put it live in your name and show your team how it works.</p>
              <h4 className="lx-ic" style={{ marginTop: "28px" }}>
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
                <span>What you get</span>
              </h4>
              <p>The repository, the hosting, the domain and the documents. All in accounts you own.</p>
            </div>
            <div className="p3">
              <h4 className="lx-ic">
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
                <span>What we need from you</span>
              </h4>
              <p className="lx-2nd">A domain and the accounts you would like it to sit in. We can help set them up.</p>
            </div>
          </div>
        </section>
      </div>
      <section className="lx-sunk lx-section price" style={{ paddingBottom: "120px" }}>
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
        </div>
      </section>
      <section className="lx-ground not">
        <div className="lx-grid">
          <h2 className="heading-1">When not to hire us</h2>
          <ul className="t">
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
                <path d="M4.5 4.5 15.5 15.5M15.5 4.5 4.5 15.5" />
              </svg>
              <span>You already know exactly what you want and only need hands to type it, at the lowest price.</span>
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
                <path d="M4.5 4.5 15.5 15.5M15.5 4.5 4.5 15.5" />
              </svg>
              <span>A ready-made tool already does the job. We will say so on the first call.</span>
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
                <path d="M4.5 4.5 15.5 15.5M15.5 4.5 4.5 15.5" />
              </svg>
              <span>
                You need people sitting in your office every day <span className="lx-tbc">[TO CONFIRM]</span>.
              </span>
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
                <path d="M4.5 4.5 15.5 15.5M15.5 4.5 4.5 15.5" />
              </svg>
              <span>You want to start building before there is a written scope.</span>
            </li>
          </ul>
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
