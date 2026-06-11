import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Галерия - Изпълнени Проекти за Ремонт на Покриви | ИРИС БИЛД ИНЖЕНЕРИНГ",
    description: "Разгледайте галерията на ИРИС БИЛД с реализирани проекти за ремонт на покриви и хидроизолация в София, Варна, Бургас, Пловдив и цяла България. Доказано качество с 15г. гаранция.",
    keywords: ["галерия ремонт покриви", "снимки ремонт покрив", "хидроизолация снимки", "ирис билд проекти", "изпълнени обекти покриви"],
    alternates: {
        canonical: 'https://pokrivniteremonti.com/galeria',
    },
    openGraph: {
        title: "Галерия - Изпълнени Проекти за Ремонт на Покриви | ИРИС БИЛД",
        description: "Над 2100 успешно завършени обекта. Разгледайте нашите реализирани проекти за ремонт на покриви и хидроизолация.",
        url: 'https://pokrivniteremonti.com/galeria',
        siteName: 'Покривни Ремонти | ИРИС БИЛД',
        locale: 'bg_BG',
        type: 'website',
        images: [{ url: 'https://pokrivniteremonti.com/og-image.jpg', width: 1200, height: 630, alt: 'Галерия изпълнени проекти ИРИС БИЛД' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: "Галерия - Изпълнени Проекти за Ремонт на Покриви | ИРИС БИЛД",
        description: "Над 2100 успешно завършени обекта. Разгледайте нашите реализирани проекти.",
        images: ['https://pokrivniteremonti.com/og-image.jpg'],
    },
};

export default function GaleriaLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
