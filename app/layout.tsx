
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import "./globals.css";

const inter = Inter({
    subsets: ["latin", "cyrillic"],
    variable: "--font-inter",
    display: 'swap',
});

export const metadata: Metadata = {
    metadataBase: new URL('https://pokrivniteremonti.com'),
    title: {
        default: "Ремонт на покриви в цяла България - ИРИС БИЛД ИНЖЕНЕРИНГ",
        template: "%s | ИРИС БИЛД ИНЖЕНЕРИНГ"
    },
    description: "Професионален ремонт на покриви в цяла България. Хидроизолация, частичен и основен ремонт с 15г. писмена гаранция. Над 2100 завършени обекта. Безплатен оглед.",
    keywords: [
        "ремонт на покриви", 
        "ремонт на покриви София", 
        "ремонт на покриви Варна", 
        "ремонт на покриви Бургас", 
        "ремонт на покриви Пловдив",
        "хидроизолация на покриви", 
        "изграждане на покрив",
        "цени ремонт на покриви 2026",
        "майстори за покриви",
        "частичен ремонт на покриви",
        "кърпене на покриви"
    ],
    authors: [{ name: "ИРИС БИЛД ИНЖЕНЕРИНГ" }],
    creator: "ИРИС БИЛД ИНЖЕНЕРИНГ",
    publisher: "ИРИС БИЛД ИНЖЕНЕРИНГ",
    alternates: {
        canonical: '/',
    },
    openGraph: {
        title: "Ремонт на покриви в цяла България - ИРИС БИЛД ИНЖЕНЕРИНГ",
        description: "Качествен ремонт на покриви с гаранция в София, Пловдив, Варна и страната. Потърсете ни за безплатен оглед!",
        url: 'https://pokrivniteremonti.com',
        siteName: 'ИРИС БИЛД ИНЖЕНЕРИНГ',
        locale: 'bg_BG',
        type: 'website',
        images: [{ url: 'https://pokrivniteremonti.com/og-image.jpg', width: 1200, height: 630, alt: 'Ремонт на покриви - ИРИС БИЛД ИНЖЕНЕРИНГ' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: "Ремонт на покриви в цяла България - ИРИС БИЛД ИНЖЕНЕРИНГ",
        description: "Качествен ремонт на покриви с гаранция в София, Пловдив, Варна и страната. Потърсете ни за безплатен оглед!",
        images: ['https://pokrivniteremonti.com/og-image.jpg'],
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
        "alternateName": "Iris Build Engineering",
        "legalName": "ИРИС БИЛД ИНЖЕНЕРИНГ ЕООД",
        "description": "Лидер в професионалния ремонт на покриви, хидроизолация, частичен ремонт и изграждане на нови покриви в София, Пловдив, Варна, Бургас и цяла България. 15 години опит и над 2100 обекта.",
        "image": "https://pokrivniteremonti.com/images/logo.jpg",
        "logo": "https://pokrivniteremonti.com/images/logo.jpg",
        "url": "https://pokrivniteremonti.com",
        "telephone": "+359892041499",
        "email": "elisacvetkova@abv.bg",
        "priceRange": "$$",
        "foundingDate": "2011-01-01",
        "award": "Над 2100 успешно завършени обекта в цяла България",
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5",
            "reviewCount": "184",
            "bestRating": "5",
            "worstRating": "1"
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "opens": "00:00",
            "closes": "23:59"
        },
        "hasMap": "https://www.google.com/maps/place/%D0%98%D1%80%D0%B8%D1%81+%D0%91%D0%B8%D0%BB%D0%B4/@42.1430512,24.7572527,17z/data=!3m1!4b1!4m6!3m5!1s0x8a4380ffc11c22b9:0x3ac8f2c333225ccd!8m2!3d42.1430512!4d24.7572527!16s%2Fg%2F11y_zkvrt4",
        "sameAs": [
            "https://maps.app.goo.gl/QryhVm8Nat2cUfjAA",
            "https://www.google.com/maps/place/%D0%98%D1%80%D0%B8%D1%81+%D0%91%D0%B8%D0%BB%D0%B4/@42.1430512,24.7572527,17z/data=!3m1!4b1!4m6!3m5!1s0x8a4380ffc11c22b9:0x3ac8f2c333225ccd!8m2!3d42.1430512!4d24.7572527!16s%2Fg%2F11y_zkvrt4"
        ],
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
        "location": [
            {
                "@type": "Place",
                "name": "ИРИС БИЛД ИНЖЕНЕРИНГ - София",
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "София",
                    "postalCode": "1000",
                    "addressCountry": "BG"
                },
                "geo": { "@type": "GeoCoordinates", "latitude": 42.6977, "longitude": 23.3219 }
            },
            {
                "@type": "Place",
                "name": "ИРИС БИЛД ИНЖЕНЕРИНГ - Пловдив",
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Пловдив",
                    "postalCode": "4000",
                    "addressCountry": "BG"
                },
                "geo": { "@type": "GeoCoordinates", "latitude": 42.1354, "longitude": 24.7453 }
            },
            {
                "@type": "Place",
                "name": "ИРИС БИЛД ИНЖЕНЕРИНГ - Варна",
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Варна",
                    "postalCode": "9000",
                    "addressCountry": "BG"
                },
                "geo": { "@type": "GeoCoordinates", "latitude": 43.2141, "longitude": 27.9147 }
            },
            {
                "@type": "Place",
                "name": "ИРИС БИЛД ИНЖЕНЕРИНГ - Бургас",
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Бургас",
                    "postalCode": "8000",
                    "addressCountry": "BG"
                },
                "geo": { "@type": "GeoCoordinates", "latitude": 42.5048, "longitude": 27.4626 }
            }
        ],
        "knowsAbout": [
            "ремонт на покриви",
            "хидроизолация на покриви",
            "частичен ремонт на покриви",
            "изграждане на нови покриви",
            "тенекеджийски услуги",
            "надстройка на тавани"
        ],
        "areaServed": [
            "София", "Пловдив", "Варна", "Бургас", "Русе", "Стара Загора", "Плевен", "Сливен", "Добрич", "Шумен", "Перник", "Хасково", "Ямбол", "Пазарджик", "Благоевград", "Велико Търново", "Враца", "Габрово", "Видин", "Монтана", "Кюстендил", "Кърджали", "Ловеч", "Силистра", "Разград", "Смолян", "Търговище", "Дупница", "Казанлък", "Асеновград", "Димитровград", "Сандански", "Самоков", "Лом", "Свищов", "Троян", "Велинград", "Ботевград", "Гоце Делчев", "Пещера", "Карлово", "Свиленград", "Панагюрище", "Чирпан", "Попово", "Раковски", "Радомир", "Първомай", "Берковица", "Раднево", "Поморие", "Провадия", "Нови Пазар", "Червен бряг", "Козлодуй", "Севлиево", "Мездра", "Ихтиман", "Омуртаг", "Симитли", "Септември", "Сопот", "Кричим", "Белослав", "Девня", "Божурище", "Костинброд", "Елин Пелин"
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Покривни Услуги",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Частичен ремонт на покриви и спиране на течове",
                        "description": "Експресно отстраняване на течове и подмяна на счупени керемиди."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Основен ремонт на покриви с керемиди",
                        "description": "Цялостен ремонт на покриви, пренареждане на керемиди и подмяна на дървена скара."
                    }
                }
            ]
        }
    };

    const websiteJsonLd = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": "https://pokrivniteremonti.com/#website",
        "url": "https://pokrivniteremonti.com",
        "name": "ИРИС БИЛД ИНЖЕНЕРИНГ",
        "description": "Професионален ремонт на покриви в цяла България с 15г. гаранция",
        "inLanguage": "bg",
        "publisher": {
            "@type": "RoofingContractor",
            "@id": "https://pokrivniteremonti.com/#organization",
            "name": "ИРИС БИЛД ИНЖЕНЕРИНГ"
        },
        "potentialAction": {
            "@type": "SearchAction",
            "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://pokrivniteremonti.com/gradove/{search_term_string}"
            },
            "query-input": "required name=search_term_string"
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
                <Script
                    id="json-ld-website"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
                />
                
                <Script src="https://www.googletagmanager.com/gtag/js?id=G-Q2VNEKS65H" strategy="afterInteractive" />
                <Script id="google-analytics" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', 'G-Q2VNEKS65H');

                        // Core Web Vitals reporting
                        function sendWebVital(name, value, id) {
                            gtag('event', name, {
                                event_category: 'Web Vitals',
                                event_label: id,
                                value: Math.round(name === 'CLS' ? value * 1000 : value),
                                non_interaction: true,
                            });
                        }
                        if (typeof PerformanceObserver !== 'undefined') {
                            try {
                                new PerformanceObserver(function(list) {
                                    list.getEntries().forEach(function(entry) {
                                        sendWebVital('LCP', entry.startTime, entry.id || 'lcp');
                                    });
                                }).observe({ type: 'largest-contentful-paint', buffered: true });
                                new PerformanceObserver(function(list) {
                                    list.getEntries().forEach(function(entry) {
                                        sendWebVital('CLS', entry.value, entry.id || 'cls');
                                    });
                                }).observe({ type: 'layout-shift', buffered: true });
                                new PerformanceObserver(function(list) {
                                    list.getEntries().forEach(function(entry) {
                                        sendWebVital('FID', entry.processingStart - entry.startTime, entry.id || 'fid');
                                    });
                                }).observe({ type: 'first-input', buffered: true });
                            } catch(e) {}
                        }

                        document.addEventListener('click', function(e) {
                            var telLink = e.target.closest('a[href^="tel:"]');
                            if (telLink) {
                                gtag('event', 'call_conversion', {
                                    'event_category': 'Lead Generation',
                                    'event_label': telLink.href,
                                    'value': 1
                                });
                            }
                        });
                    `}
                </Script>

                {children}
                <StickyMobileCTA />
            </body>
        </html>
    );
}
