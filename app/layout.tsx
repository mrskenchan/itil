import type { Metadata, Viewport } from "next";
import { Host_Grotesk, Familjen_Grotesk } from "next/font/google";
import { AppShell, PracticeDrawerProvider } from "@/components";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-host-grotesk",
  display: "swap",
});

const familjenGrotesk = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-familjen-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ITIL 4 — 7 Prácticas Estratégicas",
  description:
    "Manual interactivo de estudio sobre las 7 Prácticas Estratégicas de ITIL 4, sus sinergias con las 34 prácticas y casos de estudio.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${hostGrotesk.variable} ${familjenGrotesk.variable}`}
    >
      <body className="antialiased">
        <PracticeDrawerProvider>
          <AppShell>{children}</AppShell>
        </PracticeDrawerProvider>
      </body>
    </html>
  );
}
