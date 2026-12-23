import React from "react";

export default function SpecialityIcon({ iconKey }) {
  switch (iconKey) {
    case "cardiology":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" />
          <path d="M3.5 12h4l2-3 3 6 2-3h6" />
        </svg>
      );
    case "gastro":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 2v5a3 3 0 0 0 3 3h3a5 5 0 0 1 0 10h-4a7 7 0 0 1-7-7v-2" />
          <path d="M15 10c-2 0-3 1.5-3 3" />
        </svg>
      );
    case "orthopaedics":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15.5 4.5a2.5 2.5 0 1 1 4 3 2.5 2.5 0 1 1-1.6 4L11.5 18a2.5 2.5 0 1 1-4 3 2.5 2.5 0 1 1 1.6-4l6.4-6.5" />
        </svg>
      );
    case "neurology":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 4.5a3 3 0 0 0-5.8.8A3 3 0 0 0 4 10a3 3 0 0 0 1 5.5A3 3 0 0 0 9 19a3 3 0 0 0 3 1.5M12 4.5a3 3 0 0 1 5.8.8A3 3 0 0 1 20 10a3 3 0 0 1-1 5.5 3 3 0 0 1-4 3.5 3 3 0 0 1-3 1.5M12 4.5v16" />
        </svg>
      );
    case "oncology":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a4 4 0 0 1 4 4c0 3-4 7-4 7s-4-4-4-7a4 4 0 0 1 4-4z" />
          <path d="m10 14-4 7M14 14l4 7" />
        </svg>
      );
    case "nephrology":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 3C5 3 3 6.5 3 11s2 10 6 10 4-3.5 3-6-3-2.5-3-5 2-2.6 2-4S11 3 9 3z" />
          <path d="M12 12h4a3 3 0 0 1 3 3v6" />
        </svg>
      );
    case "urology":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
          <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
        </svg>
      );
    case "gynaecology":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="5" />
          <path d="M12 13v8M9 18h6" />
        </svg>
      );
    case "paediatrics":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M10.5 8h.01M13.5 8h.01M10.5 10a2 2 0 0 0 3 0M6 21v-2a6 6 0 0 1 12 0v2" />
        </svg>
      );
    case "pulmonology":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v8M12 11l-3 2M12 11l3 2M8 7C5 7 3 12 3 17c0 2 1 3 3 3 2.5 0 3-2 3-4V9M16 7c3 0 5 5 5 10 0 2-1 3-3 3-2.5 0-3-2-3-4V9" />
        </svg>
      );
    case "internal-medicine":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 3v6a4 4 0 0 0 8 0V3M9 13v2a5 5 0 0 0 10 0v-2" />
          <circle cx="19" cy="11" r="2" />
        </svg>
      );
    case "ent":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9a6 6 0 1 1 12 0c0 3-2 4-3 5.5S14 18 12 19.5 7 21 7 18" />
          <path d="M9.5 9.5a2.5 2.5 0 1 1 5 0c0 1.5-1.5 2-2 3" />
        </svg>
      );
    case "dermatology":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
        </svg>
      );
    case "dental":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.4 2.6 1 6 2.5 6s1.8-4 2.5-6c.3-.8 1.7-.8 2 0 .7 2 1 6 2.5 6s2.1-3.4 2.5-6c.5-3 2-4.5 2-7.5C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z" />
        </svg>
      );
    case "eye":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "rheumatology":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v6M12 15v6M4.2 7.5l5.2 3M14.6 13.5l5.2 3M4.2 16.5l5.2-3M14.6 10.5l5.2-3" />
        </svg>
      );
    case "transplant":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 4v13M3 13l4 4 4-4M17 20V7M13 11l4-4 4 4" />
        </svg>
      );
    case "robotic":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="8" width="16" height="12" rx="3" />
          <path d="M12 8V4M9 4h6M9 14h.01M15 14h.01M2 13v3M22 13v3" />
        </svg>
      );
    case "pain":
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12h4l3-8 4 16 3-8h4" />
        </svg>
      );
    case "endocrinology":
    default:
      return (
        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 4c-2 3-2 6 0 8s2 5 0 8M16 4c2 3 2 6 0 8s-2 5 0 8M8 12h8" />
        </svg>
      );
  }
}
