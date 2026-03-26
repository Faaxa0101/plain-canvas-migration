
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { 
    ShieldCheck, 
    Zap, 
    Clock, 
    Hammer, 
    Droplets, 
    Construction, 
    ArrowRight,
    CheckCircle2,
    MapPin,
    Star,
    ChevronDown,
    TrendingUp,
    Truck,
    Check
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Ремонт на покриви София, Пловдив, Варна, Бургас - ИРИС БИЛД",
    description: "Професионални майстори за ремонт на покриви в София и цяла България. 15г. гаранция, безплатен оглед и експресни цени за хидроизолация и нови покриви.",
};

const BULGARIAN_CITIES = [
    "София", "Пловдив", "Варна", "Бургас", "Русе", "Стара Загора", "Плевен", "Сливен", 
    "Добрич", "Шумен", "Перник", "Хасково", "Ямбол", "Пазарджик", "Благоевград", 
    "Велико Търново", "Враца", "Габрово", "Видин", "Монтана", "Кюстендил", 
    "Кърджали", "Ловеч", "Силистра", "Разград", "Смолян", "Търговище"
];

const SERVICES_SEO = [
    { title: "Ремонт на покриви с керемиди", desc: "Професионално пренареждане на керемиди Bramac, Tondach and Kebe с нова скара." },
    { title: "Хидроизолация на плоски покриви", desc: "Полагане на воалит и течна гума за блокове, тераси и гаражи." },
    { title: "Изграждане на нови покривни конструкции", desc: "Проектиране и монтаж на дървени и метални конструкции от нулата." },
    { title: "Тенекеджийски услуги и улуци", desc: "Монтаж на безшевни улуци и обшиване на комини con ламарина." }
];

const TESTIMONIALS = [
    {
        name: "Иван Иванов",
        location: "гр. София",
        quote: "Изключително професионално отношение. Ремонтираха покрива на къщата ми в Лозенец за 4 дни. Препоръчвам Ирис Билд за всеки, който търси качество.",
    },
    {
        name: "Мария Колева",
        location: "гр. Пловдив",
        quote: "Имахме спешен теч в блока. Екипът дойде на следващия ден, направи оглед и веднага започна работа по хидроизолацията. Много коректни!",
    },
    {
        name: "Георги Димитров",
        location: "гр. Варна",
        quote: "Положиха хидроизолация на терасата ни. Вече втора година нямаме никакви грижи. Цените са отлични за нивото на обслужване.",
    },
    {
        name: "Петър Петров",
        location: "гр. Бургас",
        quote: "Изградиха чисто нов покрив от нулата. Работят чисто, спазват сроковете и договорът беше спазен до стотинка. Професионалисти.",
    },
    {
        name: "Елена Стоянова",
        location: "гр. Благоевград",
        quote: "Търсих майстор за ремонт на покриви дълго време. Ирис Билд предложиха най-добро съотношение цена-качество и писмена гаранция.",
    }
];

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            {/* MOBILE HERO */}
            <section className="block lg:hidden relative h-[85vh] min-h-[550px] pt-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image 
                        src="https://i.ibb.co/zVCMzJ0Y/remont-pokrivi-a2.jpg" 
                        alt="Ремонт на покриви София" 
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10 h-full flex flex-col justify-center items-start">
                    <h1 className="text-4xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-6 drop-shadow-2xl animate-in fade-in slide-in-from-left duration-700">
                        Ремонт на покриви <br />
                        София, Пловдив, <br />
                        <span className="text-[#efc802]">Варна и Бургас</span>
                    </h1>
                    
                    <p className="text-white font-bold text-[10px] sm:text-xs uppercase tracking-[0.15em] mb-10 opacity-90">
                        IRIS BUILD ENGINEERING - №1 В БЪЛГАРИЯ
                    </p>

                    <a 
                        href="tel:+359892041499" 
                        className="group flex items-center justify-between bg-[#efc802] text-black pl-8 pr-2 py-2 rounded-full font-black text-sm uppercase tracking-widest shadow-2xl active:scale-95 transition-all whitespace-nowrap"
                    >
                        <span className="whitespace-nowrap">0892 041 499</span>
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center ml-6 shadow-inner">
                            <ChevronDown className="w-6 h-6 text-[#efc802]" />
                        </div>
                    </a>
                </div>
            </section>

            {/* DESKTOP HERO */}
            <section className="hidden lg:flex relative h-[90vh] min-h-[700px] pt-20 items-center overflow-hidden bg-slate-900">
                <div className="absolute inset-0 z-0 opacity-50">
                    <Image 
                        src="https://i.ibb.co/zVCMzJ0Y/remont-pokrivi-a2.jpg" 
                        alt="Професионален ремонт на покриви" 
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl">
                        <span className="inline-block bg-[#efc802] text-black px-4 py-1.5 rounded-lg text-sm font-black uppercase tracking-widest mb-6">Гарантирано Качество 15 години</span>
                        <h1 className="text-7xl uppercase font-black tracking-tighter leading-[1.05] text-white mb-8">
                            Ремонт на покриви София, <br /> Пловдив, Варна, <span className="text-[#efc802]">Бургас</span>
                        </h1>
                        <p className="mt-3 mb-12 text-xl font-medium text-slate-300 max-w-2xl">
                            ИРИС БИЛД ИНЖЕНЕРИНГ - Професионални майстори за ремонт на покриви, хидроизолация и изграждане на нови покриви в цяла България.
                        </p>
                        <div className="flex items-center gap-6">
                            <a 
                                href="tel:+359892041499" 
                                className="inline-flex items-center gap-4 text-xl px-12 py-6 bg-[#efc802] text-black font-black rounded-2xl hover:bg-white transition-all uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 whitespace-nowrap"
                            >
                                БЕЗПЛАТЕН ОГЛЕД <ArrowRight className="w-6 h-6" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Bar */}
            <div className="bg-slate-50 py-12 border-b border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="flex items-center gap-4 p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                            <ShieldCheck className="w-10 h-10 text-[#efc802]" />
                            <div>
                                <h4 className="font-black text-slate-900 text-sm uppercase tracking-tight leading-none mb-1">15г. Гаранция</h4>
                                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Пълна Сигурност</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                            <Clock className="w-10 h-10 text-[#efc802]" />
                            <div>
                                <h4 className="font-black text-slate-900 text-sm uppercase tracking-tight leading-none mb-1">24/7 Реакция</h4>
                                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Аварийни Ремонти</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                            <TrendingUp className="w-10 h-10 text-[#efc802]" />
                            <div>
                                <h4 className="font-black text-slate-900 text-sm uppercase tracking-tight leading-none mb-1">Топ Цени</h4>
                                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Директно от Майстора</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                            <Star className="w-10 h-10 text-[#efc802]" />
                            <div>
                                <h4 className="font-black text-slate-900 text-sm uppercase tracking-tight leading-none mb-1">2100+ Обекта</h4>
                                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Доказан Опит</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SEO Text Content Section */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <span className="text-[#efc802] font-black tracking-[0.2em] text-xs uppercase mb-4 block">Професионални Майстори за Покриви</span>
                            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tighter uppercase">
                                Вашият доверен партньор за <span className="text-[#efc802]">Ремонт на Покриви</span> в България
                            </h2>
                            <div className="prose prose-slate prose-lg text-slate-600 font-medium leading-relaxed mb-10 text-left">
                                <p>
                                    Търсите ли сигурна фирма за <strong>ремонт на покриви в София</strong>, <strong>Пловдив</strong>, <strong>Варна</strong> или <strong>Бургас</strong>? ИРИС БИЛД ИНЖЕНЕРИНГ е лидер в сектора с над 15 години опит. Ние не просто поправяме покриви – ние изграждаме дълготрайна защита за Вашия дом.
                                </p>
                                <p>
                                    Нашите екипи са специализирани в цялостен <strong>ремонт на покриви с керемиди</strong>, прецизна <strong>хидроизолация</strong>, изграждане на модерни метални конструкции и професионални тенекеджийски услуги. Работим бързо, чисто и с гарантирано качество на най-добрите <strong>цени за ремонт на покриви</strong>.
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 text-sm font-black text-slate-900 uppercase tracking-tight">
                                        <CheckCircle2 className="w-5 h-5 text-[#efc802]" /> Безплатен Оглед
                                    </div>
                                    <div className="flex items-center gap-3 text-sm font-black text-slate-900 uppercase tracking-tight">
                                        <CheckCircle2 className="w-5 h-5 text-[#efc802]" /> Писмен Договор
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 text-sm font-black text-slate-900 uppercase tracking-tight">
                                        <CheckCircle2 className="w-5 h-5 text-[#efc802]" /> Професионализъм
                                    </div>
                                    <div className="flex items-center gap-3 text-sm font-black text-slate-900 uppercase tracking-tight">
                                        <CheckCircle2 className="w-5 h-5 text-[#efc802]" /> Извозване на отпадъци
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-[#efc802]/10 rounded-[3rem] blur-3xl scale-110"></div>
                            <div className="relative rounded-[3rem] shadow-2xl border-8 border-white overflow-hidden aspect-[4/5]">
                                <Image 
                                    src="https://i.ibb.co/PGLB631G/Gemini-Generated-Image-20mlg420mlg420ml.png" 
                                    alt="Майстори на Ирис Билд извършват ремонт на покрив" 
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-10 -left-10 bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl hidden md:block">
                                <div className="text-5xl font-black text-[#efc802] mb-2">15г.</div>
                                <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Пълна Гаранция</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SEO MONSTER - DEEP CONTENT SECTION */}
            <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-[#efc802]"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-4">
                            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-none mb-8">
                                Експертни <br /> <span className="text-[#efc802]">Покривни Услуги</span> <br /> за всеки град
                            </h2>
                            <p className="text-slate-400 font-medium mb-12">
                                Ирис Билд Инженеринг предлага комплексни решения за покриви. Независимо дали сте в София, Пловдив или малко село в Родопите, нашите екипи пристигат до 24 часа.
                            </p>
                            <div className="space-y-6">
                                {SERVICES_SEO.map((s, i) => (
                                    <div key={i} className="flex gap-4 border-l-2 border-[#efc802]/30 pl-6 hover:border-[#efc802] transition-colors group">
                                        <div className="text-left">
                                            <h4 className="font-black uppercase tracking-tight group-hover:text-[#efc802] transition-colors">{s.title}</h4>
                                            <p className="text-xs text-slate-500">{s.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:col-span-8 bg-white/5 backdrop-blur-sm rounded-[3rem] p-8 sm:p-16 border border-white/10">
                            <div className="prose prose-invert max-w-none text-left">
                                <h3 className="text-2xl font-black text-[#efc802] uppercase tracking-widest mb-6">Защо сме лидери в ремонта на покриви в София?</h3>
                                <p className="text-slate-300 leading-relaxed text-sm sm:text-base mb-8">
                                    Ремонтът на покриви в София изисква познаване на специфичната архитектура - от старите сгради в Центъра и Лозенец до новите кооперации в Манастирски ливади и Кръстова вада. Ние използваме само сертифицирани материали от световни лидери като <strong>Bramac</strong>, <strong>Tondach</strong> and <strong>General Membrane</strong>. Нашите майстори са специализирани в:
                                </p>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm font-bold uppercase text-[#efc802] list-none p-0 mb-12">
                                    <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Почистване на кал и стара скара</li>
                                    <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Полагане на паропропусклива мембрана</li>
                                    <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Наковаване на двойна летвена скара</li>
                                    <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Сух монтаж на билни капаци</li>
                                    <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Обшивка на комини con пластифицирана ламарина</li>
                                    <li className="flex items-center gap-2"><Check className="w-4 h-4" /> Хидроизолация на бордове и тераси</li>
                                </ul>
                                <div className="mt-12 p-8 bg-[#efc802] rounded-3xl text-black">
                                    <div className="flex flex-col sm:flex-row items-center gap-6">
                                        <Truck className="w-12 h-12 shrink-0" />
                                        <div className="text-center sm:text-left">
                                            <h4 className="text-xl font-black uppercase leading-none mb-2">Собствен транспорт и логистика</h4>
                                            <p className="text-sm font-bold opacity-80">Доставяме материалите директно до вашия обект във всяка точка на България без оскъпяване.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SERVICE AREAS - SEO MONSTER SECTION */}
            <section className="py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                        <div className="lg:col-span-5 text-left">
                            <span className="text-[#efc802] font-black tracking-widest text-xs uppercase mb-4 block">Нашите Обекти</span>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 uppercase tracking-tighter leading-tight">
                                Обслужваме <span className="text-[#efc802]">Цяла България</span>
                            </h2>
                            <p className="text-slate-500 font-medium text-lg mb-8 leading-relaxed">
                                Имаме мобилни екипи от професионални майстори за ремонт на покриви във всички големи градове и малки населени места. Осигуряваме бърз транспорт на материали и собствена техника до всяка точка на страната.
                            </p>
                            <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white">
                                <div className="flex items-center gap-4 mb-4">
                                    <MapPin className="w-8 h-8 text-[#efc802]" />
                                    <span className="text-xl font-black uppercase tracking-tighter">Топ Дестинации</span>
                                </div>
                                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-bold text-slate-400">
                                    <span className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#efc802]" /> София и Област</span>
                                    <span className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#efc802]" /> Пловдив и Област</span>
                                    <span className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#efc802]" /> Варна и Черноморие</span>
                                    <span className="flex items-center gap-2"><CheckCircle2 className="w-3 h-3 text-[#efc802]" /> Бургас и Област</span>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-7">
                            <div className="bg-slate-50 rounded-[3rem] p-8 sm:p-12 shadow-inner">
                                <h3 className="text-xl font-black text-slate-900 mb-8 uppercase tracking-widest text-center">Пълен Списък на Градовете</h3>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6">
                                    {BULGARIAN_CITIES.map((city) => (
                                        <Link 
                                            key={city} 
                                            href={`/gradove/ремонт-на-покриви-${city.toLowerCase().replace(/ /g, '-')}`}
                                            className="flex items-center gap-2 text-[10px] sm:text-[11px] font-black text-slate-600 uppercase tracking-tight hover:text-[#efc802] transition-colors group"
                                        >
                                            <div className="w-1.5 h-1.5 bg-[#efc802] rounded-full shrink-0 group-hover:scale-150 transition-transform"></div> 
                                            <span className="line-clamp-1">Ремонт на покриви {city}</span>
                                        </Link>
                                    ))}
                                </div>
                                <div className="mt-12 pt-8 border-t border-slate-200 text-center">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">И всички околни села и общини в цялата страна</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS SECTION */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-[#efc802] font-black tracking-widest text-xs uppercase mb-4 block">Доволни Клиенти</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter">Какво казват за нас</h2>
                    </div>

                    <div className="max-w-6xl mx-auto px-12">
                        <Carousel
                            opts={{
                                align: "start",
                                loop: true,
                            }}
                            className="w-full"
                        >
                            <CarouselContent>
                                {TESTIMONIALS.map((t, i) => (
                                    <CarouselItem key={i} className="md:basis-1/2 lg:basis-1/3 pl-4">
                                        <div className="h-full p-8 rounded-[2rem] bg-slate-50 border border-slate-100 flex flex-col hover:border-[#efc802]/50 transition-colors duration-300">
                                            <div className="flex gap-1 mb-6">
                                                {[...Array(5)].map((_, starI) => (
                                                    <Star key={starI} className="w-4 h-4 fill-[#efc802] text-[#efc802]" />
                                                ))}
                                            </div>
                                            <p className="text-slate-600 font-medium italic mb-8 flex-grow text-sm leading-relaxed text-left">
                                                "{t.quote}"
                                            </p>
                                            <div className="flex items-center gap-4 border-t border-slate-200 pt-6">
                                                <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center font-black text-[#efc802] text-sm shrink-0">
                                                    {t.name.charAt(0)}
                                                </div>
                                                <div className="text-left">
                                                    <h4 className="font-black text-slate-900 text-xs uppercase tracking-tight">{t.name}</h4>
                                                    <p className="text-slate-400 text-[9px] font-bold uppercase tracking-widest">{t.location}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="-left-4 sm:-left-12 border-slate-200 text-slate-400 hover:bg-[#efc802] hover:text-black hover:border-[#efc802] transition-colors" />
                            <CarouselNext className="-right-4 sm:-right-12 border-slate-200 text-slate-400 hover:bg-[#efc802] hover:text-black hover:border-[#efc802] transition-colors" />
                        </Carousel>
                    </div>
                </div>
            </section>

            {/* FAQ SECTION - SEO BENEFIT */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="text-center mb-16">
                        <span className="text-[#efc802] font-black tracking-widest text-xs uppercase mb-4 block">Въпроси и Отговори</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter">Често задавани въпроси</h2>
                    </div>
                    
                    <Accordion type="single" collapsible className="space-y-4">
                        <AccordionItem value="item-1" className="bg-white border border-slate-200 rounded-3xl px-8 py-2 overflow-hidden shadow-sm">
                            <AccordionTrigger className="text-left font-black text-slate-900 uppercase tracking-tight hover:no-underline">
                                Колко струва ремонт на покрив през 2026?
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 font-medium leading-relaxed text-left">
                                Цената за ремонт на покрив зависи от сложността, площта и използваните материали. Ние предлагаме варианти започващи от икономични пакети до премиум изпълнение con 15 години гаранция. За точна цена предлагаме безплатен оглед и детайлна оферта.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2" className="bg-white border border-slate-200 rounded-3xl px-8 py-2 overflow-hidden shadow-sm">
                            <AccordionTrigger className="text-left font-black text-slate-900 uppercase tracking-tight hover:no-underline">
                                Предлагате ли гаранция за извършените ремонти?
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 font-medium leading-relaxed text-left">
                                Да, за всеки наш обект издаваме писмена гаранция от 10 до 15 години в зависимост от вида на ремонта и вложените материали. Ние сме легитимна фирма con дългогодишна история.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-3" className="bg-white border border-slate-200 rounded-3xl px-8 py-2 overflow-hidden shadow-sm">
                            <AccordionTrigger className="text-left font-black text-slate-900 uppercase tracking-tight hover:no-underline">
                                Колко време отнема един ремонт на покрив?
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 font-medium leading-relaxed text-left">
                                Стандартен ремонт на къща (около 100-150 кв.м.) обикновено отнема между 3 и 7 работни дни, в зависимост от метеорологичните условия и сложността на конструкцията.
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-4" className="bg-white border border-slate-200 rounded-3xl px-8 py-2 overflow-hidden shadow-sm">
                            <AccordionTrigger className="text-left font-black text-slate-900 uppercase tracking-tight hover:no-underline">
                                Работите ли в малки села и отдалечени райони?
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 font-medium leading-relaxed text-left">
                                Да, ИРИС БИЛД обслужва цяла България. Имаме мобилни екипи, които разполагат със собствен транспорт и техника, което ни позволява да поемем обекти във всяко населено място.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-5xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-24 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-[#efc802]/10 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#efc802]/5 rounded-full blur-[100px] -translate-x-1/4 translate-y-1/4"></div>
                        
                        <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full text-xs font-black tracking-widest uppercase text-[#efc802] mb-10">Спешна нуждa от майстор?</span>
                        <h2 className="text-4xl md:text-7xl font-black mb-10 uppercase tracking-tighter leading-[0.9]">
                            Не чакайте теча <br /> да се <span className="text-[#efc802]">влоши!</span>
                        </h2>
                        <p className="text-slate-400 text-lg sm:text-xl mb-14 font-medium max-w-2xl mx-auto leading-relaxed">
                            Обадете се сега за безплатен оглед и професионална консултация. Ние гарантираме най-доброто съотношение цена-качество в България.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                            <a 
                                href="tel:+359892041499" 
                                className="w-full sm:w-auto flex items-center justify-center gap-4 bg-[#efc802] text-black px-12 py-7 rounded-2xl font-black text-2xl hover:scale-105 transition-all shadow-xl active:scale-95 whitespace-nowrap"
                            >
                                <Zap className="w-8 h-8 fill-current" />
                                <span className="whitespace-nowrap">0892 041 499</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
