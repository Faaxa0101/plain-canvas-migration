'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { useState } from 'react';
import { Camera, ShieldCheck, Award, Zap, CheckCircle2, HardHat, Droplets, Hammer, Phone } from 'lucide-react';
import Link from 'next/link';

const IMAGES = [
    { id: '2021-1', src: 'https://i.ibb.co/yBkyM6p8/2021-1.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2021-2', src: 'https://i.ibb.co/KcYxCzr0/2021-2.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2021-3', src: 'https://i.ibb.co/Q72784KJ/2021-3.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2021-4', src: 'https://i.ibb.co/60YQQyQQ/2021-4.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2021-5', src: 'https://i.ibb.co/Q7wJqpDv/2021-5.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2020-4', src: 'https://i.ibb.co/HDR4pdgT/2020-4.jpg', alt: 'Ремонт на покрив София', type: 'repair' },
    { id: '2020-5', src: 'https://i.ibb.co/KzLfcJFg/2020-5.jpg', alt: 'Ремонт на покрив Пловдив', type: 'repair' },
    { id: 'hydro-1', src: 'https://i.ibb.co/HDnbktB7/remont-pokrivi-a21.jpg', alt: 'Хидроизолация с воалит', type: 'hydro' },
    { id: 'hydro-2', src: 'https://i.ibb.co/6RHzczVT/remont-pokrivi-a22.jpg', alt: 'Хидроизолация на тераси', type: 'hydro' },
    { id: 'hydro-3', src: 'https://i.ibb.co/pvXVDNL2/remont-pokrivi-a23.jpg', alt: 'Течна гума за покриви', type: 'hydro' }
];

const CATEGORIES = [
    { id: 'all', name: 'ВИЖ ВСИЧКИ' },
    { id: '2021', name: 'РЕМОНТИ ПРЕЗ 2021' },
    { id: 'repair', name: 'РЕМОНТ НА ПОКРИВИ' },
    { id: 'hydro', name: 'ХИДРОИЗОЛАЦИЯ' },
];

export default function Gallery() {
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredImages = activeCategory === 'all' 
        ? IMAGES 
        : activeCategory === '2021'
            ? IMAGES.filter(img => img.tag === '2021')
            : IMAGES.filter(img => img.type === activeCategory);

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-20 sm:pt-24 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Доказано Качество</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Галерия: Изпълнени Обекти за Ремонт на Покриви и Хидроизолация
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Разгледайте нашите проекти в София, Варна, Бургас, Пловдив и цялата страна. Качествено изпълнение с 15г. гаранция.
                    </p>
                </div>
            </div>

            <div className="bg-white border-b border-slate-100">
                <div className="container mx-auto px-4 py-6 sm:py-8">
                    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-5 py-3 sm:px-8 sm:py-4 rounded-full font-black text-[10px] sm:text-sm uppercase tracking-tight transition-all duration-300 active:scale-95 ${
                                    activeCategory === cat.id
                                    ? 'bg-[#efc802] text-white shadow-xl shadow-[#efc802]/20 scale-105'
                                    : 'text-slate-900 hover:text-[#efc802] bg-slate-50'
                                }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <section className="py-12 sm:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
                        {filteredImages.map((img) => (
                            <div 
                                key={img.id} 
                                className="group relative aspect-square rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden bg-white shadow-xl border border-slate-100 animate-in fade-in zoom-in duration-500"
                            >
                                <Image
                                    src={img.src}
                                    alt={img.alt}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-6 sm:p-8 backdrop-blur-[2px]">
                                    <Camera className="w-8 h-8 sm:w-12 sm:h-12 text-[#efc802] mb-4 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500" />
                                    <span className="text-white font-black text-center uppercase tracking-tighter text-base sm:text-lg leading-tight transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                                        {img.alt}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* MASSIVE SEO TECHNICAL SECTION */}
            <section className="py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto">
                        <div className="mb-20">
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-10 leading-tight border-l-8 border-[#efc802] pl-8">
                                Професионален Анализ на Реализираните Проекти за <span className="text-[#efc802]">Ремонт на Покриви</span>
                            </h2>
                            <div className="prose prose-slate prose-lg max-w-none text-slate-600 font-medium leading-relaxed space-y-10">
                                <p className="text-xl font-bold text-slate-900 leading-relaxed">
                                    Галерията на ИРИС БИЛД ИНЖЕНЕРИНГ не е просто набор от снимки, а визуално доказателство за нашия инженерингов подход. Всеки обект, представен тук – от фамилни къщи в <strong>София</strong> до мащабни индустриални халета в <strong>Пловдив</strong> – е преминал през стриктен контрол на качеството. Професионалният <strong>ремонт на покриви</strong> изисква внимание към детайла, което само екип с над 15 години опит може да предложи.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
                                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                                            <HardHat className="text-[#efc802] w-8 h-8" /> Техническа Прецизност
                                        </h3>
                                        <p className="mb-6">
                                            На снимките от нашите обекти за <strong>ремонт на покриви в София</strong> можете да забележите перфектната геометрия на двойната летвена скара. Този елемент е критичен за осигуряване на подпокривна вентилация, която предотвратява конденз и гниене.
                                        </p>
                                        <ul className="space-y-4">
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Използване на дифузно фолио 140гр/кв.м за "дишащи" системи.
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Монтаж на контралетви за вертикален въздушен поток.
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Механично укрепване на билни капаци със скоби Bramac.
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                                            <Droplets className="text-[#efc802] w-8 h-8" /> Безкомпромисна Хидроизолация
                                        </h3>
                                        <p className="mb-6">
                                            Нашите проекти за <strong>хидроизолация на покриви</strong> във Варна и Бургас демонстрират използването на висококачествени SBS-модифицирани мембрани. Тези материали са тествани да издържат на екстремни температурни амплитуди без загуба на еластичност.
                                        </p>
                                        <ul className="space-y-4">
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Двуслойно газопламъчно лепене с воалит 4.5кг.
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Армирани битумни мембрани с полиестерна основа.
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <CheckCircle2 className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> Прецизно обшиване на бордове и воронки.
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-16 bg-slate-900 p-10 sm:p-16 rounded-[3rem] text-white relative overflow-hidden shadow-2xl not-prose">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/5 rounded-full blur-[100px]"></div>
                                    <h3 className="text-2xl sm:text-3xl font-black text-[#efc802] uppercase tracking-widest mb-8 text-center">Защо резултатите ни са дълготрайни?</h3>
                                    <p className="text-slate-300 mb-10 text-center text-lg leading-relaxed">
                                        Когато разглеждате галерията, обърнете внимание на чистотата на обекта и прецизността на тенекеджийските детайли. В ИРИС БИЛД вярваме, че <strong className="text-white">цената за ремонт на покрив</strong> трябва да включва не только труд, но и спокойствие за следващите 15 години. Обслужваме <strong className="text-white">Благоевград</strong>, <strong className="text-white">Сливен</strong>, <strong className="text-white">Перник</strong> и цяла България с еднакъв стандарт на изпълнение. Над 2100 успешно завършени обекта са нашата визитка за коректност и професионализъм.
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-10">
                                        <div className="flex items-center gap-3">
                                            <Award className="w-8 h-8 text-[#efc802]" />
                                            <div className="leading-none">
                                                <span className="block text-xl font-black">15г.</span>
                                                <span className="text-[9px] uppercase font-black opacity-60 tracking-widest">Пълна Гаранция</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <ShieldCheck className="w-8 h-8 text-[#efc802]" />
                                            <div className="leading-none">
                                                <span className="block text-xl font-black">100%</span>
                                                <span className="text-[9px] uppercase font-black opacity-60 tracking-widest">Коректност</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Zap className="w-8 h-8 text-[#efc802]" />
                                            <div className="leading-none">
                                                <span className="block text-xl font-black">Топ</span>
                                                <span className="text-[9px] uppercase font-black opacity-60 tracking-widest">Материали</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-16 text-slate-600">
                                    <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-6">Готови ли сте за Вашия проект?</h4>
                                    <p>
                                        Всеки обект в нашата галерия започва с една стъпка – безплатен оглед. Независимо дали става въпрос за <strong>ремонт на покриви в Плевен</strong> или <strong>надстройка на таван в Самоков</strong>, ние сме готови да приложим нашата експертиза и при Вас. Свържете се с нас още днес, за да превърнем и Вашия дом в пример за качество и сигурност.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA SECTION */}
            <section className="py-16 sm:py-24 bg-slate-50">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-4xl mx-auto bg-slate-900 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-16 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[80px] translate-x-1/4 translate-y-1/4"></div>
                        <h3 className="text-2xl sm:text-4xl md:text-5xl font-black mb-6 sm:mb-8 uppercase tracking-tighter leading-tight">
                            Искате и Вашият покрив <br className="hidden sm:block" />
                            <span className="text-[#efc802]">да изглежда така?</span>
                        </h3>
                        <p className="text-slate-400 text-sm sm:text-lg mb-8 sm:mb-12 font-medium max-w-xl mx-auto leading-relaxed">
                            Доверете се на професионалистите с над 15 години опит. Заявете безплатен оглед и оферта до 24 часа.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <a 
                                href="tel:+359892041499" 
                                className="inline-flex items-center justify-center gap-3 bg-[#efc802] text-black px-8 py-4 sm:px-12 sm:py-6 rounded-2xl font-black text-lg sm:text-2xl hover:scale-105 transition-all shadow-xl active:scale-95 uppercase tracking-widest whitespace-nowrap"
                            >
                                <Phone className="w-6 h-6 sm:w-8 h-8" />
                                0892 041 499
                            </a>
                            <Link 
                                href="/kontakti" 
                                className="inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white px-8 py-4 sm:px-12 sm:py-6 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-widest hover:bg-white/10 transition-all"
                            >
                                КОНТАКТИ <Zap className="w-4 h-4 text-[#efc802]" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
