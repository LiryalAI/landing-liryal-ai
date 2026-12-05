import type { Metadata, Viewport } from "next";
import { DM_Mono, DM_Sans } from "next/font/google";

import { JsonLd } from "@/components/seo/json-ld";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/jsonld";
import { localeInitScript } from "@/i18n/config";
import { themeInitScript } from "@/lib/theme";
import { BRAND_NAME, DEFAULT_DESCRIPTION, SITE_URL } from "@/lib/seo/constants";

import "./globals.css";

/**
 * Tipografía estilo qure.ai:
 * - Texto: DM Sans.
 * - Etiquetas y datos: DM Mono.
 * - Titulares: qure.ai usa "Aether Neue" (fuente comercial, requiere licencia).
 *   Usamos DM Sans ligera con tracking cerrado como sustituto libre; si compráis
 *   la licencia, cambiad `display` por `next/font/local` con los .woff2.
 */
const sans = DM_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const mono = DM_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const display = DM_Sans({
  variable: "--font-display-family",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

/**
 * Código de Google Search Console. Se lee solo en el servidor, así que va sin
 * prefijo público (GOOGLE_SITE_VERIFICATION); el nombre antiguo sigue valiendo.
 * Se ignora si contiene el nombre de la variable en vez del código real.
 */
const rawVerification = (
  process.env.GOOGLE_SITE_VERIFICATION ?? process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
)?.trim();
const googleVerification =
  rawVerification && !/SITE_VERIFICATION$/.test(rawVerification) ? rawVerification : undefined;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#02050c" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} AI — Health Tech · IA para la salud`,
    template: `%s — ${BRAND_NAME} AI`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: BRAND_NAME,
  keywords: [
    "health tech",
    "inteligencia artificial médica",
    "IA para la salud",
    "diagnóstico asistido por IA",
    "detección de tuberculosis",
    "detección de cáncer de pulmón",
    "detección de anemia",
    "radiología con IA",
    "Liryal AI",
  ],
  authors: [{ name: BRAND_NAME, url: SITE_URL }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Código de Google Search Console (Configuración → Verificación → etiqueta HTML).
  verification: googleVerification ? { google: googleVerification } : undefined,
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: `${BRAND_NAME} AI`,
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
      className={`tone-light ${sans.variable} ${mono.variable} ${display.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript + localeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        {children}
      </body>
    </html>
  );
}
