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
        default: "Ремонт на покриви София, Пловдив, Варна, Бургас - ИРИС БИЛД ИНЖЕНЕРИНГ",
        template: "%s | ИРИС БИЛД ИНЖЕНЕРИНГ"
    },
    description: "Професионален ремонт на покриви в София, Пловдив, Варна, Бургас, Благоевград, Шумен и цяла България. Хидроизолация и изграждане на нови покриви с 15г. гаранция. Топ цени!",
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
        "ремонт на покриви Благоевград",
        "ремонт на покриви Шумен",
        "ремонт на покриви Враца"
    ],
    alternates: {
        canonical: '/',
    },
    authors: [{ name: "ИРИС БИЛД ИНЖЕНЕРИНГ" }],
    creator: "ИРИС БИЛД ИНЖЕНЕРИНГ",
    publisher: "ИРИС БИЛД ИНЖЕНЕРИНГ",
    openGraph: {
        title: "Ремонт на покриви в цяла България - ИРИС БИЛД ИНЖЕНЕРИНГ",
        description: "Качествен ремонт на покриви с гаранция in София, Пловдив, Варна и страната. Потърсете ни за безплатен оглед!",
        url: 'https://pokrivniteremonti.com',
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
        "alternateName": "Iris Build Engineering",
        "legalName": "ИРИС БИЛД ИНЖЕНЕРИНГ ЕООД",
        "description": "Лидер в професионалния ремонт на покриви, хидроизолация и изграждане на нови покриви в София, Пловдив, Варна, Бургас и цяла България. 15 години опит и над 2100 обекта.",
        "image": "https://pokrivniteremonti.com/images/logo.jpg",
        "logo": "https://pokrivniteremonti.com/images/logo.jpg",
        "url": "https://pokrivniteremonti.com",
        "telephone": "+359892041499",
        "email": "elisacvetkova@abv.bg",
        "priceRange": "$$",
        "foundingDate": "2011-01-01",
        "award": "Над 2100 успешно завършени обекта в цяла България",
        "hasMap": "https://share.google/wxdAFv9rFnPnhOhN3",
        "sameAs": [
            "https://share.google/wxdAFv9rFnPnhOhN3",
            "https://pokrivniteremonti.com"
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
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
            ],
            "opens": "00:00",
            "closes": "23:59"
        },
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+359892041499",
            "contactType": "customer service",
            "areaServed": "BG",
            "availableLanguage": ["Bulgarian", "English"]
        },
        "knowsAbout": [
            "ремонт на покриви",
            "хидроизолация на покриви",
            "изграждане на нови покриви",
            "тенекеджийски услуги",
            "надстройка на тавани",
            "метални керемиди",
            "битумни шиндли",
            "покривни прозорци Velux",
            "американски безшевни улуци",
            "двойна летвена скара",
            "паропропускливи мембрани"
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
                        "name": "Ремонт на покриви с керемиди Bramac и Tondach",
                        "description": "Цялостен ремонт на покриви, пренареждане на керемиди и подмяна на дървена скара."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Хидроизолация на плоски покриви и тераси",
                        "description": "Полагане на воалит и течна гума for трайна защита от течове."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Изграждане на нови покривни конструкции",
                        "description": "Проектиране и изграждане на дървени и метални покриви от нулата."
                    }
                }
            ]
        },
        "potentialAction": {
            "@type": "CommunicateAction",
            "target": {
                "@type": "EntryPoint",
                "urlTemplate": "tel:+359892041499",
                "actionPlatform": [
                    "http://schema.org/DesktopWebPlatform",
                    "http://schema.org/MobileWebPlatform",
                    "http://schema.org/IOSPlatform",
                    "http://schema.org/AndroidPlatform"
                ]
            },
            "result": {
                "@type": "Message",
                "name": "Запитване за безплатен оглед"
            }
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
                
                {/* Google Analytics 4 (GA4) with Global Call Tracking */}
                <Script src="https://www.googletagmanager.com/gtag/js?id=G-Q2VNEKS65H" strategy="afterInteractive" />
                <Script id="google-analytics" strategy="afterInteractive">
                    {`
                        window.dataLayer = window.dataLayer || [];
                        function gtag(){dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', 'G-Q2VNEKS65H');

                        // Global Call Conversion Tracker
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
