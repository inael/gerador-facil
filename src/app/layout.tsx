import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8b5cf6",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://gerador.itbooster.com.br"),
  title: {
    default: "GeradorFacil - Geradores de Dados Online Gratis para Testes",
    template: "%s | GeradorFacil",
  },
  description:
    "Gere CPF, CNPJ, dados ficticios, cartao de teste, Lorem Ipsum e JSON online. 100% gratis, sem cadastro, sem envio de dados. Apenas para testes de software.",
  keywords: [
    "gerador de CPF",
    "gerador de CNPJ",
    "dados ficticios",
    "gerador de dados teste",
    "lorem ipsum",
    "gerador JSON",
    "cartao de credito teste",
  ],
  robots: "index, follow, max-image-preview:large, max-snippet:-1",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "GeradorFacil",
    title: "GeradorFacil - Geradores de Dados Online Gratis",
    description: "Gere CPF, CNPJ, dados ficticios e mais. 100% gratis e sem cadastro.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GeradorFacil - Geradores de Dados Online Gratis",
    description: "Gere CPF, CNPJ, dados ficticios e mais. 100% gratis e sem cadastro.",
  },
  alternates: {
    canonical: "https://gerador.itbooster.com.br",
    languages: { "pt-BR": "https://gerador.itbooster.com.br" },
  },
  icons: { icon: "/favicon.svg" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "GeradorFacil",
  url: "https://gerador.itbooster.com.br",
  description: "Ferramentas online gratuitas para gerar dados de teste.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6549371812887411" crossOrigin="anonymous" />
        <meta name="google-site-verification" content="g2j9tWloBrGZ-oCb6MY8FrrmECMt99GC-n6wikiCKHE" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PWWWYZNG3G" />
        <script dangerouslySetInnerHTML={{ __html: 'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-PWWWYZNG3G");' }} />
        <link rel="dns-prefetch" href="//pagead2.googlesyndication.com" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="GeradorFacil" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className={`${inter.className} bg-gray-50 text-gray-900`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
