import React from "react";
import { SPECIALITIES } from "@/data/homeConstants";

export default function AdsFooter({ onSelectDepartment }) {
  return (
    <>
      <footer>
        <div className="w">
          <div className="fb">
            <img
              src="/images/logo-white.png"
              alt="TX Hospitals"
              width="117"
              height="113"
            />
            <a href="tel:+919144514459">+91 91445 14459</a>
            <a href="mailto:info@txhospitals.in">info@txhospitals.in</a>
            <a href="https://txhospitals.in/" target="_blank" rel="noopener noreferrer">
              txhospitals.in
            </a>
          </div>

          <div>
            <p className="fh">Hospitals</p>
            <a href="tel:04066529999">Banjara Hills · 040-66529999</a>
            <a href="tel:04043108108">Uppal · 040-43 108 108</a>
            <a href="tel:04048108108">Kachiguda · 040-48 108 108</a>
            <a href="tel:04021999999">Miyapur · 040-21999999</a>
            <a href="tel:04066529999">Children&apos;s Hospital · 040-66529999</a>
          </div>

          <div className="fs">
            <p className="fh">Specialities</p>
            {SPECIALITIES.map((sp) => (
              <a
                key={sp.key}
                href="/#book"
                onClick={() => {
                  if (onSelectDepartment) {
                    onSelectDepartment(sp.depValue);
                  } else if (typeof window !== "undefined") {
                    window.dispatchEvent(
                      new CustomEvent("tx-select-dept", { detail: sp.depValue })
                    );
                  }
                }}
              >
                {sp.title}
              </a>
            ))}
          </div>

          <p className="c">
            © 2026 TX Hospitals. All rights reserved. Information on this page is general and does not replace a consultation with a doctor.
          </p>
        </div>
      </footer>

      <div className="bar">
        <a href="tel:+919144514459">
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
          </svg>
          Call
        </a>
        <a
          href="https://wa.me/919144514459?text=Hello%20TX%20Hospitals%2C%20I%20would%20like%20to%20book%20an%20appointment."
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
          </svg>
          WhatsApp
        </a>
        <a href="/#book">
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
            <path d="M3 10h18M8 2.5v4M16 2.5v4" />
          </svg>
          Book
        </a>
      </div>
    </>
  );
}
