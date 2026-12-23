import React, { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import { toast } from "react-toastify";
import CONFIG from "@/config";
import { submitMyKareLead } from "@/utils/leadService";
import SpecialityIcon from "@/components/SpecialityIcon";
import SearchableSelect from "@/components/SearchableSelect";
import StatCounter from "@/components/StatCounter";
import { normalizeApiDoctors } from "@/utils/doctorMapper";
import {
  BRANCH_OPTIONS,
  BOOKING_DEPARTMENTS,
  DEPTS_MAP,
  SPECIALITIES,
  HOSPITALS,
  CHECKUP_PACKAGES,
  FAQS,
} from "@/data/homeConstants";

const DOCTOR_FILTER_DEPTS = [
  { value: "cardiology", label: "Cardiology" },
  { value: "gastro", label: "Gastroenterology" },
  { value: "orthopaedics", label: "Orthopaedics" },
  { value: "neurology", label: "Neurology" },
  { value: "oncology", label: "Oncology" },
  { value: "nephrology", label: "Nephrology" },
  { value: "urology", label: "Urology" },
  { value: "gynaecology", label: "Gynaecology" },
  { value: "paediatrics", label: "Paediatrics" },
  { value: "pulmonology", label: "Pulmonology" },
  { value: "internal-medicine", label: "Internal medicine" },
  { value: "ent", label: "ENT" },
  { value: "dermatology", label: "Skin and cosmetic" },
  { value: "dental", label: "Dental" },
  { value: "rheumatology", label: "Rheumatology" },
];

export default function AdsHomePage({ initialDoctors = [] }) {
  const router = useRouter();
  const [doctors, setDoctors] = useState(() =>
    Array.isArray(initialDoctors) ? initialDoctors : []
  );

  useEffect(() => {
    if (Array.isArray(initialDoctors) && initialDoctors.length > 0) {
      setDoctors(initialDoctors);
      return;
    }
    let cancelled = false;
    fetch(`${CONFIG.API_BASE_URL}/getDoctorsList`)
      .then((r) => (r.ok ? r : fetch(`${CONFIG.API_BASE_URL}/getAllDoctors`)))
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (!cancelled) {
          setDoctors(normalizeApiDoctors(data));
        }
      })
      .catch((err) => {
        console.error("Error fetching doctors in AdsHomePage:", err);
      });
    return () => {
      cancelled = true;
    };
  }, [initialDoctors]);

  // Hero dynamic text from query params (?dept=...&branch=...)
  const [eyebrow, setEyebrow] = useState("TX Hospitals, Hyderabad");
  const [heroTitle, setHeroTitle] = useState("Multispeciality hospitals across Hyderabad");

  // Booking form state
  const [branch, setBranch] = useState("");
  const [department, setDepartment] = useState("");
  const [doctor, setDoctor] = useState("Any doctor");
  const [pkg, setPkg] = useState("");
  const [name, setName] = useState("");
  const [area, setArea] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  // Specialities search & mobile show-all
  const [deptSearch, setDeptSearch] = useState("");
  const [showAllDepts, setShowAllDepts] = useState(false);

  // Hospitals tabs
  const [activeHospitalIdx, setActiveHospitalIdx] = useState(0);

  // Doctors filter & carousel
  const [docDeptFilter, setDocDeptFilter] = useState("");
  const [docHospitalFilter, setDocHospitalFilter] = useState("");
  const docListRef = useRef(null);
  const [canPrevDoc, setCanPrevDoc] = useState(false);
  const [canNextDoc, setCanNextDoc] = useState(true);

  // Tour video
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoMuted, setVideoMuted] = useState(true);
  const tourRef = useRef(null);

  const nameInputRef = useRef(null);

  // Sync URL query params (?dept=...&branch=...)
  useEffect(() => {
    if (!router.isReady) return;
    const rawDept = String(router.query.dept || "").toLowerCase();
    const rawBranch = String(router.query.branch || "")
      .toLowerCase()
      .replace(/-/g, " ");

    if (rawDept && DEPTS_MAP[rawDept]) {
      setDepartment(DEPTS_MAP[rawDept][0]);
      setDocDeptFilter(rawDept);
      setHeroTitle(`${DEPTS_MAP[rawDept][1]} at TX Hospitals, Hyderabad`);
      setEyebrow(DEPTS_MAP[rawDept][1]);
    }

    if (rawBranch) {
      const matchedBranch = BRANCH_OPTIONS.find((b) =>
        b.toLowerCase().startsWith(rawBranch)
      );
      if (matchedBranch) {
        setBranch(matchedBranch);
        if (["Banjara Hills", "Uppal", "Kachiguda", "Miyapur"].includes(matchedBranch)) {
          setDocHospitalFilter(matchedBranch);
        }
        const hIdx = HOSPITALS.findIndex((h) =>
          h.tabTitle.toLowerCase().startsWith(rawBranch)
        );
        if (hIdx >= 0) setActiveHospitalIdx(hIdx);
      }
    }
  }, [router.isReady, router.query.dept, router.query.branch]);

  // Filtered doctors for booking form
  const formDoctorOptions = useMemo(() => {
    if (!department) return [];
    return doctors.filter(
      (d) =>
        d.bookingDepartment === department &&
        (!branch || d.areas.includes(branch))
    );
  }, [doctors, department, branch]);

  useEffect(() => {
    if (!formDoctorOptions.some((d) => d.name === doctor)) {
      setDoctor("Any doctor");
    }
    if (department !== "Health checkup" && pkg) {
      setPkg("");
    }
  }, [formDoctorOptions, doctor, department, pkg]);

  // Filtered specialities
  const filteredSpecialities = useMemo(() => {
    const q = deptSearch.trim().toLowerCase();
    if (!q) return SPECIALITIES;
    const words = q.split(/\s+/);
    return SPECIALITIES.filter((sp) => words.every((w) => sp.searchText.includes(w)));
  }, [deptSearch]);

  // Department counts from API doctors
  const deptCounts = useMemo(() => {
    const counts = {};
    doctors.forEach((d) => {
      if (d.deptKey) {
        counts[d.deptKey] = (counts[d.deptKey] || 0) + 1;
      }
    });
    return counts;
  }, [doctors]);

  // Filtered doctors for carousel
  const filteredDoctors = useMemo(() => {
    return doctors.filter((d) => {
      const okDept = !docDeptFilter || d.deptKey === docDeptFilter;
      const okHosp = !docHospitalFilter || d.areas.includes(docHospitalFilter);
      return okDept && okHosp;
    });
  }, [doctors, docDeptFilter, docHospitalFilter]);

  const doctorsSummaryText = useMemo(() => {
    const count = filteredDoctors.length;
    const deptText =
      docDeptFilter && DEPTS_MAP[docDeptFilter]
        ? ` in ${DEPTS_MAP[docDeptFilter][1]}`
        : " across our hospitals";
    const hospText = docHospitalFilter ? ` at ${docHospitalFilter}` : "";
    return `${count} specialist${count === 1 ? "" : "s"}${deptText}${hospText}.`;
  }, [filteredDoctors.length, docDeptFilter, docHospitalFilter]);

  const updateDocArrows = () => {
    const el = docListRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrevDoc(el.scrollLeft > 2);
    setCanNextDoc(el.scrollLeft < max - 2);
  };

  useEffect(() => {
    if (docListRef.current) {
      docListRef.current.scrollTo({ left: 0, behavior: "auto" });
      updateDocArrows();
    }
  }, [docDeptFilter, docHospitalFilter]);

  useEffect(() => {
    updateDocArrows();
    window.addEventListener("resize", updateDocArrows);
    return () => window.removeEventListener("resize", updateDocArrows);
  }, [filteredDoctors.length]);

  const slideDoctors = (dir) => {
    const el = docListRef.current;
    if (!el) return;
    const firstCard = el.querySelector("li");
    const gap = parseFloat(getComputedStyle(el).columnGap || "16") || 16;
    const step = firstCard ? firstCard.offsetWidth + gap : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Scroll-reveal observer
  useEffect(() => {
    if (typeof window === "undefined") return;
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!els.length) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lazy autoplay muted video on scroll
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window) ||
      !tourRef.current
    ) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          setVideoMuted(true);
          setVideoPlaying(true);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(tourRef.current);
    return () => observer.disconnect();
  }, []);

  // Pre-fill helpers
  const scrollToBook = () => {
    const el = document.getElementById("book");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleBookDepartment = (depVal) => {
    setDepartment(depVal);
    scrollToBook();
  };

  useEffect(() => {
    const onSelectDept = (e) => {
      if (e?.detail) {
        setDepartment(e.detail);
        scrollToBook();
      }
    };
    window.addEventListener("tx-select-dept", onSelectDept);
    return () => window.removeEventListener("tx-select-dept", onSelectDept);
  }, []);

  const handleBookBranch = (locVal) => {
    setBranch(locVal);
    setErrors((prev) => ({ ...prev, branch: false }));
    scrollToBook();
  };

  const handleBookPackage = (pkgName) => {
    setDepartment("Health checkup");
    setPkg(pkgName);
    scrollToBook();
  };

  const handleBookDoctor = (docName) => {
    const found = doctors.find((d) => d.name === docName);
    if (found) {
      setDepartment(found.bookingDepartment);
      if (!found.areas.includes(branch)) {
        setBranch(found.areas.length === 1 ? found.areas[0] : "");
      }
      setDoctor(found.name);
    }
    scrollToBook();
  };

  const handleShowDoctors = (docsKey, hospName = "") => {
    setDocDeptFilter(docsKey);
    setDocHospitalFilter(hospName);
    const el = document.getElementById("doctors");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Form validation & submission (same APIs as tx-hospitals-next-app)
  const validateForm = () => {
    const nextErrors = {
      branch: !branch,
      name: name.trim().length <= 1,
      area: area.trim().length <= 1,
      phone: !/^(91|0)?[6-9]\d{9}$/.test(phone.replace(/\D/g, "")),
    };
    setErrors(nextErrors);
    return !Object.values(nextErrors).some(Boolean);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fill all required fields correctly.");
      return;
    }

    const cleanPhone = phone.replace(/\D/g, "").slice(-10);
    const selectedDept = department || "Not specified";
    const selectedDoc =
      formDoctorOptions.length > 0 && doctor !== "Any doctor" ? doctor : "";

    setSubmitting(true);
    try {
      const payload = {
        to: "crm.txhospitals@gmail.com, venudas@txhospitals.in",
        cc: "info.txhospitals@gmail.com",
        subject: `New Appointment Inquiry - TX Hospitals ${branch}`,
        html: `
          <h3>New Appointment Inquiry (${branch})</h3>
          <p><strong>Name:</strong> ${name.trim()}</p>
          <p><strong>Mobile:</strong> ${cleanPhone}</p>
          <p><strong>Patient Area:</strong> ${area.trim()}</p>
          <p><strong>Branch:</strong> ${branch}</p>
          <p><strong>Department:</strong> ${selectedDept}</p>
          ${pkg ? `<p><strong>Package:</strong> ${pkg}</p>` : ""}
          ${selectedDoc ? `<p><strong>Doctor:</strong> ${selectedDoc}</p>` : ""}
          <p><strong>Page:</strong> ${typeof document !== "undefined" ? document.title : "TX Hospitals Ads"}</p>
        `,
        page: typeof document !== "undefined" ? document.title : "TX Hospitals Ads",
        location: `TX Hospitals ${branch}`,
        name: name.trim(),
        mobile: cleanPhone,
        concern: pkg ? `${selectedDept} - ${pkg}` : selectedDept,
        message: `Area: ${area.trim()}${selectedDoc ? `, Doctor: ${selectedDoc}` : ""}`,
      };

      await axios.post(`${CONFIG.API_BASE_URL}/send-email/dynamic-form`, payload);
      submitMyKareLead(payload);
      toast.success("Appointment request submitted successfully!");

      router.push({
        pathname: "/thank-you/",
        query: {
          name: name.trim(),
          mobile: cleanPhone,
          branch,
          department: pkg ? `${department} (${pkg})` : department,
        },
      });
    } catch (err) {
      console.error("Appointment submit error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
        {/* Hero */}
        <section className="hero">
          <div className="pic" role="img" aria-label="Doctor with a family at TX Hospitals" />
          <div className="w">
            <div className="t">
              <p className="eyebrow" id="eyebrow">
                {eyebrow}
              </p>
              <h1 id="h1">{heroTitle}</h1>
              <p id="hsub">
                18+ specialities, {doctors.length > 0 ? `${doctors.length}+` : "83+"} specialists and 5 hospitals in Banjara Hills, Uppal, Kachiguda and Miyapur. Book the right doctor at the hospital closest to you.
              </p>
              <div className="cta">
                <a className="btn inv" href="tel:+919144514459">
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                  </svg>
                  Call 91445 14459
                </a>
                <a
                  className="btn ghost"
                  href="https://wa.me/919144514459?text=Hello%20TX%20Hospitals%2C%20I%20would%20like%20to%20book%20an%20appointment."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
              <ul className="ticks">
                <li>
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                  NABH-accredited care
                </li>
                <li>
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                  24/7 emergency
                </li>
                <li>
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                  Robotic surgery
                </li>
                <li>
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                  Kidney and liver transplant
                </li>
              </ul>
            </div>

            {/* Appointment Form */}
            <div id="book">
              <form id="bform" onSubmit={handleSubmit} noValidate>
                <h2>Book an appointment</h2>
                <p className="lead">Takes under a minute. Our team confirms your slot.</p>

                {pkg && (
                  <p className="treat full" id="treat">
                    <span>Package: {pkg}</span>
                    <button
                      type="button"
                      aria-label="Remove health checkup"
                      onClick={() => {
                        setPkg("");
                        nameInputRef.current?.focus();
                      }}
                    >
                      Remove
                    </button>
                  </p>
                )}

                <label htmlFor="f-loc">
                  Branch
                  <SearchableSelect
                    id="f-loc"
                    value={branch}
                    invalid={!!errors.branch}
                    placeholder="Choose branch"
                    searchPlaceholder="Search branch..."
                    options={[
                      { value: "", label: "Choose branch" },
                      ...BRANCH_OPTIONS.map((b) => ({ value: b, label: b })),
                    ]}
                    onChange={(val) => {
                      setBranch(val);
                      if (errors.branch && val) {
                        setErrors((prev) => ({ ...prev, branch: false }));
                      }
                    }}
                  />
                  {errors.branch && <span className="err">Please choose a branch.</span>}
                </label>

                <label htmlFor="f-dep">
                  Department
                  <SearchableSelect
                    id="f-dep"
                    value={department}
                    placeholder="Please select"
                    searchPlaceholder="Search department..."
                    options={[
                      { value: "", label: "Please select" },
                      ...BOOKING_DEPARTMENTS.map((d) => ({
                        value: d,
                        label: d,
                      })),
                    ]}
                    onChange={(val) => setDepartment(val)}
                  />
                </label>

                {formDoctorOptions.length > 0 && (
                  <label className="full" htmlFor="f-doc">
                    Doctor
                    <SearchableSelect
                      id="f-doc"
                      value={doctor}
                      placeholder="Any doctor"
                      searchPlaceholder="Search doctor..."
                      options={[
                        { value: "Any doctor", label: "Any doctor" },
                        ...formDoctorOptions.map((d) => ({
                          value: d.name,
                          label: !branch
                            ? `${d.name} (${d.areas.join(", ")})`
                            : d.name,
                        })),
                      ]}
                      onChange={(val) => setDoctor(val)}
                    />
                  </label>
                )}

                <label htmlFor="f-name">
                  Your name
                  <input
                    id="f-name"
                    ref={nameInputRef}
                    autoComplete="name"
                    placeholder="Full name"
                    value={name}
                    aria-invalid={errors.name ? "true" : undefined}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name && e.target.value.trim().length > 1) {
                        setErrors((prev) => ({ ...prev, name: false }));
                      }
                    }}
                  />
                  {errors.name && <span className="err">Please enter your name.</span>}
                </label>

                <label htmlFor="f-area">
                  Your area
                  <input
                    id="f-area"
                    autoComplete="address-level2"
                    placeholder="e.g. Kukatpally"
                    value={area}
                    aria-invalid={errors.area ? "true" : undefined}
                    onChange={(e) => {
                      setArea(e.target.value);
                      if (errors.area && e.target.value.trim().length > 1) {
                        setErrors((prev) => ({ ...prev, area: false }));
                      }
                    }}
                  />
                  {errors.area && (
                    <span className="err">Please enter your area or locality.</span>
                  )}
                </label>

                <label className="full" htmlFor="f-tel">
                  Mobile number
                  <input
                    id="f-tel"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    value={phone}
                    aria-invalid={errors.phone ? "true" : undefined}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (
                        errors.phone &&
                        /^(91|0)?[6-9]\d{9}$/.test(e.target.value.replace(/\D/g, ""))
                      ) {
                        setErrors((prev) => ({ ...prev, phone: false }));
                      }
                    }}
                  />
                  {errors.phone && (
                    <span className="err">Please enter a 10-digit Indian mobile number.</span>
                  )}
                </label>

                <button className="btn full" type="submit" disabled={submitting}>
                  {submitting ? "SUBMITTING..." : "BOOK AN APPOINTMENT"}
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Stats */}
        <div className="stats" data-reveal>
          <div className="w">
            <ul>
              <li>
                <StatCounter end={30000} suffix="+" />
                <span>Successful surgeries</span>
              </li>
              <li>
                <StatCounter end={doctors.length > 0 ? doctors.length : 200} suffix="+" />
                <span>Doctors</span>
              </li>
              <li>
                <StatCounter end={500} suffix="+" />
                <span>Beds</span>
              </li>
              <li>
                <StatCounter end={18} suffix="+" />
                <span>Specialities</span>
              </li>
              <li>
                <StatCounter end={5} />
                <span>Hospitals in Hyderabad</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Specialities */}
        <section id="specialities">
          <div className="w">
            <div className="hd" data-reveal>
              <div>
                <h2>Our specialities</h2>
                <p className="sub">
                  Find the right department. Tap Book and we fill it into the form for you.
                </p>
              </div>
              <label className="find" htmlFor="dsearch">
                <span className="vh">Search specialities</span>
                <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  id="dsearch"
                  type="search"
                  placeholder="Search a speciality or symptom, e.g. knee, heart, kidney"
                  value={deptSearch}
                  onChange={(e) => setDeptSearch(e.target.value)}
                />
              </label>
            </div>

            <ul className={`dg${showAllDepts || deptSearch.trim() ? " all" : ""}`} id="dgrid">
              {filteredSpecialities.map((sp) => (
                <li key={sp.key} title={sp.availabilityTitle}>
                  <div className="dh">
                    <span className="di">
                      <SpecialityIcon iconKey={sp.key} />
                    </span>
                    <h3>{sp.title}</h3>
                  </div>
                  <p>{sp.desc}</p>
                  <p className="acts">
                    <button
                      type="button"
                      className="btn sm"
                      onClick={() => handleBookDepartment(sp.depValue)}
                    >
                      Book
                    </button>
                    {sp.docsKey ? (
                      <button
                        type="button"
                        className="lnk"
                        onClick={() => handleShowDoctors(sp.docsKey)}
                      >
                        {sp.docsLabel}
                      </button>
                    ) : sp.learnMoreUrl ? (
                      <a
                        className="lnk"
                        href={sp.learnMoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Learn more
                      </a>
                    ) : null}
                  </p>
                </li>
              ))}
            </ul>

            {!deptSearch.trim() && (
              <p className="more">
                <button
                  type="button"
                  className="lnk"
                  aria-expanded={showAllDepts}
                  onClick={() => setShowAllDepts((prev) => !prev)}
                >
                  {showAllDepts ? "Show fewer" : `Show all ${SPECIALITIES.length} specialities`}
                </button>
              </p>
            )}

            {filteredSpecialities.length === 0 && (
              <p className="none">
                No speciality matches that search. Call 91445 14459 and we will guide you.
              </p>
            )}
          </div>
        </section>

        {/* Centres of Excellence */}
        <section className="coe">
          <div className="w">
            <ul data-reveal>
              <li className="c1">
                <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="4" y="8" width="16" height="12" rx="3" />
                  <path d="M12 8V4M9 4h6M9 14h.01M15 14h.01M2 13v3M22 13v3" />
                </svg>
                <h3>Robotic surgery</h3>
                <p>
                  Robotic-assisted orthopaedic, GI, gynaecologic, urologic and cancer surgery at Banjara Hills, and robotic knee replacement at Miyapur.
                </p>
              </li>
              <li className="c2">
                <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="5" y="4" width="14" height="17" rx="2" />
                  <path d="M9 4V2.5h6V4M9 10h6M9 14h6M9 18h3" />
                </svg>
                <h3>Kidney and liver transplant</h3>
                <p>
                  Evaluation, donor assessment, surgery and post-transplant follow-up at Banjara Hills.
                </p>
              </li>
              <li className="c3">
                <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 18v-6a5 5 0 0 1 10 0v6M5 21h14v-3H5zM12 3V1M4.2 6.2 2.8 4.8M19.8 6.2l1.4-1.4M21 12h2M1 12h2" />
                </svg>
                <h3>24/7 emergency</h3>
                <p>
                  Emergency care around the clock at Banjara Hills, Uppal, Kachiguda and Miyapur.{" "}
                  <a href="tel:+919144514459">Call +91 91445 14459</a>
                </p>
              </li>
              <li className="c4">
                <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                  <circle cx="12" cy="12" r="4" />
                </svg>
                <h3>Diagnostics under one roof</h3>
                <p>
                  MRI, CT, ultrasound and Doppler, digital X-ray, mammography, endoscopy, EEG and EMG.
                </p>
              </li>
            </ul>
          </div>
        </section>

        {/* Hospitals */}
        <section className="hosp" id="hospitals">
          <div className="w">
            <div className="hd" data-reveal>
              <div>
                <h2>Our hospitals across Hyderabad</h2>
                <p className="sub">
                  Choose a hospital to see its services, specialists and directions.
                </p>
              </div>
            </div>

            <div>
              <div className="tabs" role="tablist" aria-label="Choose a hospital">
                {HOSPITALS.map((h, idx) => (
                  <button
                    key={h.id}
                    type="button"
                    role="tab"
                    aria-selected={activeHospitalIdx === idx}
                    tabIndex={activeHospitalIdx === idx ? 0 : -1}
                    onClick={() => setActiveHospitalIdx(idx)}
                  >
                    <img src={h.thumb} alt="" width="56" height="56" decoding="async" />
                    <span>
                      <b>{h.tabTitle}</b>
                      <small>{h.phoneDisplay}</small>
                    </span>
                  </button>
                ))}
              </div>

              <div className="panels">
                {HOSPITALS.map((h, idx) => (
                  <div key={h.id} role="tabpanel" hidden={activeHospitalIdx !== idx}>
                    <img
                      className="bimg"
                      src={h.image}
                      alt={`${h.name} building`}
                      width="800"
                      height="640"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="bd">
                      <h3>{h.name}</h3>
                      <p className="blead">{h.lead}</p>
                      <ul className="hl">
                        {h.highlights.map((item, i) => (
                          <li key={i}>
                            <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="m5 12.5 4.5 4.5L19 7.5" />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>

                      {h.serving && (
                        <p className="areas">
                          <b>Serving</b> {h.serving}
                        </p>
                      )}

                      {h.tags && h.tags.length > 0 && (
                        <>
                          <h4>Specialists here</h4>
                          <ul className="tags">
                            {h.tags.map((tag) => {
                              const liveCount = doctors.length
                                ? doctors.filter(
                                    (d) =>
                                      d.areas.includes(h.locValue) &&
                                      d.deptKey === tag.docsKey
                                  ).length
                                : tag.count;
                              return (
                                <li key={tag.label}>
                                  <button
                                    type="button"
                                    onClick={() => handleShowDoctors(tag.docsKey, h.locValue)}
                                  >
                                    {tag.label}
                                    <span>{liveCount}</span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </>
                      )}

                      <p className="addr">
                        <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                          <circle cx="12" cy="9.5" r="2.5" />
                        </svg>
                        {h.address}
                      </p>

                      <p className="acts">
                        <button
                          type="button"
                          className="btn sm"
                          onClick={() => handleBookBranch(h.locValue)}
                        >
                          {h.bookLabel}
                        </button>
                        <a className="btn sm out" href={h.phoneHref}>
                          <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                          </svg>
                          {h.phoneDisplay}
                        </a>
                        <a
                          className="lnk"
                          href={h.directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Directions
                        </a>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Doctors */}
        <section className="docs" id="doctors">
          <div className="w">
            <div className="hd" data-reveal>
              <div>
                <h2>Meet our specialists</h2>
                <p className="sub">{doctorsSummaryText}</p>
              </div>
            </div>

            <div className="tools">
              <div className="dsel">
                <span className="vh">Department</span>
                <SearchableSelect
                  id="ddep"
                  variant="pill"
                  value={docDeptFilter}
                  placeholder="All departments"
                  searchPlaceholder="Search department..."
                  options={[
                    { value: "", label: `All departments (${doctors.length})` },
                    ...DOCTOR_FILTER_DEPTS.map((dep) => ({
                      value: dep.value,
                      label: `${dep.label} (${deptCounts[dep.value] || 0})`,
                    })),
                  ]}
                  onChange={(val) => setDocDeptFilter(val)}
                />
              </div>

              <div className="chips" role="group" aria-label="Filter by hospital">
                {["", "Banjara Hills", "Uppal", "Kachiguda", "Miyapur"].map((hosp) => (
                  <button
                    key={hosp || "all"}
                    type="button"
                    aria-pressed={docHospitalFilter === hosp}
                    onClick={() => setDocHospitalFilter(hosp)}
                  >
                    {hosp || "All hospitals"}
                  </button>
                ))}
              </div>

              <div className="arr">
                <button
                  type="button"
                  disabled={!canPrevDoc}
                  aria-label="Previous doctors"
                  onClick={() => slideDoctors(-1)}
                >
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  disabled={!canNextDoc}
                  aria-label="Next doctors"
                  onClick={() => slideDoctors(1)}
                >
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>

            <ul
              className="dl"
              ref={docListRef}
              onScroll={updateDocArrows}
              tabIndex={0}
              aria-label="Doctors, scroll sideways for more"
            >
              {filteredDoctors.map((docItem, idx) => (
                <li key={`${docItem.name}-${idx}`}>
                  <img
                    src={docItem.image}
                    alt={docItem.name}
                    width="360"
                    height="446"
                    loading="lazy"
                  />
                  <div>
                    <p className="dep">{docItem.deptLabel}</p>
                    <h3>{docItem.name}</h3>
                    <p className="role">{docItem.role}</p>
                    <p className="qual">{docItem.qual}</p>
                    <p className="meta">
                      <b>{docItem.exp}</b> experience
                      <br />
                      <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                        <circle cx="12" cy="9.5" r="2.5" />
                      </svg>
                      {docItem.locationLabel}
                    </p>
                    <p className="acts">
                      <button
                        type="button"
                        className="btn sm"
                        onClick={() => handleBookDoctor(docItem.docValue)}
                      >
                        Book
                      </button>
                      {docItem.profileUrl && (
                        <a
                          className="lnk"
                          href={docItem.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View profile of ${docItem.name}`}
                        >
                          Profile
                        </a>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {filteredDoctors.length === 0 && (
              <p className="none">
                No doctors match that combination. Clear one filter or call 91445 14459.
              </p>
            )}
          </div>
        </section>

        {/* Health Checkup Packages */}
        <section className="chk" id="checkups">
          <div className="w">
            <div className="hd" data-reveal>
              <div>
                <h2>Health checkup packages</h2>
                <p className="sub">
                  Catch problems early. Choose a package and we will help you book it at your nearest hospital.
                </p>
              </div>
              <a
                className="lnk"
                href="https://txhospitals.in/health-package/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Compare all packages
              </a>
            </div>

            <ul className="pk" data-reveal>
              {CHECKUP_PACKAGES.map((pkgName) => (
                <li key={pkgName}>
                  <a
                    href="#book"
                    onClick={(e) => {
                      e.preventDefault();
                      handleBookPackage(pkgName);
                    }}
                  >
                    <b>{pkgName}</b>
                    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Take a Tour */}
        <section className="tour" id="tour" ref={tourRef}>
          <div className="w" data-reveal>
            <div>
              <h2>Take a tour of TX Hospitals</h2>
              <p className="sub">Walk through our hospitals across Hyderabad before your visit.</p>
              <ul className="why">
                <li>
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6z" />
                    <path d="m8.5 12 2.5 2.5 4.5-5" />
                  </svg>
                  <span>
                    <b>NABH-accredited care</b>
                    Patient safety and quality standards.
                  </span>
                </li>
                <li>
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="4" y="8" width="16" height="12" rx="3" />
                    <path d="M12 8V4M9 4h6M9 14h.01M15 14h.01M2 13v3M22 13v3" />
                  </svg>
                  <span>
                    <b>Advanced technology</b>
                    Robotic surgery and modern diagnostics.
                  </span>
                </li>
                <li>
                  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                  </svg>
                  <span>
                    <b>International patients</b>
                    <a
                      href="https://txhospitals.in/international-patient-services/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Services for patients travelling to Hyderabad
                    </a>
                  </span>
                </li>
              </ul>
            </div>

            <div className="vid">
              {videoPlaying ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/hS4ymEAyeh8?autoplay=1&playsinline=1&rel=0&modestbranding=1${
                    videoMuted ? "&mute=1&loop=1&playlist=hS4ymEAyeh8" : ""
                  }`}
                  title="TX Hospitals complete tour"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  aria-label="Play video: TX Hospitals complete tour"
                  onClick={() => {
                    setVideoMuted(false);
                    setVideoPlaying(true);
                  }}
                >
                  <img
                    src="https://i.ytimg.com/vi/hS4ymEAyeh8/maxresdefault.jpg"
                    alt=""
                    width="1280"
                    height="720"
                    loading="lazy"
                  />
                  <span className="play">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Common Questions */}
        <section className="faq" id="faq">
          <div className="w" data-reveal>
            <div>
              <h2>Common questions</h2>
              <p className="sub">
                Not sure which doctor or department is right for you? Tell us what is wrong and we will guide you.
              </p>
              <div className="help">
                <p className="lab">Appointments</p>
                <a className="tel" href="tel:+919144514459">
                  +91 91445 14459
                </a>
                <p className="acts">
                  <a className="btn inv sm" href="#book">
                    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
                      <path d="M3 10h18M8 2.5v4M16 2.5v4" />
                    </svg>
                    Book appointment
                  </a>
                  <a
                    className="btn ghost sm"
                    href="https://wa.me/919144514459?text=Hello%20TX%20Hospitals%2C%20I%20would%20like%20to%20book%20an%20appointment."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
                    </svg>
                    WhatsApp
                  </a>
                </p>
              </div>
            </div>

            <div>
              {FAQS.map((item, idx) => (
                <details key={idx}>
                  <summary>
                    {item.q}
                    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
  );
}
