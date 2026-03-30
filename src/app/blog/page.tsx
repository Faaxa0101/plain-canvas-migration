
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calendar, User, ArrowRight, Clock, Search } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Блог за Ремонт на Покриви - Експертни Съвети и Цени 2026 | ИРИС БИЛД",
    description: "Професионални съвети за ремонт на покриви в София, Пловдив, Варна и страната. Научете всичко за цените, материалите и хидроизолацията от лидерите в бранша.",
    keywords: ["блог ремонт на покриви", "съвети за покрив", "ремонт на покриви софия блог", "цени покриви 2026", "хидроизолация съвети", "майстор покриви пловдив", "частичен ремонт на покриви пловдив", "грешки при ремонт на покриви"],
    alternates: {
        canonical: 'https://pokrivniteremonti.com/blog',
    },
};

const POSTS = [
    {
        slug: 'remont-na-pokrivi-plovdiv-expert-guide-2026',
        title: 'Ремонт на покриви Пловдив: Пълно техническо ръководство за 2026 – Експертен анализ',
        excerpt: 'Търсите ремонт на покриви в Пловдив? Вижте най-изчерпателното техническо ръководство за пазара в Пловдив – от Тракия до Стария град. Професионални съвети и цени.',
        date: '20 Март, 2026',
        category: 'Ремонт на покриви',
        readTime: '95 мин'
    },
    {
        slug: 'chastichen-remont-na-pokrivi-plovdiv-technical-guide',
        title: 'Частичен ремонт на покриви Пловдив: Кога е възможен и как да спестите пари?',
        excerpt: 'Научете всичко за частичния ремонт на покриви в Пловдив. Професионална диагностика на течове, локално кърпене на хидроизолация и смяна на керемиди.',
        date: '21 Март, 2026',
        category: 'Технически съвети',
        readTime: '88 мин'
    },
    {
        slug: 'chesti-greshki-pri-remont-na-pokrivi-plovdiv-analysis',
        title: '7 Чести грешки при ремонт на покриви в Пловдив: Технически анализ',
        excerpt: 'Избягвайте тези критични грешки при ремонт на покриви в Пловдив. Научете защо евтините материали и липсата на вентилация разрушават дома ви.',
        date: '22 Март, 2026',
        category: 'Експертен анализ',
        readTime: '92 мин'
    },
    {
        slug: 'remont-na-pokrivi-sofia-expert-guide-2026',
        title: 'Ремонт на покриви София: Пълно ръководство за 2026 – Цени, Майстори и Технологии',
        excerpt: 'Търсите ремонт на покриви в София? Вижте най-изчерпателното ръководство за столичния пазар. От цени в Лозенец до хидроизолация в Младост.',
        date: '15 Март, 2026',
        category: 'Ремонт на покриви',
        readTime: '45 мин'
    },
    {
        slug: 'remont-na-pokrivi-pernik-expert-guide-2026',
        title: 'Ремонт на покриви Перник: Пълно ръководство за 2026 – Цени, Майстори и Технологии',
        excerpt: 'Търсите майстор за ремонт на покриви в Перник? Вижте най-изчерпателното ръководство за пазара в Перник – от кв. Изток до центъра. Всичко за цените и материалите.',
        date: '18 Март, 2026',
        category: 'Ремонт на покриви',
        readTime: '58 мин'
    },
    {
        slug: 'pernik-pokrivi-hidroizolacia-technical-analysis',
        title: 'Хидроизолация в Перник: Как да защитите дома си от вятър и течове?',
        excerpt: 'Специфики на покривните ремонти в Перник. Защо вятърът е фактор в кв. Тева и коя хидроизолация издържа най-дълго в индустриалните зони?',
        date: '18 Март, 2026',
        category: 'Хидроизолация',
        readTime: '54 мин'
    },
    {
        slug: 'inovacii-v-remonta-na-pokrivi-dronove-i-izkustven-intelekt',
        title: 'Иновации в ремонт на покриви 2026: Дронове, Термография и AI',
        excerpt: 'Как технологиите променят ремонта на покриви? Научете за лазерното сканиране и AI диагностиката, които пестят време и пари на собствениците.',
        date: '17 Март, 2026',
        category: 'Иновации',
        readTime: '55 мин'
    }
];

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-28 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Експертно мнение</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Блог и Технически Съвети за Покриви
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                        Всичко за ремонта на покриви в София, Пловдив, Варна, Бургас и страната – от цени до детайлни технически анализи и иновации.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-12">
                        {POSTS.map((post) => (
                            <article key={post.slug} className="bg-white rounded-[2.5rem] sm:rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 group flex flex-col h-full hover:shadow-2xl transition-all duration-500">
                                <div className="p-10 sm:p-12 flex flex-col flex-grow">
                                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                                        <span className="bg-[#efc802]/10 text-[#efc802] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                                            {post.category}
                                        </span>
                                        <div className="flex items-center gap-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                            <div className="flex items-center gap-1.5">
                                                <Calendar className="w-3.5 h-3.5 text-[#efc802]" /> {post.date}
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Clock className="w-3.5 h-3.5 text-[#efc802]" /> {post.readTime}
                                            </div>
                                        </div>
                                    </div>
                                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-6 group-hover:text-[#efc802] transition-colors leading-tight uppercase tracking-tighter">
                                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                    </h2>
                                    <p className="text-slate-500 text-sm sm:text-base font-medium mb-10 leading-relaxed line-clamp-4">
                                        {post.excerpt}
                                    </p>
                                    <div className="mt-auto pt-8 border-t border-slate-50 flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                            <User className="w-3.5 h-3.5 text-[#efc802]" /> Ирис Билд
                                        </div>
                                        <Link 
                                            href={`/blog/${post.slug}`} 
                                            className="inline-flex items-center gap-2 text-slate-900 font-black text-xs sm:text-sm uppercase tracking-widest hover:text-[#efc802] transition-colors"
                                        >
                                            ПРОЧЕТИ <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
