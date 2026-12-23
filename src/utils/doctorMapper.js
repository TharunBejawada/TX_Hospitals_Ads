import { DEPTS_MAP } from "@/data/homeConstants";

const BRANCH_NAMES = [
  "Banjara Hills",
  "Uppal",
  "Kachiguda",
  "Miyapur",
  "Children's Hospital, Banjara Hills",
];

const DEPT_MATCHERS = [
  { key: "robotic", test: (s) => /robotic/.test(s) },
  { key: "cardiology", test: (s) => /cardiac|cardiology|cardiothoracic|ctvs|heart|vascular/.test(s) },
  { key: "gastro", test: (s) => /gastro|hepatology|liver/.test(s) },
  { key: "orthopaedics", test: (s) => /ortho|joint|spine/.test(s) },
  { key: "neurology", test: (s) => /neuro/.test(s) },
  { key: "oncology", test: (s) => /oncology|cancer/.test(s) },
  { key: "nephrology", test: (s) => /nephro/.test(s) },
  { key: "urology", test: (s) => /urolog|androlog/.test(s) },
  { key: "gynaecology", test: (s) => /gynaec|gynec|obstetric|mother|child|maternity/.test(s) },
  { key: "paediatrics", test: (s) => /paediat|pediat|neonat/.test(s) },
  { key: "pulmonology", test: (s) => /pulmon|respiratory|chest|sleep/.test(s) },
  { key: "internal-medicine", test: (s) => /internal\s*medicine|general\s*medicine|general\s*physician/.test(s) },
  { key: "ent", test: (s) => /\bent\b|ear|nose|throat/.test(s) },
  { key: "dermatology", test: (s) => /dermat|skin|cosmet/.test(s) },
  { key: "dental", test: (s) => /dental|maxillofacial|tooth/.test(s) },
  { key: "eye", test: (s) => /ophthalm|eye/.test(s) },
  { key: "rheumatology", test: (s) => /rheumat/.test(s) },
  { key: "transplant", test: (s) => /transplant/.test(s) },
  { key: "pain", test: (s) => /pain|anaesth|anesth/.test(s) },
  { key: "endocrinology", test: (s) => /endocrin|diabet/.test(s) },
];

function parseExperience(exp) {
  const num = parseInt(String(exp || "").replace(/\D+/g, ""), 10);
  return Number.isNaN(num) ? 0 : num;
}

export function isActiveDoctor(doc) {
  if (!doc || typeof doc !== "object") return false;
  if (!doc.name || !String(doc.name).trim()) return false;
  const status = doc.status ? String(doc.status).toLowerCase() : "";
  return (
    (status ? status === "active" : doc.enabled !== false) &&
    status !== "inactive" &&
    doc.enabled !== false
  );
}

export function sortDoctorsByPriority(doctors = []) {
  if (!Array.isArray(doctors)) return [];
  return [...doctors].sort((a, b) => {
    const rawA = a?.priorityOrder;
    const rawB = b?.priorityOrder;
    const prioA = rawA !== undefined && rawA !== null && String(rawA).trim() !== "" && Number.isFinite(Number(rawA)) ? Number(rawA) : 9999;
    const prioB = rawB !== undefined && rawB !== null && String(rawB).trim() !== "" && Number.isFinite(Number(rawB)) ? Number(rawB) : 9999;
    if (prioA !== prioB) return prioA - prioB;
    const expDiff = parseExperience(b?.experience || b?.exp) - parseExperience(a?.experience || a?.exp);
    if (expDiff !== 0) return expDiff;
    return String(a?.name || "").localeCompare(String(b?.name || ""));
  });
}

function resolveDeptKey(doc) {
  const raw = [
    doc.department,
    doc.speciality,
    doc.specialization,
    doc.designation,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  for (const matcher of DEPT_MATCHERS) {
    if (matcher.test(raw)) return matcher.key;
  }
  return "";
}

function resolveAreas(doc) {
  const combined = [
    doc.location || "",
    ...(Array.isArray(doc.locations) ? doc.locations : []),
  ]
    .join(" ")
    .toLowerCase();

  const matched = BRANCH_NAMES.filter((b) => {
    if (b === "Children's Hospital, Banjara Hills") {
      return combined.includes("children");
    }
    return combined.includes(b.toLowerCase());
  });

  if (matched.length > 0) return matched;
  if (doc.location && String(doc.location).trim()) {
    return [String(doc.location).trim()];
  }
  return [];
}

function resolveProfileUrl(url) {
  if (!url) return "";
  const trimmed = String(url).trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://txhospitals.in${trimmed.startsWith("/") ? trimmed : `/${trimmed}`}`;
}

export function normalizeApiDoctors(rawList = []) {
  if (!Array.isArray(rawList)) return [];
  const active = rawList.filter(isActiveDoctor);
  const sorted = sortDoctorsByPriority(active);

  return sorted.map((doc) => {
    const deptKey = resolveDeptKey(doc);
    const areas = resolveAreas(doc);
    const deptLabel =
      (doc.department && String(doc.department).trim()) ||
      DEPTS_MAP[deptKey]?.[0] ||
      "Specialist";

    return {
      id: doc._id || doc.id || doc.name,
      deptKey,
      bookingDepartment: DEPTS_MAP[deptKey]?.[0] || deptLabel,
      areas,
      image:
        doc.image ||
        "https://tx-hospital-doctor-images.s3.ap-south-2.amazonaws.com/doctors/default-doctor.webp",
      deptLabel,
      name: String(doc.name).trim(),
      role: String(doc.designation || doc.role || "").trim(),
      qual: String(doc.qualification || doc.qual || "").trim(),
      exp: String(doc.experience || doc.exp || "10+ Years")
        .replace(/^experience\s*:?\s*/i, "")
        .replace(/\s*experience$/i, "")
        .trim(),
      locationLabel:
        String(doc.location || "").trim() ||
        areas.join(", ") ||
        "Hyderabad",
      docValue: String(doc.name).trim(),
      profileUrl: resolveProfileUrl(doc.url || doc.profileUrl || doc.slug),
    };
  });
}
