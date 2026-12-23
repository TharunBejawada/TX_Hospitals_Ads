import Head from "next/head";
import AdsHomePage from "@/components/AdsHomePage";
import CONFIG from "@/config";
import { normalizeApiDoctors } from "@/utils/doctorMapper";

export default function Home({ initialDoctors = [] }) {
  const doctorCountText = initialDoctors.length > 0 ? `${initialDoctors.length}+` : "83+";

  return (
    <>
      <Head>
        <title>Multispeciality Hospital in Hyderabad | TX Hospitals | Book Appointment</title>
        <meta
          name="description"
          content={`TX Hospitals: 18+ specialities and ${doctorCountText} specialists across Banjara Hills, Uppal, Kachiguda, Miyapur and the TX Children's Hospital. 24/7 emergency care. Book an appointment in under a minute.`}
        />
        <meta property="og:title" content="TX Hospitals, multispeciality care across Hyderabad" />
        <meta
          property="og:description"
          content="18+ specialities, 5 hospitals, 24/7 emergency care. Book an appointment in under a minute."
        />
        <meta property="og:image" content="/images/hero-care.webp" />
        <meta property="og:type" content="website" />
      </Head>
      <AdsHomePage initialDoctors={initialDoctors} />
    </>
  );
}

export async function getServerSideProps({ res }) {
  if (res) {
    res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
  }
  let initialDoctors = [];
  try {
    let response = await fetch(`${CONFIG.API_BASE_URL}/getDoctorsList`);
    if (!response.ok) {
      response = await fetch(`${CONFIG.API_BASE_URL}/getAllDoctors`);
    }
    if (response.ok) {
      const data = await response.json();
      initialDoctors = normalizeApiDoctors(data);
    }
  } catch (err) {
    console.error("Error fetching doctors in AdsHome getServerSideProps:", err);
  }
  return {
    props: {
      initialDoctors,
    },
  };
}
