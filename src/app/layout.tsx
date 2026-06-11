import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Sora } from "next/font/google";
import { SmoothScroll } from "@/components/landing/SmoothScroll";
import "./globals.css";

const bodyFont = Manrope({
  variable: "--font-gv-body",
  subsets: ["latin"],
  display: "swap",
});

const headingFont = Sora({
  variable: "--font-gv-heading",
  subsets: ["latin"],
  display: "swap",
});

const monoFont = JetBrains_Mono({
  variable: "--font-gv-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gvintell.com"),
  title: "GVINTELL | AI Operating Systems",
  description:
    "Arquitecturas IAOS que conectan datos, agentes y automatización para operar ventas, productividad y aprendizaje con inteligencia artificial.",
  openGraph: {
    type: "website",
    url: "https://gvintell.com",
    siteName: "GVINTELL",
    title: "GVINTELL | AI Operating Systems",
    description:
      "Arquitecturas IAOS que conectan datos, agentes y automatización para operar ventas, productividad y aprendizaje con inteligencia artificial.",
    images: [{ url: "/hero-gvintell-orbit.png", width: 1536, height: 1024 }],
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "GVINTELL | AI Operating Systems",
    description:
      "Arquitecturas IAOS que conectan datos, agentes y automatización para operar con inteligencia artificial.",
    images: ["/hero-gvintell-orbit.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${bodyFont.variable} ${headingFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
