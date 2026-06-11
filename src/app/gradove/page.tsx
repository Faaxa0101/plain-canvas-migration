import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import type { Metadata } from 'next';
import { MapPin, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Ремонт на Покриви по Градове | Ирис Билд Инженеринг',
    description: 'Професионален ремонт на покриви в 60+ български града. Намерете информация за покривен ремонт във вашия град — цени, гаранции и безплатен оглед.',
    keywords: 'ремонт на покриви градове, ремонт на покриви българия, покривен ремонт по градове',
    alternates: {
        canonical: 'https://pokrivniteremonti.com/gradove',
    },
};

const CITIES: { slug: string; name: string }[] = [
    { slug: "софия", name: "София" },
    { slug: "пловдив", name: "Пловдив" },
    { slug: "варна", name: "Варна" },
    { slug: "бургас", name: "Бургас" },
    { slug: "русе", name: "Русе" },
    { slug: "стара-загора", name: "Стара Загора" },
    { slug: "плевен", name: "Плевен" },
    { slug: "сливен", name: "Сливен" },
    { slug: "добрич", name: "Добрич" },
    { slug: "шумен", name: "Шумен" },
    { slug: "перник", name: "Перник" },
    { slug: "хасково", name: "Хасково" },
    { slug: "ямбол", name: "Ямбол" },
    { slug: "пазарджик", name: "Пазарджик" },
    { slug: "благоевград", name: "Благоевград" },
    { slug: "велико-търново", name: "Велико Търново" },
    { slug: "враца", name: "Враца" },
    { slug: "габрово", name: "Габрово" },
    { slug: "видин", name: "Видин" },
    { slug: "монтана", name: "Монтана" },
    { slug: "кюстендил", name: "Кюстендил" },
    { slug: "кърджали", name: "Кърджали" },
    { slug: "ловеч", name: "Ловеч" },
    { slug: "силистра", name: "Силистра" },
    { slug: "разград", name: "Разград" },
    { slug: "смолян", name: "Смолян" },
    { slug: "търговище", name: "Търговище" },
    { slug: "дупница", name: "Дупница" },
    { slug: "казанлък", name: "Казанлък" },
    { slug: "асеновград", name: "Асеновград" },
    { slug: "димитровград", name: "Димитровград" },
    { slug: "сандански", name: "Сандански" },
    { slug: "самоков", name: "Самоков" },
    { slug: "лом", name: "Лом" },
    { slug: "свищов", name: "Свищов" },
    { slug: "троян", name: "Троян" },
    { slug: "велинград", name: "Велинград" },
    { slug: "ботевград", name: "Ботевград" },
    { slug: "гоце-делчев", name: "Гоце Делчев" },
    { slug: "пещера", name: "Пещера" },
    { slug: "карлово", name: "Карлово" },
    { slug: "свиленград", name: "Свиленград" },
    { slug: "панагюрище", name: "Панагюрище" },
    { slug: "чирпан", name: "Чирпан" },
    { slug: "попово", name: "Попово" },
    { slug: "раковски", name: "Раковски" },
    { slug: "радомир", name: "Радомир" },
    { slug: "първомай", name: "Първомай" },
    { slug: "берковица", name: "Берковица" },
    { slug: "раднево", name: "Раднево" },
    { slug: "поморие", name: "Поморие" },
    { slug: "провадия", name: "Провадия" },
    { slug: "нови-пазар", name: "Нови Пазар" },
    { slug: "червен-бряг", name: "Червен Бряг" },
    { slug: "козлодуй", name: "Козлодуй" },
    { slug: "севлиево", name: "Севлиево" },
    { slug: "мездра", name: "Мездра" },
    { slug: "ихтиман", name: "Ихтиман" },
    { slug: "омуртаг", name: "Омуртаг" },
    { slug: "симитли", name: "Симитли" },
    { slug: "септември", name: "Септември" },
    { slug: "сопот", name: "Сопот" },
    { slug: "кричим", name: "Кричим" },
    { slug: "белослав", name: "Белослав" },
    { slug: "девня", name: "Девня" },
    { slug: "божурище", name: "Божурище" },
    { slug: "костинброд", name: "Костинброд" },
    { slug: "елин-пелин", name: "Елин Пелин" },
];

export default function GradovePage() {
    return (
        <>
            <Header />
            <main className="min-h-screen bg-white">
                <section className="bg-slate-900 text-white py-16 px-4">
                    <div className="max-w-5xl mx-auto text-center">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <MapPin className="text-[#efc802]" size={28} />
                            <span className="text-[#efc802] font-bold uppercase tracking-wider text-sm">Покриваме цяла България</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black mb-4">Ремонт на Покриви по Градове</h1>
                        <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                            Намерете информация за ремонт на покриви във вашия град. Обслужваме 60+ града в цяла България с безплатен оглед и 15 години гаранция.
                        </p>
                    </div>
                </section>

                <section className="py-16 px-4">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl font-black text-slate-900 mb-8 text-center">Изберете вашия град</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                            {CITIES.map(({ slug, name }) => (
                                <Link
                                    key={slug}
                                    href={`/gradove/ремонт-на-покриви-${slug}`}
                                    className="flex items-center justify-between gap-2 p-3 border border-slate-200 rounded-lg hover:border-[#efc802] hover:bg-amber-50 transition-colors group"
                                >
                                    <span className="font-semibold text-slate-800 text-sm group-hover:text-slate-900">{name}</span>
                                    <ArrowRight size={14} className="text-slate-400 group-hover:text-[#efc802] shrink-0" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-slate-900 text-white py-12 px-4 text-center">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-2xl font-black mb-3">Не виждате вашия град?</h2>
                        <p className="text-slate-300 mb-6">Обслужваме цяла България. Свържете се с нас за безплатен оглед и оферта.</p>
                        <a
                            href="tel:+359892041499"
                            className="inline-flex items-center gap-2 bg-[#efc802] text-slate-900 font-black px-8 py-4 rounded-lg hover:bg-yellow-400 transition-colors text-lg"
                        >
                            0892 041 499
                        </a>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
