import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import ReduxProvider from "./ReduxProvider";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Connect",
  description: "Connect and know what's going on!!",
  keywords: [
    "Con-nect",
    "Connect",
    "Connect.social",
    "Connect Social",
    "University of Ghana",
    "lms",
    "BECE",
    "WASSCE",
    "Past Questions",
    "University",
    "Kelvin Mhacwilson",
    "Junior High School",
    "Senior High School",
    "Text Book",
    "Connect University",
    "Passco"
  ],
  verification: {
    google: "skjk5yi2G8xvkIRFNKNC9gmnxVQMzrxPfROLezmV6b8",
  },
  authors: [
    { name: "Kelvin Mhacwilson", url: "https://kelvinmhacwilson.netlify.app/" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ReduxProvider>
          <SpeedInsights />
          <Toaster />
          <main>{children}</main>
        </ReduxProvider>
      </body>
    </html>
  );
}
