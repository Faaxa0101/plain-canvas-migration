import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Calendar, User, ArrowLeft, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

// Static data for individual blog posts
const BLOG_POSTS: Record<string, any> = {
    'kak-da-izberem-maistor-za-remont-na-pokrivi-v-sofia': {
        title: 'Как да изберем правилния майстор за ремонт на покриви в София?',
        category: 'Ремонт на покриви',
        date: '20 Май, 2026',
        image: 'https://picsum.photos/seed/blog1/1200/600',
        content: `
            <p>Ремонтът на покрива е една от най-важните инвестиции, които ще направите за вашия дом. Когато става въпрос за <strong>ремонт на покриви в София</strong>, конкуренцията е голяма, но как да разпознаете истинските професионалисти?</p>
            
            <h2>1. Проверете опита и репутацията</h2>
            <p>Винаги търсете фирми с доказан стаж. ИРИС БИЛД ИНЖЕНЕРИНГ разполага с над 15 години опит в сектора. Разгледайте завършените обекти в секцията ни "Галерия".</p>
            
            <h2>2. Писмена гаранция</h2>
            <p>Истинският професионалист не се страхува да застане зад работата си. Ние предлагаме до 15 години писмена гаранция за всеки наш обект.</p>
            
            <h2>3. Прозрачно ценообразуване</h2>
            <p>Избягвайте "майстори", които дават цена без оглед. Една коректна оферта се изготвя след детайлна инспекция на състоянието на покривната конструкция.</p>
        `
    },
    'ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame': {
        title: 'Цени за ремонт на покриви през 2026: Пълен наръчник',
        category: 'Ремонт на покриви',
        date: '15 Май, 2026',
        image: 'https://picsum.photos/seed/blog2/1200/600',
        content: `
            <p>Пазарът на строителни услуги се променя динамично. В тази статия ще разгледаме актуалните <strong>цени за ремонт на покриви</strong> през 2026 година.</p>
            
            <h2>Фактори, влияещи на цената</h2>
            <p>Цената на ремонта зависи от няколко основни компонента: площта на покрива, вида на керемидите (керамични, бетонни или метални) и сложността на конструкцията.</p>
            
            <h2>Защо най-ниската цена често излиза най-скъпо?</h2>
            <p>Изборът на евтини материали или неквалифицирана работна ръка води до бърза поява на нови течове. Качественият ремонт е инвестиция, която ви спестява пари в дългосрочен план.</p>
        `
    },
    'predimstva-na-metalnite-keremidi-izgrajdane-na-pokriv': {
        title: 'Предимства на металните керемиди при изграждане на нов покрив',
        category: 'Нови покриви',
        date: '10 Май, 2026',
        image: 'https://picsum.photos/seed/blog3/1200/600',
        content: `
            <p>При <strong>изграждане на нови покриви</strong> все повече клиенти в Пловдив и Благоевград избират металните керемиди. Ето защо:</p>
            
            <h2>1. Изключителна лекота</h2>
            <p>Металните керемиди тежат значително по-малко от класическите керамични такива, което намалява натоварването върху носещата конструкция.</p>
            
            <h2>2. Дълъг живот и устойчивост</h2>
            <p>Те са устойчиви на градушки, силни ветрове и резки температурни промени. Идеални са за планински и морски райони.</p>
        `
    },
    'hidroizolacia-na-pokrivi-zashto-e-vajna-za-doma': {
        title: 'Хидроизолация на покриви: Защо е критична за вашия дом?',
        category: 'Хидроизолация',
        date: '05 Май, 2026',
        image: 'https://picsum.photos/seed/blog4/1200/600',
        content: `
            <p>Много хора пренебрегват <strong>хидроизолацията на покрива</strong>, докато не се появи първият теч. Но тогава щетите по интериора вече са факт.</p>
            
            <h2>Видове хидроизолация</h2>
            <p>Ние предлагаме газопламъчно лепене на воалит и течна гума. И двата метода осигуряват 100% защита при правилно изпълнение.</p>
            
            <h2>Кога е време за нова изолация?</h2>
            <p>Ако забележите влага по ъглите, отлепени парчета воалит или напуквания, не губете време. Свържете се с нас за безплатен оглед.</p>
        `
    },
    'remont-na-pokrivi-plovdiv-specifiki-i-saveti': {
        title: 'Ремонт на покриви в Пловдив: Специфики и съвети',
        category: 'Ремонт на покриви',
        date: '01 Май, 2026',
        image: 'https://picsum.photos/seed/blog5/1200/600',
        content: `
            <p>Пловдив е град с богата история и специфична архитектура. <strong>Ремонтът на покриви в Пловдив</strong> често изисква специално внимание към детайлите.</p>
            
            <h2>Архитектурни особености</h2>
            <p>Много от старите сгради в Пловдив имат сложни покривни форми, които изискват майсторски умения за тенекеджийските услуги и обшиването на комини.</p>
        `
    },
    'kak-da-podgotvim-pokriva-za-zimata-narachnik': {
        title: 'Как да подготвим покрива си за зимата: Пълен наръчник',
        category: 'Ремонт на покриви',
        date: '25 Април, 2026',
        image: 'https://picsum.photos/seed/blog6/1200/600',
        content: `
            <p>Зимата е най-тежкият сезон за вашия покрив. Ето как да го подготвите:</p>
            
            <h2>Почистване на улуци</h2>
            <p>Запушените улуци са основна причина за течове през зимата. Натрупаният лед и сняг могат да ги деформират.</p>
            
            <h2>Инспекция на керемидите</h2>
            <p>Сменете напуканите керемиди веднага, за да не се превърнат в сериозен проблем при първото топене на снега.</p>
        `
    },
    'izgrajdane-na-pokriv-varna-burgas-predizvikatelstva': {
        title: 'Изграждане на покрив във Варна и Бургас: Морски предизвикателства',
        category: 'Нови покриви',
        date: '20 Април, 2026',
        image: 'https://picsum.photos/seed/blog7/1200/600',
        content: `
            <p><strong>Ремонтът на покриви във Варна и Бургас</strong> изисква материали с висока устойчивост на корозия заради соления морски въздух.</p>
            
            <h2>Морският климат</h2>
            <p>Влагата по Черноморието е много по-висока, което изисква перфектно изпълнена хидроизолация и дишащи мембрани.</p>
        `
    }
};

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const slug = (await params).slug;
    const post = BLOG_POSTS[slug];
    if (!post) return { title: 'Post Not Found' };

    return {
        title: `${post.title} | Блог на ИРИС БИЛД`,
        description: post.content.replace(/<[^>]*>/g, '').substring(0, 160),
    };
}

export default async function BlogPost({ params }: { params: any }) {
    const slug = (await params).slug;
    const post = BLOG_POSTS[slug];

    if (!post) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-32 pb-16 bg-white">
                <div className="container mx-auto px-4">
                    <Link 
                        href="/blog" 
                        className="inline-flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-[#efc802] mb-12"
                    >
                        <ArrowLeft className="w-4 h-4" /> Назад към блога
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-8">
                            <span className="bg-[#efc802]/10 text-[#efc802] px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 inline-block">
                                {post.category}
                            </span>
                            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 uppercase tracking-tighter leading-[1.1]">
                                {post.title}
                            </h1>

                            <div className="flex items-center gap-8 text-slate-400 text-xs font-black uppercase tracking-widest mb-12 border-b border-slate-100 pb-8">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-[#efc802]" /> {post.date}
                                </div>
                                <div className="flex items-center gap-2">
                                    <User className="w-5 h-5 text-[#efc802]" /> Ирис Билд
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-[#efc802]" /> 5 мин четене
                                </div>
                            </div>

                            <div className="rounded-[3rem] overflow-hidden mb-12 shadow-2xl border-8 border-slate-50">
                                <img src={post.image} alt={post.title} className="w-full object-cover aspect-video" />
                            </div>

                            <div 
                                className="prose prose-slate prose-lg max-w-none text-slate-600 font-medium leading-relaxed
                                    prose-h2:text-3xl prose-h2:font-black prose-h2:text-slate-900 prose-h2:uppercase prose-h2:tracking-tighter prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-l-8 prose-h2:border-[#efc802] prose-h2:pl-6
                                    prose-strong:text-slate-900 prose-strong:font-black
                                "
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />
                        </div>

                        <div className="lg:col-span-4 space-y-8">
                            <div className="sticky top-32">
                                <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#efc802]/10 rounded-full blur-3xl"></div>
                                    <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter">Нуждаете се от оглед?</h3>
                                    <p className="text-slate-400 text-sm mb-8 font-medium">
                                        Свържете се с нашите майстори още сега за професионална консултация и безплатен оглед в рамките на 24 часа.
                                    </p>
                                    <div className="space-y-4">
                                        <a 
                                            href="tel:+359892041499" 
                                            className="flex items-center justify-center gap-3 bg-[#efc802] text-black w-full py-5 rounded-2xl font-black text-sm hover:scale-[1.02] transition-all shadow-lg"
                                        >
                                            <Phone className="w-5 h-5" />
                                            0892 041 499
                                        </a>
                                        <div className="flex flex-col gap-3">
                                            <div className="flex items-center gap-3 text-xs font-black uppercase text-slate-300">
                                                <ShieldCheck className="w-4 h-4 text-[#efc802]" /> 15г. Гаранция
                                            </div>
                                            <div className="flex items-center gap-3 text-xs font-black uppercase text-slate-300">
                                                <CheckCircle2 className="w-4 h-4 text-[#efc802]" /> 24/7 Реакция
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}