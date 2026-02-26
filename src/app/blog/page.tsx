import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Блог за ремонт на покриви - Съвети, цени и новини | ИРИС БИЛД",
    description: "Професионални съвети за ремонт на покриви в София, Пловдив, Варна и страната. Научете всичко за цените, материалите и хидроизолацията от експертите на Ирис Билд.",
    keywords: ["блог ремонт на покриви", "съвети за покрив", "ремонт на покриви софия блог", "цени покриви 2026", "хидроизолация съвети"],
};

const POSTS = [
    {
        slug: 'kak-da-izberem-maistor-za-remont-na-pokrivi-v-sofia',
        title: 'Как да изберем правилния майстор за ремонт на покриви в София?',
        excerpt: 'Изборът на майстор е най-важното решение за дълготрайността на вашия покрив. Вижте на какво да обърнете внимание...',
        date: '20 Май, 2026',
        category: 'Ремонт на покриви',
        image: 'https://picsum.photos/seed/blog1/800/600',
    },
    {
        slug: 'ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame',
        title: 'Цени за ремонт на покриви през 2026: Пълен наръчник',
        excerpt: 'Разберете актуалните цени за труд и материали при ремонт на покриви в България за текущата година.',
        date: '15 Май, 2026',
        category: 'Ремонт на покриви',
        image: 'https://picsum.photos/seed/blog2/800/600',
    },
    {
        slug: 'predimstva-na-metalnite-keremidi-izgrajdane-na-pokriv',
        title: 'Предимства на металните керемиди при изграждане на нов покрив',
        excerpt: 'Защо металните керемиди стават все по-популярни при новото строителство в Пловдив и Благоевград?',
        date: '10 Май, 2026',
        category: 'Нови покриви',
        image: 'https://picsum.photos/seed/blog3/800/600',
    },
    {
        slug: 'hidroizolacia-na-pokrivi-zashto-e-vajna-za-doma',
        title: 'Хидроизолация на покриви: Защо е критична за вашия дом?',
        excerpt: 'Предотвратете течовете и влагата навреме con качествена хидроизолация. Всичко за материалите и методите.',
        date: '05 Май, 2026',
        category: 'Хидроизолация',
        image: 'https://picsum.photos/seed/blog4/800/600',
    },
    {
        slug: 'remont-na-pokrivi-plovdiv-specifiki-i-saveti',
        title: 'Ремонт на покриви в Пловдив: Специфики и професионални съвети',
        excerpt: 'Какви са предизвикателствата при покривните ремонти в региона на Пловдив и как да ги преодолеем.',
        date: '01 Май, 2026',
        category: 'Ремонт на покриви',
        image: 'https://picsum.photos/seed/blog5/800/600',
    },
    {
        slug: 'kak-da-podgotvim-pokriva-za-zimata-narachnik',
        title: 'Как да подготвим покрива si за зимата: Пълен наръчник',
        excerpt: 'Не чакайте първия сняг. Прочетете как да инспектирате и подготвите покривната конструкция за студените месеци.',
        date: '25 Април, 2026',
        category: 'Ремонт на покриви',
        image: 'https://picsum.photos/seed/blog6/800/600',
    },
    {
        slug: 'izgrajdane-na-pokriv-varna-burgas-predizvikatelstva',
        title: 'Изграждане на покрив във Варна и Бургас: Морски предизвикателства',
        excerpt: 'Как влагата и соленият въздух влияят на покрива и какви материали да изберем по Черноморието.',
        date: '20 Април, 2026',
        category: 'Нови покриви',
        image: 'https://picsum.photos/seed/blog7/800/600',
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
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10">
                        {POSTS.map((post) => (
                            <article key={post.slug} className="bg-white rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-100 group flex flex-col h-full hover:shadow-2xl transition-all duration-500">
                                <Link href={`/blog/${post.slug}`} className="block relative aspect-[16/10] overflow-hidden">
                                    <img 
                                        src={post.image} 
                                        alt={post.title} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                    />
                                    <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                                        <span className="bg-[#efc802] text-black px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[8px] sm:text-[10px] font-black uppercase tracking-widest shadow-lg">
                                            {post.category}
                                        </span>
                                    </div>
                                </Link>
                                <div className="p-8 sm:p-10 flex flex-col flex-grow">
                                    <div className="flex items-center gap-4 text-slate-400 text-[10px] sm:text-xs font-black uppercase tracking-widest mb-4 sm:mb-6">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-3.5 h-3.5 sm:w-4 h-4 text-[#efc802]" /> {post.date}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <User className="w-3.5 h-3.5 sm:w-4 h-4 text-[#efc802]" /> Ирис Билд
                                        </div>
                                    </div>
                                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 sm:mb-6 group-hover:text-[#efc802] transition-colors leading-tight uppercase tracking-tighter">
                                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                    </h2>
                                    <p className="text-slate-500 text-sm sm:text-base font-medium mb-8 sm:mb-10 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <Link 
                                        href={`/blog/${post.slug}`} 
                                        className="mt-auto inline-flex items-center gap-2 text-slate-900 font-black text-xs sm:text-sm uppercase tracking-widest hover:text-[#efc802] transition-colors"
                                    >
                                        Прочети повече <ArrowRight className="w-4 h-4 sm:w-5 h-5" />
                                    </Link>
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
