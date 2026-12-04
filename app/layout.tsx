import type { Metadata } from "next";
import Script from "next/script";
import { otica } from "@/config/otica";
import "./globals.css";

export const metadata: Metadata = {
  title: `${otica.nome} — ${otica.slogan}`,
  description: otica.ofertaPrincipal.subtitulo,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const vars = {
    "--primaria": otica.cores.primaria,
    "--destaque": otica.cores.destaque,
    "--fundo": otica.cores.fundo,
  } as React.CSSProperties;
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        {otica.gtmId && (
          <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${otica.gtmId}');`}</Script>
        )}
        {otica.pixelId && (
          <Script id="pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${otica.pixelId}');fbq('track','PageView');`}</Script>
        )}
      </head>
      <body style={vars}>{children}</body>
    </html>
  );
}
