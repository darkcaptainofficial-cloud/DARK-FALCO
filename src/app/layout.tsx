import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DARK FALCON | Premium Streetwear — Rule The Night",
    template: "%s | DARK FALCON",
  },
  description:
    "DARK FALCON is an international premium streetwear label forged in the after-dark. Heavyweight hoodies, tees and tactical pants — cut, washed and finished to obsessive standards. Est. 2016. Express worldwide shipping.",
  keywords: [
    "dark falcon",
    "premium streetwear",
    "luxury streetwear",
    "hoodies",
    "heavyweight t-shirts",
    "tactical pants",
    "falcon apparel",
  ],
  openGraph: {
    title: "DARK FALCON | Premium Streetwear — Rule The Night",
    description:
      "Forged in the after-dark. Heavyweight essentials, the Stormfront drop, express worldwide delivery.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#030c1d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/falcon-mark.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise bg-navy-950 font-body text-ice antialiased">
        {children}
      </body>
    </html>
  );
}
