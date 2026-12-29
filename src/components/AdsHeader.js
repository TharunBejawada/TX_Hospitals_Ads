import React from "react";
import Link from "next/link";

export default function AdsHeader() {
  return (
    <>
      <div className="top">
        <div className="w">
          <span>
            <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 18v-6a5 5 0 0 1 10 0v6M5 21h14v-3H5zM12 3V1M4.2 6.2 2.8 4.8M19.8 6.2l1.4-1.4M21 12h2M1 12h2" />
            </svg>
            24/7 Emergency Care
          </span>
          <span className="hide-s">
            <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6z" />
              <path d="m8.5 12 2.5 2.5 4.5-5" />
            </svg>
            NABH-accredited multispeciality hospitals
          </span>
          <span className="hide-s">
            <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            5 hospitals across Hyderabad
          </span>
        </div>
      </div>

      <header>
        <div className="w">
          <Link href="/" aria-label="TX Hospitals home">
            <img
              src="/images/logo.png"
              alt="TX Hospitals, therapy for every illness"
              width="116"
              height="114"
            />
          </Link>
          <nav aria-label="Main">
            <a href="/#specialities">Specialities</a>
            <a href="/#hospitals">Hospitals</a>
            <a href="/#doctors">Doctors</a>
            <a href="/#checkups">Health checkups</a>
            <a href="/#faq">FAQs</a>
          </nav>
          <a className="btn" href="tel:+919429495117">
            <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </svg>
            +91 94294 95117
          </a>
        </div>
      </header>
    </>
  );
}
