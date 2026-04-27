import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Script from 'next/script';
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
    Check,
    HelpCircle,
    Phone,
    Award,
    HardHat
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const BULGARIAN_CITIES = [
    "София", "Пловдив", "Варна", "Бургас", "Русе", "Стара Загора", "Плевен", "Сливен", 
    "Добрич", "Шумен", "Перник", "Хасково", "Ямбол", "Пазарджик", "Благоевград", 
    "Велико Търново", "Враца", "Габрово", "Видин", "Монтана", "Кюстендил", 
    "Кърджали", "Ловеч", "Силистра", "Разград", "Смолян", "Търговище", "Дупница",
    "казанлък", "асеновград", "димитровград", "сандански", "самоков", "лом", "свищов",
    "троян", "велинград", "ботевград", "гоце-делчев", "пещера", "карлово", 
    "свиленград", "панагюрище", "чирпан", "попово", "раковски", "радомир", 
    "първомай", "берковица", "раднево", "поморие", "провадия", "нови-пазар", 
    "червен-бряг", "козлодуй", "севлиево", "мездра", "ихтиман", "омуртаг", 
    "симитли", "септември", "сопот", "кричим", "белослав", "девня", "божурище", 
    "костинброд", "елин-пелин"
];

export default function Home() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Каква е цената за ремонт на покрив на кв.м.?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Цените варират в зависимост от състоянието на покрива и избраните материали. За подробна информация разгледайте нашата страница с цени или ни се обадете за безплатен оглед."
                }
            },
            {
                "@type": "Question",
                "name": "Давате ли писмена гаранция за извършената работа?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Да, за всеки обект сключваме легитимен договор и предоставяме писмена гаранция от 10 до 15 години."
                }
            },
            {
                "@type": "Question",
                "name": "Колко време отнема един основен ремонт?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "За стандартен покрив на къща, ремонтът обикновено отнема между 3 и 6 работни дни."
                }
            },
            {
                "@type": "Question",
                "name": "Работите ли в по-малки населени места?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Да, ИРИС БИЛД обслужва абсолютно всички населени места в България. Имаме мобилни екипи, които реагират веднага."
                }
            }
        ]
    };

    return (
        <div className="min-h-screen bg-white">
            <Script
                id="faq-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <Header />

            {/* MOBILE HERO */}
            <section className="block lg:hidden relative h-[70vh] min-h-[450px] pt-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image 
                        src="https://i.ibb.co/zVCMzJ0Y/remont-pokrivi-a2.jpg" 
                        alt="Професионален ремонт на покриви в цяла България"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"></div>
                </div>
                <div className="container mx-auto px-6 relative z-10 h-full flex flex-col justify-center items-start">
                    <span className="bg-[#efc802] text-black px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest mb-4">№1 в България</span>
                    <p className="text-xl font-black text-white uppercase tracking-tighter leading-tight mb-6 drop-shadow-2xl">
                        Ремонт на покриви София, Пловдив, <br />
                        <span className="text-[#efc802]">Варна и Бургас</span>
                    </p>
                    <p className="text-white/80 font-bold text-[10px] uppercase tracking-widest mb-8">
                        ИРИС БИЛД ИНЖЕНЕРИНГ - 15г. ГАРАНЦИЯ
                    </p>
                    <a href="tel:+359892041499" className="group flex items-center justify-between bg-[#efc802] text-black pl-6 pr-2 py-2 rounded-full font-black text-xs uppercase tracking-widest shadow-2xl transition-all">
                        <span>0892 041 499</span>
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center ml-4">
                            <Phone className="w-4 h-4 text-[#efc802]" />
                        </div>
                    </a>
                </div>
            </section>

            {/* DESKTOP HERO */}
            <section className="hidden lg:flex relative h-[75vh] min-h-[550px] pt-20 items-center overflow-hidden bg-slate-900">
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
                        <span className="inline-block bg-[#efc802] text-black px-4 py-1.5 rounded-lg text-sm font-black uppercase tracking-widest mb-6 shadow-xl">Гарантирано Качество 15 години</span>
                        <h1 className="text-2xl md:text-3xl lg:text-4xl uppercase font-black tracking-tighter leading-[1.1] text-white mb-8">
                            Ремонт на покриви София, Пловдив, <br /> Варна, <span className="text-[#efc802]">Бургас</span> - ИРИС БИЛД
                        </h1>
                        <p className="mt-3 mb-12 text-base font-medium text-slate-300 max-w-2xl leading-relaxed">
                            ИРИС БИЛД ИНЖЕНЕРИНГ - Професионални майстори за ремонт на покриви, хидроизолация и изграждане на нови покриви в цяла България. Над 2100 успешно завършени обекта.
                        </p>
                        <div className="flex items-center gap-6">
                            <a href="tel:+359892041499" className="inline-flex items-center gap-4 text-base px-8 py-4 bg-[#efc802] text-black font-black rounded-2xl hover:bg-white transition-all uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95">
                                БЕЗПЛАТЕН ОГЛЕД <ArrowRight className="w-5 h-5" />
                            </a>
                            <Link href="/services" className="text-white font-black uppercase tracking-widest text-xs border-b-2 border-[#efc802] pb-1 hover:text-[#efc802] transition-colors">
                                Виж нашите услуги
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Bar */}
            <div className="bg-slate-50 py-10 border-b border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
                        <div className="flex items-center gap-3 p-5 bg-white rounded-3xl shadow-sm border border-slate-100">
                            <ShieldCheck className="w-8 h-8 text-[#efc802] shrink-0" />
                            <div>
                                <h4 className="font-black text-slate-900 text-[11px] uppercase mb-0.5 leading-none">15г. Гаранция</h4>
                                <p className="text-slate-500 text-[8px] font-bold uppercase tracking-widest">Пълна Сигурност</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-5 bg-white rounded-3xl shadow-sm border border-slate-100">
                            <Clock className="w-8 h-8 text-[#efc802] shrink-0" />
                            <div>
                                <h4 className="font-black text-slate-900 text-[11px] uppercase mb-0.5 leading-none">24/7 Реакция</h4>
                                <p className="text-slate-500 text-[8px] font-bold uppercase tracking-widest">Аварийни Ремонти</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-5 bg-white rounded-3xl shadow-sm border border-slate-100">
                            <TrendingUp className="w-8 h-8 text-[#efc802] shrink-0" />
                            <div>
                                <h4 className="font-black text-slate-900 text-[11px] uppercase mb-0.5 leading-none">Топ Цени</h4>
                                <p className="text-slate-500 text-[8px] font-bold uppercase tracking-widest">От Изпълнител</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-5 bg-white rounded-3xl shadow-sm border border-slate-100">
                            <Star className="w-8 h-8 text-[#efc802] shrink-0" />
                            <div>
                                <h4 className="font-black text-slate-900 text-[11px] uppercase mb-0.5 leading-none">2100+ Обекта</h4>
                                <p className="text-slate-500 text-[8px] font-bold uppercase tracking-widest">Доказан Опит</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Google Reviews Section */}
            <div className="bg-white py-12 sm:py-16 border-b border-slate-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {[
                            { name: "Ivan Ivanov", sub: "Местен гид", date: "преди 2 дни", isNew: true, text: "Истински професионалисти. Работят бързо и качествено.", color: "bg-purple-600" },
                            { name: "Мария Колева", sub: "12 отзива", date: "преди седмица", isNew: false, text: "Препоръчвам с две ръце! Спестиха ми много главоболия с течащия покрив.", color: "bg-pink-600" },
                            { name: "Georgi G.", sub: "Местен гид", date: "преди 3 дни", isNew: true, text: "Коректност и професионализъм. Цената беше точно като в офертата.", color: "bg-blue-600" },
                            { name: "Стефан Петров", sub: "4 отзива", date: "преди месец", isNew: false, text: "Много съм доволен от хидроизолацията на терасата. Вече няма течове.", color: "bg-emerald-600" }
                        ].map((review, i) => (
                            <div key={i} className="bg-white p-6 sm:p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col h-full hover:shadow-xl transition-all duration-300 text-left">
                                <div className="flex items-center gap-3 mb-5">
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-lg ${review.color} shrink-0`}>
                                        {review.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-black text-slate-900 text-sm leading-tight">{review.name}</h4>
                                        <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-0.5">{review.sub}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="flex gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-[#efc802] text-[#efc802]" />
                                        ))}
                                    </div>
                                    <span className="text-slate-400 text-[11px] font-bold">{review.date}</span>
                                    {review.isNew && (
                                        <span className="bg-slate-50 border border-slate-200 text-slate-900 px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tight">НОВО</span>
                                    )}
                                </div>
                                <p className="text-slate-700 text-sm font-semibold leading-relaxed">
                                    {review.text}
                                </p>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-12 text-center">
                        <a 
                            href="https://share.google/UJbxOpBpBWnjrffNP" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-widest hover:bg-[#efc802] hover:text-black transition-all shadow-xl active:scale-95"
                        >
                            <Star className="w-4 h-4 text-[#efc802] group-hover:text-black" />
                            ВИЖТЕ ВСИЧКИ 180+ ОТЗИВА В GOOGLE
                        </a>
                    </div>
                </div>
            </div>

            {/* SEO Content Section */}
            <section className="py-20 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="text-left order-2 lg:order-1">
                            <span className="text-[#efc802] font-black tracking-[0.2em] text-[10px] uppercase mb-4 block">Професионални Майстори за Покриви</span>
                            <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-8 leading-tight tracking-tighter uppercase">
                                Вашият доверен партньор за <span className="text-[#efc802]">Ремонт на Покриви</span> в България
                            </h2>
                            <div className="prose prose-slate prose-lg text-slate-600 font-medium leading-relaxed mb-10 text-sm md:text-base">
                                <p>
                                    Търсите ли сигурна фирма за <strong>ремонт на покриви в София</strong>, <strong>Пловдив</strong>, <strong>Варна</strong> или <strong>Бургас</strong>? ИРИС БИЛД ИНЖЕНЕРИНГ е лидер в сектора с над 15 години опит. Ние не просто поправяме покриви – ние изграждаме дълготрайна защита за Вашия дом.
                                </p>
                                <p>
                                    Нашите екипи са специализирани в цялостен <strong>ремонт на покриви с керемиди</strong>, прецизна <strong>хидроизолация</strong>, изграждане на модерни метални конструкции и професионални тенекеджийски услуги. Работим бързо, чисто и с гарантирано качество на най-добрите цени за ремонт на покриви.
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-4 sm:gap-6">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-[10px] sm:text-xs font-black text-slate-900 uppercase tracking-tight">
                                        <CheckCircle2 className="w-4 h-4 text-[#efc802]" /> Безплатен Оглед
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] sm:text-xs font-black text-slate-900 uppercase tracking-tight">
                                        <CheckCircle2 className="w-4 h-4 text-[#efc802]" /> Писмен Договор
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-[10px] sm:text-xs font-black text-slate-900 uppercase tracking-tight">
                                        <CheckCircle2 className="w-4 h-4 text-[#efc802]" /> 15г. Пълна Гаранция
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] sm:text-xs font-black text-slate-900 uppercase tracking-tight">
                                        <CheckCircle2 className="w-4 h-4 text-[#efc802]" /> Извозване на отпадъци
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative order-1 lg:order-2">
                            <div className="absolute -inset-4 bg-[#efc802]/10 rounded-[2.5rem] blur-3xl scale-110"></div>
                            <div className="relative rounded-[2.5rem] shadow-2xl border-4 md:border-8 border-white overflow-hidden aspect-[4/5]">
                                <Image 
                                    src="https://i.ibb.co/PGLB631G/Gemini-Generated-Image-20mlg420mlg420ml.png" 
                                    alt="Майстори на Ирис Билд" 
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -left-6 bg-slate-900 text-white p-6 md:p-8 rounded-[2rem] shadow-2xl">
                                <div className="text-3xl md:text-4xl font-black text-[#efc802] mb-1">15г.</div>
                                <div className="text-[8px] font-black uppercase tracking-widest opacity-60">Пълна Гаранция</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Nationwide Grid - SEO Monster */}
            <section className="py-20 bg-slate-50 border-y border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-[#efc802] font-black tracking-widest text-[10px] uppercase mb-4 block">Национално Покритие</span>
                        <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tighter mb-6 leading-tight">
                            Локални услуги в <span className="text-[#efc802]">цяла България</span>
                        </h2>
                        <p className="text-slate-500 font-medium max-w-2xl mx-auto text-sm">
                            Изберете вашия град за професионален ремонт на покрив и безплатен оглед от нашите mobile екипи.
                        </p>
                    </div>
                    <div className="bg-white rounded-[2.5rem] p-6 sm:p-12 shadow-inner border border-slate-100">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-y-3 gap-x-6">
                            {BULGARIAN_CITIES.map((city) => (
                                <Link 
                                    key={city} 
                                    href={`/gradove/ремонт-на-покриви-${city.toLowerCase().replace(/ /g, '-')}`}
                                    className="flex items-center gap-3 text-[10px] font-black text-slate-600 uppercase tracking-tight hover:text-[#efc802] transition-colors group py-2.5 border-b border-slate-50"
                                >
                                    <MapPin className="w-3.5 h-3.5 text-[#efc802] shrink-0 group-hover:scale-125 transition-transform" /> 
                                    <span className="line-clamp-1">Ремонт на покриви {city}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Technical SEO Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto">
                        <div className="mb-16">
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-10 leading-tight border-l-8 border-[#efc802] pl-8">
                                Експертни Решения за Ремонт на Покриви и <span className="text-[#efc802]">Дълготрайна Хидроизолация</span>
                            </h2>
                            <div className="prose prose-slate prose-lg max-w-none text-slate-600 font-medium leading-relaxed space-y-8">
                                <p className="text-xl font-bold text-slate-900">
                                    ИРИС БИЛД ИНЖЕНЕРИНГ утвърждава стандартите за качество в строителния сектор в България. Нашата мисия е да предоставим на клиентите в София, Пловдив, Варна и Бургас не просто ремонт, а инженерингово решение с доживотна стойност.
                                </p>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
                                    <div>
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                                            <HardHat className="text-[#efc802] w-8 h-8" /> Технологичен Стандарт
                                        </h3>
                                        <p className="mb-4">
                                            Всеки <strong>ремонт на покриви</strong>, извършен от нашите сертифицирани екипи, включва внедряването на двойна летвена скара и паропропускливи мембрани от ново поколение. Този процес осигурява оптимална вентилация под керемидите, предотвратявайки конденз и гниене на дървената конструкция.
                                        </p>
                                        <ul className="space-y-3">
                                            <li className="flex items-center gap-2 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5" /> Използване на импрегниран сух материал
                                            </li>
                                            <li className="flex items-center gap-2 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5" /> Полагане на 140гр/кв.м дифузно фолио
                                            </li>
                                            <li className="flex items-center gap-2 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5" /> Механично фиксиране на крайните елементи
                                            </li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                                            <Droplets className="text-[#efc802] w-8 h-8" /> Безкомпромисна Хидроизолация
                                        </h3>
                                        <p className="mb-4">
                                            Влагата е най-големият враг на сградата. Нашата <strong>хидроизолация на покриви</strong> в Пловдив и Варна е проектирана да издържа на екстремни температури от -20°C до +80°C. Използваме модифициран воалит с висока еластичност и UV защита.
                                        </p>
                                        <ul className="space-y-3">
                                            <li className="flex items-center gap-2 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5" /> Двуслойно газопламъчно лепене
                                            </li>
                                            <li className="flex items-center gap-2 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5" /> Армирани битумни мембрани (4.5кг+)
                                            </li>
                                            <li className="flex items-center gap-2 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5" /> 100% безшевни решения за тераси
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-16 p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                                    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6 text-center">Защо да изберете ИРИС БИЛД за Вашата област?</h3>
                                    <p className="text-center mb-8">
                                        Независимо дали се нуждаете от <strong>ремонт на покриви в София</strong>, Благоевград или Русе, ние гарантираме мобилност и експресна реакция. Нашите над 2100 успешно завършени обекта са доказателство за доверието, което клиентите ни гласуват. Предлагаме директни цени от изпълнител, писмена гаранция от 15 години и легитимен договор за всяка услуга.
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-10">
                                        <div className="text-center">
                                            <div className="text-3xl font-black text-[#efc802] mb-1">15г.</div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Гаранция</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-3xl font-black text-[#efc802] mb-1">24ч.</div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Оглед</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-3xl font-black text-[#efc802] mb-1">100%</div>
                                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Коректност</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="text-center mb-16">
                        <HelpCircle className="w-12 h-12 text-[#efc802] mx-auto mb-6" />
                        <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tighter mb-4">Често Задавани Въпроси</h2>
                        <p className="text-slate-500 font-medium uppercase tracking-widest text-[10px]">Всичко, което трябва да знаете за вашия ремонт</p>
                    </div>

                    <Accordion type="single" collapsible className="space-y-4">
                        <AccordionItem value="item-1" className="border border-slate-100 rounded-3xl px-8 bg-white">
                            <AccordionTrigger className="text-left font-black uppercase text-xs tracking-widest hover:no-underline py-6">
                                Каква е цената за ремонт на покрив на кв.м.?
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 leading-relaxed pb-6 text-sm">
                                Цените варират в зависимост от състоянието на покрива и избраните материали. За подробна информация разгледайте нашата страница с <Link href="/ceni" className="text-[#efc802] font-black underline">ЦЕНИ</Link> или ни се обадете за безплатен оглед.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-2" className="border border-slate-100 rounded-3xl px-8 bg-white">
                            <AccordionTrigger className="text-left font-black uppercase text-xs tracking-widest hover:no-underline py-6">
                                Давате ли писмена гаранция за извършената работа?
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 leading-relaxed pb-6 text-sm">
                                Да, за всеки обект сключваме легитимен договор и предоставяме писмена гаранция от 10 до 15 години.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-3" className="border border-slate-100 rounded-3xl px-8 bg-white">
                            <AccordionTrigger className="text-left font-black uppercase text-xs tracking-widest hover:no-underline py-6">
                                Колко време отнема один основен ремонт?
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 leading-relaxed pb-6 text-sm">
                                За стандартен покрив на къща, ремонтът обикновено отнема между 3 и 6 работни дни.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-4" className="border border-slate-100 rounded-3xl px-8 bg-white">
                            <AccordionTrigger className="text-left font-black uppercase text-xs tracking-widest hover:no-underline py-6">
                                Работите ли в по-малки населени места?
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 leading-relaxed pb-6 text-sm">
                                Да, ИРИС БИЛД обслужва абсолютно всички населени места в България. Имаме мобилни екипи, които реагират веднага.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="bg-slate-900 rounded-[3rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                        <h3 className="text-xl md:text-3xl font-black text-white uppercase tracking-tighter mb-8 leading-tight">
                            Не чакайте първия дъжд! <br />
                            <span className="text-[#efc802]">Заявете безплатен оглед сега</span>
                        </h3>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <a href="tel:+359892041499" className="w-full sm:w-auto inline-flex items-center justify-center gap-4 bg-[#efc802] text-black px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl">
                                <Phone className="w-6 h-6" /> 0892 041 499
                            </a>
                            <Link href="/kontakti" className="w-full sm:w-auto inline-flex items-center justify-center gap-4 bg-white/5 border border-white/10 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all">
                                Контакти
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
