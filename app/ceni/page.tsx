import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle2, Phone, ShieldCheck, Zap, Award, HardHat, Info, TrendingDown, Check } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
    title: "Цени за Ремонт на Покрив 2026 - Цена на Квадрат | София, Пловдив, Варна",
    description: "Актуални цени за ремонт на покрив 2026: цена на квадрат за частичен ремонт, хидроизолация и нови покриви. Безплатен оглед до 24 часа, 15г. писмена гаранция.",
    keywords: ["ремонт на покриви цени", "цени за ремонт на покриви", "хидроизолация цени", "цени покриви 2026", "цени ремонт на покриви 2026", "цени ремонт на покриви софия", "цена на квадратен метър покрив", "ремонт на покриви цени пловдив"],
    alternates: {
        canonical: 'https://pokrivniteremonti.com/ceni',
    },
    openGraph: {
        title: "Цени за Ремонт на Покрив 2026 - Цена на Квадрат | София, Пловдив, Варна",
        description: "Актуални цени за ремонт на покрив 2026: цена на квадрат за частичен ремонт, хидроизолация и нови покриви. Безплатен оглед до 24 часа, 15г. писмена гаранция.",
        url: 'https://pokrivniteremonti.com/ceni',
        siteName: 'Покривни Ремонти | ИРИС БИЛД',
        locale: 'bg_BG',
        type: 'website',
        images: [{ url: 'https://pokrivniteremonti.com/og-image.jpg', width: 1200, height: 630, alt: 'Цени за ремонт на покриви ИРИС БИЛД' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: "Цени за Ремонт на Покрив 2026 - Цена на Квадрат",
        description: "Актуални цени за ремонт на покриви и хидроизолация в цяла България.",
        images: ['https://pokrivniteremonti.com/og-image.jpg'],
    },
};

export default function Ceni() {
    const roofRepairServices = [
        {
            title: "РЕМОНТ С КЕРЕМИДИ. ВАРИАНТ I",
            features: [
                "Разкриване на покрива",
                "Почистване на кал",
                "Полагане на чешки воалит",
                "Наковаване на летви",
                "Нареждане на керемиди",
                "Измазване на капаци",
                "Транспортиране на отпадъци"
            ]
        },
        {
            title: "РЕМОНТ С КЕРЕМИДИ. ВАРИАНТ II",
            highlight: true,
            features: [
                "Разкриване на покрива",
                "Почистване на кал",
                "Дифузно фолио (дишаща мембрана)",
                "Наковаване на летви",
                "Нареждане на керемиди",
                "Измазване на капаци с вароцимент",
                "Транспортиране на отпадъци"
            ]
        },
        {
            title: "РЕМОНТ С КЕРЕМИДИ. ВАРИАНТ III",
            features: [
                "Разкриване на покрива",
                "Почистване на кал",
                "Полагане на чешки воалит",
                "Наковаване на летви",
                "Нареждане на керемиди",
                "Монтаж на метални листове",
                "Транспортиране на отпадъци"
            ]
        }
    ];

    const specializedServices = [
        {
            title: "ИЗГРАЖДАНЕ НА НОВИ ПОКРИВИ",
            highlight: true,
            features: [
                "Демонтаж на стара конструкция",
                "Изграждане до дъсчена ламперия",
                "Покриване с нови керемиди",
                "Сух монтаж на билни капаци"
            ]
        },
        {
            title: "ТЕНЕКЕДЖИЙСКИ УСЛУГИ",
            features: [
                "Обшиване на капандури",
                "Обшиване на комини",
                "Обшиване на бордове",
                "Подулучни и надулучни поли"
            ]
        },
        {
            title: "НАДСТРОЙКА НА ТАВАНИ",
            features: [
                "Монтаж на стиропор и дюбели",
                "Шпакловка с мрежа",
                "Дълбокопроникващ грунд",
                "Финишна шпакловка и мазилка"
            ]
        }
    ];

    const hydroServices = [
        {
            title: "ХИДРОИЗОЛАЦИЯ. ВАРИАНТ I",
            features: [
                "Почистване на основата",
                "Изкърпване на отлепени парчета",
                "Грундиране на основата",
                "Хидроизолация SALDNBO (4.5кг)",
                "Газопламъчно залепване"
            ]
        },
        {
            title: "ХИДРОИЗОЛАЦИЯ. ВАРИАНТ II",
            highlight: true,
            features: [
                "Почистване на основата",
                "Махане на съществуващо фолио",
                "Битумен грунд за основата",
                "Полагане на усилен воалит (4мм)",
                "Грундиране на бордови ламарини"
            ]
        },
        {
            title: "ХИДРОИЗОЛАЦИЯ. ВАРИАНТ III",
            features: [
                "Почистване на основата",
                "Махане на съществуващо фолио",
                "Битумен грунд",
                "Италиански воалит General (4/5мм)",
                "Грундиране на бордови ламарини"
            ]
        }
    ];

    const renderGrid = (services: any[]) => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, idx) => (
                <div 
                    key={idx} 
                    className={`group relative flex flex-col rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border transition-all duration-500 hover:shadow-2xl ${
                        service.highlight 
                        ? 'bg-slate-900 border-slate-800 text-white shadow-xl scale-100 md:scale-105 z-10' 
                        : 'bg-white border-slate-100 text-slate-900'
                    }`}
                >
                    <div className="p-8 sm:p-10 flex flex-col flex-grow">
                        <h4 className="text-xl sm:text-2xl font-black mb-6 uppercase tracking-tighter leading-tight">
                            {service.title}
                        </h4>
                        <div className={`w-12 h-1 bg-[#efc802] mb-8 rounded-full ${service.highlight ? 'opacity-100' : 'opacity-30'}`}></div>
                        <ul className="space-y-4 mb-10 flex-grow">
                            {service.features.map((feature: string, fIdx: number) => (
                                <li key={fIdx} className="flex items-start gap-3 text-sm font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#efc802] shrink-0 mt-0.5" />
                                    <span className={service.highlight ? 'text-slate-300' : 'text-slate-600'}>
                                        {feature}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto">
                            <a 
                                href="tel:+359892041499" 
                                className="flex items-center justify-center gap-3 bg-[#efc802] text-black w-full py-5 rounded-2xl font-black text-sm hover:scale-[1.02] transition-all shadow-lg active:scale-95 uppercase tracking-widest whitespace-nowrap"
                            >
                                <Phone className="w-5 h-5" />
                                ОБАДИ СЕ СЕГА
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-32 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Актуални Цени за Ремонт на Покриви и Хидроизолация 2026
                    </h1>
                    <p className="text-[#efc802] font-black tracking-[0.1em] sm:tracking-[0.2em] uppercase text-[10px] sm:text-xs">
                        Най-добрите цени за София, Варна, Бургас и цяла България от ИРИС БИЛД
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24">
                <div className="container mx-auto px-4">
                    <div className="mb-16 sm:mb-20">
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-8 sm:mb-12 uppercase tracking-tighter border-l-4 sm:border-l-8 border-[#efc802] pl-4 sm:pl-6 leading-tight">
                            Ремонт на покриви София - Цени с керемиди
                        </h2>
                        {renderGrid(roofRepairServices)}
                    </div>

                    <div className="mb-16 sm:mb-20">
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-8 sm:mb-12 uppercase tracking-tighter border-l-4 sm:border-l-8 border-[#efc802] pl-4 sm:pl-6 leading-tight">
                            Изграждане на покриви Варна и Бургас
                        </h2>
                        {renderGrid(specializedServices)}
                    </div>

                    <div className="mb-16 sm:mb-20">
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-8 sm:mb-12 uppercase tracking-tighter border-l-4 sm:border-l-8 border-[#efc802] pl-4 sm:pl-6 leading-tight">
                            Хидроизолация на покриви Пловдив и страната
                        </h2>
                        {renderGrid(hydroServices)}
                    </div>
                </div>
            </section>

            {/* MASSIVE SEO TECHNICAL SECTION */}
            <section className="py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto">
                        <div className="mb-20">
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-10 leading-tight border-l-8 border-[#efc802] pl-8">
                                Пълно Ръководство за <span className="text-[#efc802]">Цена при Ремонт на Покриви</span> и Хидроизолация
                            </h2>
                            <div className="prose prose-slate prose-lg max-w-none text-slate-600 font-medium leading-relaxed space-y-10">
                                <p className="text-xl font-bold text-slate-900 leading-relaxed">
                                    ИРИС БИЛД ИНЖЕНЕРИНГ залага на пълна прозрачност при формирането на <strong>цените за ремонт на покриви</strong>. Ние вярваме, че доверието на клиента се гради върху честни отношения и липса на скрити такси. Нашите оферти за <strong>София</strong>, <strong>Пловдив</strong>, <strong>Варна</strong> и <strong>Бургас</strong> са окончателни и включват всички необходими материали, труд и логистика. Когато сравнявате цени, важно е да знаете какво точно получавате за парите си.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
                                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                                            <HardHat className="text-[#efc802] w-8 h-8" /> Как се определя цената?
                                        </h3>
                                        <p className="mb-6">
                                            Крайната <strong>цена на кв.м. за ремонт на покрив</strong> се влияе от няколко ключови фактора. Не всяка оферта е еднаква, затова ние винаги извършваме безплатен оглед, преди да дадем финална цифра.
                                        </p>
                                        <ul className="space-y-4">
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> <strong>Състояние на конструкцията:</strong> Подмяната на изгнили греди или ламперия променя цената.
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> <strong>Вид на материалите:</strong> Керамични керемиди (Bramac/Tondach) vs Метални керемиди.
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> <strong>Сложност на обекта:</strong> Наклонът и височината на сградата влияят на труда.
                                            </li>
                                        </ul>
                                    </div>

                                    <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                                        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-3">
                                            <Zap className="text-[#efc802] w-8 h-8" /> Хидроизолация и Тенекеджийство
                                        </h3>
                                        <p className="mb-6">
                                            Често клиентите търсят само <strong>цената за пренареждане на керемиди</strong>, но забравят за детайлите. Качествената <strong>хидроизолация</strong> и тенекеджийските услуги са това, което пази дома сух в дългосрочен план.
                                        </p>
                                        <ul className="space-y-4">
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> <strong>Воалит и Течна гума:</strong> Различен клас материали за плоски покриви и тераси.
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> <strong>Обшиване на комини:</strong> Цени според материала (поцинкована или пластифицирана ламарина).
                                            </li>
                                            <li className="flex items-start gap-3 text-sm font-black uppercase text-slate-800">
                                                <Check className="text-[#efc802] w-5 h-5 shrink-0 mt-0.5" /> <strong>Улуци и Водостоци:</strong> Монтаж на безшевни системи с доживотна гаранция.
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="mt-16 bg-slate-900 p-10 sm:p-16 rounded-[3rem] text-white relative overflow-hidden shadow-2xl not-prose">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/5 rounded-full blur-[100px]"></div>
                                    <h3 className="text-2xl sm:text-3xl font-black text-[#efc802] uppercase tracking-widest mb-8 text-center">Защо ниската цена често излиза скъпо?</h3>
                                    <p className="text-slate-300 mb-10 text-center text-lg leading-relaxed">
                                        В сектора за <strong>ремонт на покриви в София</strong> и страната има много "майстори", които предлагат нереалистично ниски цени. Обикновено това означава използване на материали от нисък клас, липса на паропропускливи мембрани или прескачане на критични етапи като двойната летвена скара. В ИРИС БИЛД ИНЖЕНЕРИНГ ние не правим компромис с качеството. Нашите <strong className="text-white">цени за ремонт</strong> включват 15 години писмена гаранция, което е Вашата застраховка срещу бъдещи течове и разходи.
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
                                            <TrendingDown className="w-8 h-8 text-[#efc802]" />
                                            <div className="leading-none">
                                                <span className="block text-xl font-black">Топ</span>
                                                <span className="text-[9px] uppercase font-black opacity-60 tracking-widest">Цена-Качество</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-16 text-slate-600">
                                    <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-6">Регионални специфики в ценообразуването</h4>
                                    <p>
                                        Обслужваме <strong>Пловдив</strong>, <strong>Благоевград</strong>, <strong>Сливен</strong>, <strong>Перник</strong> и много други градове с еднакви стандарти за качество. Логистиката е включена в нашата оферта, така че няма значение дали Вашият обект е в центъра на София или в малко населено място в планината. Свържете се с нас още днес, за да получите Вашата индивидуална <strong>цена за ремонт на покрив</strong>. Не отлагайте защитата на дома си, защото влагата разрушава конструкцията всеки ден.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 sm:py-24 bg-slate-50">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-4xl mx-auto bg-slate-900 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-16 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[80px] translate-x-1/4 translate-y-1/4"></div>
                        <h3 className="text-2xl sm:text-4xl md:text-5xl font-black mb-6 sm:mb-8 uppercase tracking-tighter leading-tight">
                            Искате ли да ви изготвим <br className="hidden sm:block" />
                            <span className="text-[#efc802]">оферта по телефона?</span>
                        </h3>
                        <p className="text-slate-400 text-sm sm:text-lg mb-8 sm:mb-12 font-medium max-w-xl mx-auto">
                            Спестете време и получете професионална консултация веднага за всяка точка на България.
                        </p>
                        <a 
                            href="tel:+359892041499" 
                            className="inline-flex items-center justify-center gap-3 sm:gap-4 bg-[#efc802] text-black px-8 py-4 sm:px-12 sm:py-6 rounded-2xl font-black text-lg sm:text-2xl hover:scale-105 transition-all shadow-xl active:scale-95 uppercase tracking-widest"
                        >
                            <Phone className="w-6 h-6 sm:w-8 h-8" />
                            ОБАДЕТЕТЕ НИ СЕ!
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
