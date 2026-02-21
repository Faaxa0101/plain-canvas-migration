import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
    subsets: ["latin", "cyrillic"],
    variable: "--font-inter"
});

export const metadata: Metadata = {
    title: "Ремонт на покриви София - ИРИС БИЛД ИНЖЕНЕРИНГ",
    description: "Ремонт на покриви София и страната - професионален ремонт на покриви, хидроизолация на покриви и изграждане на нови покривни конструкции.",
    keywords: "ремонт на покриви София, покривни ремонти, ремонт на покриви, ремонт на плосък покрив, ремонт покрив на блок, ремонт на скатен покрив, ремонт на покрив на къща, пренареждане на керемиди, ремонт на покриви цена, цена за ремонт на покрив, хидроизолация на покрив, хидроизолация на блок, хидроизолация на къща, битумна хидроизолация, цена за хидроизолация, фирма за хидроизолация, фирма за ремонт на покриви, ремонт на покриви София, ремонт на покриви град",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="bg">
            <head>
                <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
                <link rel="icon" href="/favicon.ico" type="image/x-icon" />

                {/* CSS files migrated to public directory */}
                <link rel="stylesheet" href="/css/flexslider.css" type="text/css" media="all" />
                <link rel="stylesheet" href="/css/owl.carousel.css" type="text/css" media="all" />
                <link rel="stylesheet" href="/css/bootstrap.css" />
                <link rel="stylesheet" href="/css/style.css" type="text/css" media="all" />
                <link rel="stylesheet" href="/css/fontawesome-all.css" />

                <link href="//fonts.googleapis.com/css?family=Raleway:100,100i,200,200i,300,300i,400,400i,500,500i,600,600i,700,700i,800,800i,900,900i&amp;subset=latin-ext" rel="stylesheet" />
            </head>
            <body className={`${inter.variable} font-sans antialiased text-gray-800 bg-slate-50`}>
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
