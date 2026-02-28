import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import "./globals.css";

const inter = Inter({
    subsets: ["latin", "cyrillic"],
    variable: "--font-inter"
});

export const metadata: Metadata = {
    title: {
        default: "Ремонт на покриви София, Пловдив, Варна, Бургас - ИРИС БИЛД ИНЖЕНЕРИНГ",
        template: "%s | ИРИС БИЛД ИНЖЕНЕРИНГ"
    },
    description: "Професионален ремонт на покриви в София, Пловдив, Варна, Бургас, Благоевград, Шумен и Враца. Хидроизолация и изграждане на нови покриви с 15г. гаранция.",
    keywords: [
        "ремонт на покриви", 
        "ремонт на покриви София", 
        "ремонт на покриви Варна", 
        "ремонт на покриви Бургас", 
        "хидроизолация", 
        "цени ремонт на покриви"
    ],
    authors: [{ name: "ИРИС БИЛД ИНЖЕНЕРИНГ" }],
    creator: "ИРИС БИЛД ИНЖЕНЕРИНГ",
    publisher: "ИРИС БИЛД ИНЖЕНЕРИНГ",
    openGraph: {
        title: "Ремонт на покриви в цяла България - ИРИС БИЛД ИНЖЕНЕРИНГ",
        description: "Качествен ремонт на покриви с гаранция в София, Пловдив, Варна и страната. Потърсете ни за безплатен оглед!",
        url: 'https://iris-build.bg',
        siteName: 'ИРИС БИЛД ИНЖЕНЕРИНГ',
        locale: 'bg_BG',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "RoofingContractor",
        "name": "ИРИС БИЛД ИНЖЕНЕРИНГ",
        "image": "https://iris-build.bg/images/logo.jpg",
        "url": "https://iris-build.bg",
        "telephone": "+359892041499",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "София",
            "addressLocality": "София",
            "postalCode": "1000",
            "addressCountry": "BG"
        }
    };

    return (
        <html lang="bg">
            <body className={`${inter.variable} font-sans antialiased text-gray-800 bg-slate-50 pb-20 lg:pb-0`}>
                <Script
                    id="json-ld"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                {children}
                <StickyMobileCTA />

                {/* Google Analytics */}
                <Script src="https://www.googletagmanager.com/gtag/js?id=UA-118774042-1" strategy="afterInteractive" />
                <Script id="google-analytics" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', 'UA-118774042-1');
                    `}
                </Script>
            </body>
        </html>
    );
}
