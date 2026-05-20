import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: {
    default: "Athlr — Réseau social sportif",
    template: "%s · Athlr",
  },
  description: "Come On, Let's Move Together! Le réseau social du sport en France.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Athlr",
  },
  openGraph: {
    type: "website",
    siteName: "Athlr",
    title: "Athlr — Réseau social sportif",
    description: "Come On, Let's Move Together!",
  },
  twitter: {
    card: "summary_large_image",
    title: "Athlr — Réseau social sportif",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#FF6B35",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=geist@400,500,600,700&display=swap"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
