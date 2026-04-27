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
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: "Галерия - Изпълнени Проекти за Ремонт на Покриви | ИРИС БИЛД",
        description: "Над 2100 успешно завършени обекта. Разгледайте нашите реализирани проекти.",
    },
};

export default function GaleriaLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
