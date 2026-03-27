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

const BULGARIAN_CITIES = [
    "София", "Пловдив", "Варна", "Бургас", "Русе", "Стара Загора", "Плевен", "Сливен", 
    "Добрич", "Шумен", "Перник", "Хасково", "Ямбол", "Пазарджик", "Благоевград", 
    "Велико Търново", "Враца", "Габрово", "Видин", "Монтана", "Кюстендил", 
    "Кърджали", "Ловеч", "Силистра", "Разград", "Смолян", "Търговище"
];

const TESTIMONIALS = [
    { name: "Иван Иванов", location: "гр. София", quote: "Изключително професионално отношение. Ремонтираха покрива на къщата ми в Лозенец за 4 дни. Препоръчвам Ирис Билд." },
    { name: "Мария Колева", location: "гр. Пловдив", quote: "Имахме спешен теч в блока. Екипът дойде на следващия ден, направи оглед и веднага започна работа. Много коректни!" },
    { name: "Георги Димитров", location: "гр. Варна", quote: "Положиха хидроизолация на терасата ни. Вече втора година нямаме никакви грижи. Цените са отлични." }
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
                    <h1 className="text-3xl font-black text-white uppercase tracking-tighter leading-tight mb-6 drop-shadow-2xl">
                        Ремонт на покриви <br />
                        София, Пловдив, <br />
                        <span className="text-[#efc802]">Варна и Бургас</span>
                    </h1>
                    <p className="text-white font-bold text-[10px] uppercase tracking-[0.15em] mb-10 opacity-90">
                        IRIS BUILD ENGINEERING - №1 В БЪЛГАРИЯ
                    </p>
                    <a href="tel:+359892041499" className="group flex items-center justify-between bg-[#efc802] text-black pl-8 pr-2 py-2 rounded-full font-black text-sm uppercase tracking-widest shadow-2xl transition-all">
                        <span>0892 041 499</span>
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
                        alt="Професионален ремонт на покриви София Пловдив Варна Бургас" 
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl">
                        <span className="inline-block bg-[#efc802] text-black px-4 py-1.5 rounded-lg text-sm font-black uppercase tracking-widest mb-6">Гарантирано Качество 15 години</span>
                        <h1 className="text-5xl xl:text-6xl uppercase font-black tracking-tighter leading-[1.1] text-white mb-8">
                            Ремонт на покриви София, <br /> Пловдив, Варна, <span className="text-[#efc802]">Бургас</span> - ИРИС БИЛД
                        </h1>
                        <p className="mt-3 mb-12 text-xl font-medium text-slate-300 max-w-2xl">
                            ИРИС БИЛД ИНЖЕНЕРИНГ - Професионални майстори за ремонт на покриви, хидроизолация и изграждане на нови покриви в цяла България. 
                        </p>
                        <div className="flex items-center gap-6">
                            <a href="tel:+359892041499" className="inline-flex items-center gap-4 text-xl px-12 py-6 bg-[#efc802] text-black font-black rounded-2xl hover:bg-white transition-all uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95">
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
                                <h4 className="font-black text-slate-900 text-sm uppercase mb-1 leading-none">15г. Гаранция</h4>
                                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Пълна Сигурност</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                            <Clock className="w-10 h-10 text-[#efc802]" />
                            <div>
                                <h4 className="font-black text-slate-900 text-sm uppercase mb-1 leading-none">24/7 Реакция</h4>
                                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Аварийни Ремонти</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                            <TrendingUp className="w-10 h-10 text-[#efc802]" />
                            <div>
                                <h4 className="font-black text-slate-900 text-sm uppercase mb-1 leading-none">Топ Цени</h4>
                                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Директно от Майстора</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
                            <Star className="w-10 h-10 text-[#efc802]" />
                            <div>
                                <h4 className="font-black text-slate-900 text-sm uppercase mb-1 leading-none">2100+ Обекта</h4>
                                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Доказан Опит</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SEO Content Section */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="text-left">
                            <span className="text-[#efc802] font-black tracking-[0.2em] text-xs uppercase mb-4 block">Професионални Майстори за Покриви</span>
                            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tighter uppercase">
                                Вашият доверен партньор за <span className="text-[#efc802]">Ремонт на Покриви</span> в България
                            </h2>
                            <div className="prose prose-slate prose-lg text-slate-600 font-medium leading-relaxed mb-10">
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
                                        <CheckCircle2 className="w-5 h-5 text-[#efc802]" /> 15г. Пълна Гаранция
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
                                    alt="Майстори на Ирис Билд извършват ремонт на покрив в София" 
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-10 -left-10 bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl hidden md:block">
                                <div className="text-5xl font-black text-[#efc802] mb-2">15г.</div>
                                <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Гарантирано качество</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Nationwide Grid - SEO Monster */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-[#efc802] font-black tracking-widest text-xs uppercase mb-4 block">Национално Покритие</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-6">
                            Обслужваме <span className="text-[#efc802]">Цяла България</span>
                        </h2>
                        <p className="text-slate-500 font-medium max-w-2xl mx-auto">
                            Изберете вашия град за професионален ремонт на покрив и безплатен оглед от нашите мобилни екипи.
                        </p>
                    </div>
                    <div className="bg-white rounded-[3rem] p-8 sm:p-16 shadow-inner border border-slate-100">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8">
                            {BULGARIAN_CITIES.map((city) => (
                                <Link 
                                    key={city} 
                                    href={`/gradove/ремонт-на-покриви-${city.toLowerCase().replace(/ /g, '-')}`}
                                    className="flex items-center gap-3 text-xs font-black text-slate-600 uppercase tracking-tight hover:text-[#efc802] transition-colors group py-2 border-b border-slate-50"
                                >
                                    <MapPin className="w-4 h-4 text-[#efc802] shrink-0 group-hover:scale-125 transition-transform" /> 
                                    <span className="line-clamp-1">Ремонт на покриви {city}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
