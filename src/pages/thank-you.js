import React, { useEffect } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { CheckCircle, Home, User, Phone, MapPin, Stethoscope } from "lucide-react";

export default function ThankYou() {
  const router = useRouter();
  const { name, mobile, branch, department } = router.query;

  useEffect(() => {
    window.scrollTo({ left: 0, top: 0, behavior: "smooth" });
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "Lead");
    }
  }, []);

  return (
    <>
      <Head>
        <title>Thank You | Appointment Request Received | TX Hospitals</title>
        <meta
          name="description"
          content="Thank you for contacting TX Hospitals, Hyderabad. Our team will call you shortly to confirm your appointment. For urgent help, call +91 91445 14459."
        />
      </Head>

      <main className="min-h-[75vh] flex items-center justify-center px-4 py-12 bg-[#fdf2f8]">
        <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl overflow-hidden border border-[#f0d3e0]">
          <div className="bg-[#be185d] p-8 text-center text-white">
            <div className="w-16 h-16 bg-white rounded-full mx-auto flex items-center justify-center shadow-md mb-4 text-[#be185d]">
              <CheckCircle size={36} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Thank You!</h1>
            <p className="text-pink-100 text-sm sm:text-base mt-2">
              Your appointment request has been received. Our team will call you shortly to confirm your slot.
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {(name || mobile || branch || department) && (
              <div className="space-y-3 bg-[#fdf2f8]/70 p-5 rounded-2xl border border-[#f0d3e0] mb-6 text-sm">
                {name && (
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-2 text-[#5f5a5d] font-medium">
                      <User size={16} className="text-[#be185d]" /> Name
                    </span>
                    <span className="font-bold text-[#2b2529]">{name}</span>
                  </div>
                )}
                {mobile && (
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-2 text-[#5f5a5d] font-medium">
                      <Phone size={16} className="text-[#be185d]" /> Mobile
                    </span>
                    <span className="font-bold text-[#2b2529]">{mobile}</span>
                  </div>
                )}
                {branch && (
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-2 text-[#5f5a5d] font-medium">
                      <MapPin size={16} className="text-[#be185d]" /> Branch
                    </span>
                    <span className="font-bold text-[#2b2529]">{branch}</span>
                  </div>
                )}
                {department && (
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-2 text-[#5f5a5d] font-medium">
                      <Stethoscope size={16} className="text-[#be185d]" /> Department
                    </span>
                    <span className="font-bold text-[#2b2529]">{department}</span>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/"
                className="flex-1 flex items-center justify-center gap-2 bg-[#be185d] hover:bg-[#9d1450] text-white font-bold py-3.5 px-5 rounded-full transition text-sm"
              >
                <Home size={18} />
                Back to Homepage
              </Link>
              <a
                href="tel:+919144514459"
                className="flex-1 flex items-center justify-center gap-2 border-2 border-[#be185d] text-[#be185d] hover:bg-[#be185d] hover:text-white font-bold py-3.5 px-5 rounded-full transition text-sm"
              >
                <Phone size={18} />
                Call 91445 14459
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
