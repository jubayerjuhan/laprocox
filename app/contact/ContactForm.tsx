"use client";

import { useRouter } from "next/navigation";

export default function ContactForm() {
  const router = useRouter();

  return (
    <form
      className="lx-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        router.push("/contact/sent");
      }}
    >
      <div className="row2">
        <div className="lx-field">
          <label htmlFor="cn">Your name</label>
          <div className="lx-control ">
            <input id="cn" autoComplete="name" />
          </div>
        </div>
        <div className="lx-field">
          <label htmlFor="ce">Work email</label>
          <div className="lx-control ">
            <input id="ce" type="email" autoComplete="email" />
          </div>
        </div>
      </div>
      <fieldset>
        <legend>What do you need built?</legend>
        <div className="row2 tight">
          <label className="lx-choice ">
            <input type="checkbox" name="" />
            <span className="lx-box">
              <svg
                className="lx-icon"
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
                style={{ strokeWidth: "2.5" }}
              >
                <path d="M3.5 10.5 8 15 16.5 5.5" />
              </svg>
            </span>
            <span className="lx-ic">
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
                <path d="M2.75 2.75H13.75V4.75H17.25V17.25H2.75ZM2.75 8H17.25M5.75 11.25H10.5M5.75 14H8.5" />
              </svg>
              <span>Website</span>
            </span>
          </label>
          <label className="lx-choice ">
            <input type="checkbox" name="" />
            <span className="lx-box">
              <svg
                className="lx-icon"
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
                style={{ strokeWidth: "2.5" }}
              >
                <path d="M3.5 10.5 8 15 16.5 5.5" />
              </svg>
            </span>
            <span className="lx-ic">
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
                <path d="M5.75 2.75H11V5.5H14.25V17.25H5.75ZM8.5 14.5H11.5" />
              </svg>
              <span>Mobile app</span>
            </span>
          </label>
          <label className="lx-choice ">
            <input type="checkbox" name="" defaultChecked />
            <span className="lx-box">
              <svg
                className="lx-icon"
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
                style={{ strokeWidth: "2.5" }}
              >
                <path d="M3.5 10.5 8 15 16.5 5.5" />
              </svg>
            </span>
            <span className="lx-ic">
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
                <path d="M2.75 2.75H13.75V4.75H17.25V17.25H2.75ZM2.75 8H17.25M2.75 12.6H17.25M8 8V17.25" />
              </svg>
              <span>CRM</span>
            </span>
          </label>
          <label className="lx-choice ">
            <input type="checkbox" name="" />
            <span className="lx-box">
              <svg
                className="lx-icon"
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
                style={{ strokeWidth: "2.5" }}
              >
                <path d="M3.5 10.5 8 15 16.5 5.5" />
              </svg>
            </span>
            <span className="lx-ic">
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
                <path d="M2.75 2.75H10V5.5H13.25V13H2.75ZM6.5 13V17.25H17.25V9H13.25" />
              </svg>
              <span>SaaS or other software</span>
            </span>
          </label>
        </div>
      </fieldset>
      <div className="lx-field">
        <label htmlFor="cw">What should it do?</label>
        <span className="lx-hint">A few plain sentences. Who uses it, and what is annoying them today?</span>
        <div className="lx-control ">
          <textarea id="cw"></textarea>
        </div>
      </div>
      <div className="lx-field">
        <label htmlFor="cb">Budget, USD</label>
        <span className="lx-hint">
          Ranges <span className="lx-tbc">[TO CONFIRM]</span>. A rough answer helps us suggest the right size.
        </span>
        <div className="lx-control lx-control--select">
          <select id="cb">
            <option>Choose a range</option>
            <option>Not sure yet</option>
          </select>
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
            <path d="M4.5 7.5 10 13 15.5 7.5" />
          </svg>
        </div>
      </div>
      <div className="send">
        <button type="submit" className="lx-btn ">
          Send the brief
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
        </button>
        <p className="body-sm lx-2nd">
          A person replies within <span className="lx-tbc">[TO CONFIRM]</span>. No newsletter.
        </p>
      </div>
    </form>
  );
}
