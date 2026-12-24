import { Html, Head, Main, NextScript } from "next/document";

const META_PIXEL = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1181521301131379');
fbq('track', 'PageView');
`;

// Shared by both GTM containers. The gtm.start event is what fires GTM's "All Pages" triggers.
const DATA_LAYER = `
window.dataLayer = window.dataLayer || [];
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
`;

export default function Document() {
  return (
    <Html lang="en-IN">
      <Head>
        {/* Meta Pixel */}
        <script dangerouslySetInnerHTML={{ __html: META_PIXEL }} />

        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{ __html: DATA_LAYER }} />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5ZZDMLC2" />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5GMMW72H" />

        <link rel="icon" href="/images/favicon.png" />
        <link rel="apple-touch-icon" href="/images/favicon.png" />
        <meta name="theme-color" content="#be185d" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="preconnect"
          href="https://tx-hospital-images.s3.ap-south-2.amazonaws.com"
          crossOrigin="anonymous"
        />
        <link
          rel="dns-prefetch"
          href="https://tx-hospital-images.s3.ap-south-2.amazonaws.com"
        />
      </Head>
      <body>
        {/* Meta Pixel no-JavaScript fallback: an <img> is not valid inside <head> */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1181521301131379&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
