import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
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
        "ремонт на покриви Благоевград", 
        "ремонт на покриви Пловдив", 
        "ремонт на покриви Шумен", 
        "ремонт на покриви Враца", 
        "хидроизолация", 
        "изграждане на покрив", 
        "цени ремонт на покриви"
    ],
    authors: [{ name: "ИРИС БИЛД ИНЖЕНЕРИНГ" }],
    creator: "ИРИС БИЛД ИНЖЕНЕРИНГ",
    publisher: "ИРИС БИЛД ИНЖЕНЕРИНГ",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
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
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 42.6977,
            "longitude": 23.3219
        },
        "servesArea": [
            { "@type": "City", "name": "София" },
            { "@type": "City", "name": "Пловдив" },
            { "@type": "City", "name": "Варна" },
            { "@type": "City", "name": "Бургас" },
            { "@type": "City", "name": "Благоевград" },
            { "@type": "City", "name": "Шумен" },
            { "@type": "City", "name": "Враца" }
        ],
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday"
            ],
            "opens": "00:00",
            "closes": "23:59"
        },
        "priceRange": "$$"
    };

    return (
        <html lang="bg">
            <head>
                <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
                <link rel="icon" href="/favicon.ico" type="image/x-icon" />
                
                <link rel="stylesheet" href="/css/flexslider.css" type="text/css" media="all" />
                <link rel="stylesheet" href="/css/owl.carousel.css" type="text/css" media="all" />
                <link rel="stylesheet" href="/css/bootstrap.css" />
                <link rel="stylesheet" href="/css/style.css" type="text/css" media="all" />
                <link rel="stylesheet" href="/css/fontawesome-all.css" />
                <link href="//fonts.googleapis.com/css?family=Raleway:100,100i,200,200i,300,300i,400,400i,500,500i,600,600i,700,700i,800,800i,900,900i&amp;subset=latin-ext" rel="stylesheet" />
            </head>
            <body className={`${inter.variable} font-sans antialiased text-gray-800 bg-slate-50`}>
                <Script
                    id="json-ld"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                {children}

                {/* Scripts */}
                <Script src="/js/jquery-2.1.4.min.js" strategy="beforeInteractive" />
                <Script src="/js/bootstrap.js" strategy="afterInteractive" />
                <Script src="/js/odometer.js" strategy="afterInteractive" />
                <Script src="/js/SmoothScroll.min.js" strategy="afterInteractive" />
                <Script src="/js/move-top.js" strategy="afterInteractive" />
                <Script src="/js/easing.js" strategy="afterInteractive" />
                <Script src="/js/jquery.flexslider.js" strategy="afterInteractive" />
                <Script src="/js/jquery.quicksand.js" strategy="afterInteractive" />
                <Script src="/js/jquery.prettyPhoto.js" strategy="afterInteractive" />
                <Script src="/js/script.js" strategy="afterInteractive" />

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

                {/* TYXO */}
                <Script id="tyxo-analytics" strategy="afterInteractive">
                    {`
            (function(i,s,o,g,r,a,m){i['TyxoObject']=r;i[r]=i[r]||function(){
            (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
            m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
            })(window,document,'script','//s.tyxo.com/c.js','tx');
            tx('create', 'TX-734058204619');
            tx('pageview');
          `}
                </Script>
            </body>
        </html>
    );
}
