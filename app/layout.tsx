// import type { Metadata, Viewport } from "next";
// import { Bricolage_Grotesque, Inter } from "next/font/google";
// import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
// import { CustomCursor } from "@/components/custom-cursor";
// import { JsonLd } from "@/components/json-ld";
// import "./globals.css";

// const bricolage = Bricolage_Grotesque({
//   subsets: ["latin"],
//   weight: ["600", "700", "800"],
//   variable: "--font-bricolage",
//   display: "swap",
// });
// const inter = Inter({
//   subsets: ["latin"],
//   weight: ["400", "500", "600"],
//   variable: "--font-inter",
//   display: "swap",
// });

// const title =
//   "Industrial Training in Chandigarh | 100% Placement Support | Netmax";
// const description =
//   "ISO-certified IT training institute in Sector 34A, Chandigarh since 2001. Job-oriented courses in AI, Data Science, DevOps, Full Stack and Cyber Security with 100% placement support, plus AI industrial automation.";

// export const metadata: Metadata = {
//   metadataBase: new URL(`${process.env.SITE_URL}`),
//   title,
//   description,
//   alternates: {
//     canonical: "/",
//   },
//   verification: {
//     google: "yOBd23Hw9qlId757WrLqrWaqBKNUMU0GzT_RoWkfCJc",
//   },
//   openGraph: {
//     title,
//     description,
//     type: "website",
//     siteName: "Netmax Technologies",
//     locale: "en_IN",
//     images: [
//       {
//         url: "/images/hero-student.png",
//         width: 1200,
//         height: 630,
//         alt: "Netmax Technologies students",
//       },
//     ],
//   },
//   twitter: {
//     card: "summary_large_image",
//     title,
//     description,
//     images: ["/images/hero-student.png"],
//   },
// };

// export const viewport: Viewport = {
//   themeColor: "#05201a",
//   width: "device-width",
//   initialScale: 1,
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   // console.log("GOOGLE-SITE-verfication", process.env.GOOGLE_SITE_VERIFICATION);
//   return (
//     <html
//       lang="en"
//       className={`${bricolage.variable} ${inter.variable} bg-forest-900`}
//       suppressHydrationWarning
//     >
//       <body>
//         <a
//           href="#main"
//           className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ember-500 focus:px-5 focus:py-3 focus:font-semibold focus:text-forest-900"
//         >
//           Skip to content
//         </a>
//         <JsonLd />
//         <SmoothScrollProvider>
//           <CustomCursor />
//           {children}
//         </SmoothScrollProvider>
//       </body>
//     </html>
//   );
// }

import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { RouteAwareShell } from "@/components/providers/route-aware-shell";
import { JsonLd } from "@/components/json-ld";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Script from "next/script";
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const title =
  "Industrial Training in Chandigarh | 100% Placement Support | Netmax";
const description =
  "ISO-certified IT training institute in Sector 34A, Chandigarh since 2001. Job-oriented courses in AI, Data Science, DevOps, Full Stack and Cyber Security with 100% placement support, plus AI industrial automation.";

export const metadata: Metadata = {
  metadataBase: new URL(`${process.env.SITE_URL}`),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  verification: {
    google: "yOBd23Hw9qlId757WrLqrWaqBKNUMU0GzT_RoWkfCJc",
  },
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Netmax Technologies",
    locale: "en_IN",
    images: [
      {
        url: "/images/hero-student.png",
        width: 1200,
        height: 630,
        alt: "Netmax Technologies students",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/hero-student.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#05201a",
  width: "device-width",
  initialScale: 1,
};

const adminThemeScript = `
(function () {
  try {
    if (!window.location.pathname.startsWith('/admin')) return;
    var stored = window.localStorage.getItem('theme') || 'light';
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = stored === 'dark' || (stored === 'system' && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${inter.variable} bg-forest-900`}
      suppressHydrationWarning
    >
      <head>
        <Script
          id="admin-theme"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: adminThemeScript,
          }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ember-500 focus:px-5 focus:py-3 focus:font-semibold focus:text-forest-900"
        >
          Skip to content
        </a>
        <JsonLd />
        <RouteAwareShell>{children}</RouteAwareShell>
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
      </body>
    </html>
  );
}
