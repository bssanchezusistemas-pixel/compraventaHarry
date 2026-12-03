import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://compraventa-harry.vercel.app"),
  title: "Compraventa Harry | Motos · Carros · Oro · Divisas · Trámites · Alquiler",
  description:
    "Compraventa Harry — Motos, carros, oro, dólares, euros, trámites vehiculares y alquiler en Colombia.",
  openGraph: {
    title: "Compraventa Harry | Motos · Carros · Oro · Divisas · Trámites · Alquiler",
    description:
      "Compraventa Harry — Motos, carros, oro, dólares, euros, trámites vehiculares y alquiler en Colombia.",
    url: "/",
    siteName: "Compraventa Harry",
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Compraventa Harry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Compraventa Harry | Motos · Carros · Oro · Divisas · Trámites · Alquiler",
    description:
      "Compraventa Harry — Motos, carros, oro, dólares, euros, trámites vehiculares y alquiler en Colombia.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
