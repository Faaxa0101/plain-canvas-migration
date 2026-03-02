
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Блог за Ремонт на Покриви - Съвети, Цени и Новини | ИРИС БИЛД",
    description: "Професионални съвети за ремонт на покриви в София, Пловдив, Варна и страната. Научете всичко за цените, материалите и хидроизолацията от експертите.",
    keywords: ["блог ремонт на покриви", "съвети за покрив", "ремонт на покриви софия блог", "цени покриви 2026", "хидроизолация съвети"],
};

const POSTS = [
    {
        slug: 'remont-na-pokrivi-sled-gradushka-kakvo-da-pravim',
        title: 'Ремонт на покриви след градушка: Пълен наръчник за собственици',
        excerpt: 'Градушката може да нанесе невидими щети по вашия покрив. Научете как да инспектирате конструкцията и кога е необходим професионален ремонт...',
        date: '02 Март, 2026',
        category: 'Ремонт на покриви',
    },
    {
        slug: 'kak-da-sprem-tech-ot-pokriva-vremenno-i-traino',
        title: 'Как да спрем теч от покрива: Временни и трайни решения',
        excerpt: 'При внезапен теч всяка минута е ценна. Вижте как да реагирате веднага и защо професионалната хидроизолация е единственото трайно решение...',
        date: '02 Март, 2026',
        category: 'Хидроизолация',
    },
    {
        slug: 'sravnenie-na-keremidi-bramac-tondach-ili-kebe',
        title: 'Брамак, Тондах или Кебе: Кои са най-добрите керемиди за България през 2026?',
        excerpt: 'Подробно сравнение на водещите марки керемиди на българския пазар. Предимства, недостатъци и актуални цени за Вашия нов покрив...',
        date: '02 Март, 2026',
        category: 'Нови покриви',
    },
    {
        slug: 'kak-da-izberem-maistor-za-remont-na-pokrivi-v-sofia',
        title: 'Как да изберем правилния майстор за ремонт на покриви в София?',
        excerpt: 'Изборът на майстор е най-важното решение за дълготрайността на вашия покрив. Вижте на какво да обърнете внимание...',
        date: '28 Февруари, 2026',
        category: 'Ремонт на покриви',
    },
    {
        slug: 'ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame',
        title: 'Цени за ремонт на покриви през 2026: Пълен наръчник',
        excerpt: 'Разберете актуалните цени за труд и материали при ремонт на покриви в България за текущата година.',
        date: '26 Февруари, 2026',
        category: 'Ремонт на покриви',
    },
    {
        slug: 'predimstva-na-metalnite-keremidi-izgrajdane-na-pokriv',
        title: 'Предимства на металните керемиди при изграждане на нов покрив',
        excerpt: 'Защо металните керемиди стават все по-популярни при новото строителство в Пловдив и Благоевград?',
        date: '24 Февруари, 2026',
        category: 'Нови покриви',
    },
    {
        slug: 'hidroizolacia-na-pokrivi-zashto-e-vajna-za-doma',
        title: 'Хидроизолация на покриви: Защо е критична за вашия дом?',
        excerpt: 'Предотвратете течовете и влагата навреме с качествена хидроизолация. Всичко за материалите и методите.',
        date: '21 Февруари, 2026',
        category: 'Хидроизолация',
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
                        Блог и Съвети за Ремонт на Покриви
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Всичко за ремонта на покриви в София, Пловдив, Варна, Бургас и страната - от цени до материали.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
                        {POSTS.map((post) => (
                            <article key={post.slug} className="bg-white rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 group flex flex-col h-full hover:shadow-2xl transition-all duration-500">
                                <div className="p-8 sm:p-10 flex flex-col flex-grow">
                                    <div className="flex items-center justify-between mb-6">
                                        <span className="bg-[#efc802]/10 text-[#efc802] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                                            {post.category}
                                        </span>
                                        <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                            <Calendar className="w-3.5 h-3.5 text-[#efc802]" /> {post.date}
                                        </div>
                                    </div>
                                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 sm:mb-6 group-hover:text-[#efc802] transition-colors leading-tight uppercase tracking-tighter">
                                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                    </h2>
                                    <p className="text-slate-500 text-sm sm:text-base font-medium mb-8 sm:mb-10 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                            <User className="w-3.5 h-3.5 text-[#efc802]" /> Ирис Билд
                                        </div>
                                        <Link 
                                            href={`/blog/${post.slug}`} 
                                            className="inline-flex items-center gap-2 text-slate-900 font-black text-xs sm:text-sm uppercase tracking-widest hover:text-[#efc802] transition-colors"
                                        >
                                            Прочети <ArrowRight className="w-4 h-4" />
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
