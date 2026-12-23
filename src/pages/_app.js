import "@/styles/globals.css";
import "@/styles/adsHome.css";
import React from "react";
import Head from "next/head";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdsLayout from "@/components/AdsLayout";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <AdsLayout>
        <Component {...pageProps} />
      </AdsLayout>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}
