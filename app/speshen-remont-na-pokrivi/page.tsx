import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Phone, Zap, ShieldCheck, Clock, MapPin, ArrowRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Спешен ремонт на покриви | България | Ирис Билд',
    description: 'Спешен ремонт на покриви 24/7 в цяла България. Реакция до 90 минути. Аварии след буря, градушка, теч. Безплатна диагностика. Обадете се сега: 0892 041 499.',
    keywords: ['спешен ремонт на покриви', 'авариен ремонт покрив', 'спешен покрив 24/7', 'теч от покрив спешно', 'авариен покривен ремонт българия'],
    alternates: {
        canonical: 'https://pokrivniteremonti.com/speshen-remont-na-pokrivi',
    },
    openGraph: {
        title: 'Спешен ремонт на покриви | България | Ирис Билд',
        description: 'Спешен ремонт на покриви 24/7 в цяла България. Реакция до 90 минути. Аварии след буря, градушка, теч. Безплатна диагностика.',
        url: 'https://pokrivniteremonti.com/speshen-remont-na-pokrivi',
        siteName: 'Покривни Ремонти | ИРИС БИЛД',
        locale: 'bg_BG',
        type: 'website',
        images: [{ url: 'https://pokrivniteremonti.com/og-image.jpg', width: 1200, height: 630, alt: 'Спешен ремонт на покриви ИРИС БИЛД' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Спешен ремонт на покриви 24/7 | ИРИС БИЛД',
        description: 'Реакция до 90 минути. Аварии след буря, градушка, теч. Безплатна диагностика.',
        images: ['https://pokrivniteremonti.com/og-image.jpg'],
    },
};

const CITIES = [
    { slug: 'софия', name: 'София' },
    { slug: 'пловдив', name: 'Пловдив' },
    { slug: 'варна', name: 'Варна' },
    { slug: 'бургас', name: 'Бургас' },
    { slug: 'русе', name: 'Русе' },
    { slug: 'стара-загора', name: 'Стара Загора' },
    { slug: 'плевен', name: 'Плевен' },
    { slug: 'сливен', name: 'Сливен' },
    { slug: 'добрич', name: 'Добрич' },
    { slug: 'шумен', name: 'Шумен' },
    { slug: 'перник', name: 'Перник' },
    { slug: 'хасково', name: 'Хасково' },
    { slug: 'ямбол', name: 'Ямбол' },
    { slug: 'пазарджик', name: 'Пазарджик' },
    { slug: 'благоевград', name: 'Благоевград' },
    { slug: 'велико-търново', name: 'Велико Търново' },
    { slug: 'враца', name: 'Враца' },
    { slug: 'габрово', name: 'Габрово' },
    { slug: 'видин', name: 'Видин' },
    { slug: 'монтана', name: 'Монтана' },
    { slug: 'кюстендил', name: 'Кюстендил' },
    { slug: 'кърджали', name: 'Кърджали' },
    { slug: 'ловеч', name: 'Ловеч' },
    { slug: 'силистра', name: 'Силистра' },
    { slug: 'разград', name: 'Разград' },
    { slug: 'смолян', name: 'Смолян' },
    { slug: 'търговище', name: 'Търговище' },
    { slug: 'дупница', name: 'Дупница' },
    { slug: 'казанлък', name: 'Казанлък' },
    { slug: 'асеновград', name: 'Асеновград' },
    { slug: 'димитровград', name: 'Димитровград' },
    { slug: 'сандански', name: 'Сандански' },
    { slug: 'самоков', name: 'Самоков' },
    { slug: 'лом', name: 'Лом' },
    { slug: 'свищов', name: 'Свищов' },
    { slug: 'троян', name: 'Троян' },
    { slug: 'велинград', name: 'Велинград' },
    { slug: 'ботевград', name: 'Ботевград' },
    { slug: 'гоце-делчев', name: 'Гоце Делчев' },
    { slug: 'пещера', name: 'Пещера' },
    { slug: 'карлово', name: 'Карлово' },
    { slug: 'свиленград', name: 'Свиленград' },
    { slug: 'панагюрище', name: 'Панагюрище' },
    { slug: 'чирпан', name: 'Чирпан' },
    { slug: 'попово', name: 'Попово' },
    { slug: 'раковски', name: 'Раковски' },
    { slug: 'радомир', name: 'Радомир' },
    { slug: 'първомай', name: 'Първомай' },
    { slug: 'берковица', name: 'Берковица' },
    { slug: 'раднево', name: 'Раднево' },
    { slug: 'поморие', name: 'Поморие' },
    { slug: 'провадия', name: 'Провадия' },
    { slug: 'нови-пазар', name: 'Нови Пазар' },
    { slug: 'червен-бряг', name: 'Червен Бряг' },
    { slug: 'козлодуй', name: 'Козлодуй' },
    { slug: 'севлиево', name: 'Севлиево' },
    { slug: 'мездра', name: 'Мездра' },
    { slug: 'ихтиман', name: 'Ихтиман' },
    { slug: 'омуртаг', name: 'Омуртаг' },
    { slug: 'симитли', name: 'Симитли' },
    { slug: 'септември', name: 'Септември' },
    { slug: 'сопот', name: 'Сопот' },
    { slug: 'кричим', name: 'Кричим' },
    { slug: 'белослав', name: 'Белослав' },
    { slug: 'девня', name: 'Девня' },
    { slug: 'божурище', name: 'Божурище' },
    { slug: 'костинброд', name: 'Костинброд' },
    { slug: 'елин-пелин', name: 'Елин Пелин' },
];

export default function SpeshenRemontPage() {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            {/* Hero */}
            <div className="pt-28 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[80px]"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-red-500/20 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase text-red-400 mb-6">
                        <Zap className="w-3 h-3" /> Реакция до 90 минути
                    </span>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6 leading-tight">
                        Спешен Ремонт<br />
                        <span className="text-[#efc802]">на Покриви</span>
                    </h1>
                    <p className="text-slate-300 text-lg sm:text-xl font-medium max-w-2xl mx-auto leading-relaxed mb-10">
                        Аварийна реакция 24/7 в цяла България. Бури, градушки, течове — пристигаме до 90 минути. Безплатна диагностика на място.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="tel:+359892041499" className="inline-flex items-center justify-center gap-3 bg-red-500 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-2xl shadow-red-500/30">
                            <Phone className="w-6 h-6" /> 0892 041 499
                        </a>
                        <Link href="/kontakti" className="inline-flex items-center justify-center gap-3 bg-[#efc802] text-black px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all">
                            БЕЗПЛАТЕН ОГЛЕД <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Emergency signals */}
            <section className="py-16 bg-red-50 border-y border-red-100">
                <div className="container mx-auto px-4">
                    <p className="text-center text-xs font-black uppercase tracking-widest text-red-500 mb-8">Обадете се ВЕДНАГА ако имате:</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {[
                            'Активно капене при дъжд',
                            'Откъсната ламарина или керемиди',
                            'Пропадащ таван или мазилка',
                            'Теч върху ел. инсталация',
                        ].map((item) => (
                            <div key={item} className="flex items-center gap-3 bg-white rounded-2xl p-4 shadow-sm border border-red-100">
                                <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                                <span className="text-sm font-black text-slate-800">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why us */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#efc802]">Защо Ирис Билд</span>
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mt-2">Аварийна Реакция без Компромиси</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[
                            { icon: Zap, title: 'До 90 мин. реакция', desc: 'Мобилни екипи 24/7 в София, Пловдив, Варна, Бургас и цяла България.' },
                            { icon: ShieldCheck, title: '15г. Писмена Гаранция', desc: 'Всеки аварийен ремонт е с писмена гаранция и технически доклад за застрахователя.' },
                            { icon: Clock, title: '365 дни в годината', desc: 'Работим в събота, неделя, официални празници и нощни часове без допълнителна такса.' },
                        ].map(({ icon: Icon, title, desc }) => (
                            <div key={title} className="bg-slate-50 rounded-[2rem] p-10 text-center border border-slate-100">
                                <div className="w-14 h-14 bg-[#efc802] rounded-2xl flex items-center justify-center mx-auto mb-6">
                                    <Icon className="w-7 h-7 text-black" />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-3">{title}</h3>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What we fix */}
            <section className="py-20 bg-slate-900">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#efc802]">Видове аварии</span>
                        <h2 className="text-4xl font-black text-white uppercase tracking-tighter mt-2">Какво Отстраняваме при Спешен Ремонт</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {[
                            { title: 'Щети след буря', desc: 'Откъснати керемиди, надигнати ламарини, паднали комини. Аварийно брезентиране и трайно запечатване.' },
                            { title: 'Щети след градушка', desc: 'Точкови пробиви по цялата покривна площ. Термографска диагностика за невидими микропукнатини.' },
                            { title: 'Активен теч', desc: 'Локализиране с термокамера и незабавно запечатване. Работим дори при активен валеж с аварийни ленти.' },
                            { title: 'Пропаднал покрив', desc: 'Структурна оценка и спешно укрепване. Евакуационна консултация при риск за хора.' },
                            { title: 'Теч около комин', desc: 'Тенекеджийски детайли около комини и вентилационни изходи — най-честата причина за локализирани аварии.' },
                            { title: 'Зимни повреди', desc: 'Пробиви от замръзване, ледени тапи в улуците, повреди от снежно натоварване.' },
                        ].map(({ title, desc }) => (
                            <div key={title} className="bg-white/5 rounded-[2rem] p-8 border border-white/10 hover:border-[#efc802]/50 transition-all">
                                <CheckCircle2 className="w-8 h-8 text-[#efc802] mb-4" />
                                <h3 className="text-lg font-black text-white uppercase tracking-tighter mb-3">{title}</h3>
                                <p className="text-slate-400 text-sm font-medium leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Cities grid */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#efc802]">Покриваме цяла България</span>
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mt-2">Спешен Ремонт по Градове</h2>
                        <p className="text-slate-500 text-lg font-medium mt-4 max-w-xl mx-auto">
                            Изберете Вашия град за информация за времето на реакция и специфичните условия.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
                        {CITIES.map(({ slug, name }) => (
                            <Link
                                key={slug}
                                href={`/speshen-remont-na-pokrivi/${slug}`}
                                className="group flex items-center gap-3 bg-slate-50 hover:bg-[#efc802] rounded-2xl p-4 border border-slate-100 hover:border-[#efc802] transition-all duration-300"
                            >
                                <MapPin className="w-4 h-4 text-[#efc802] group-hover:text-black shrink-0 transition-colors" />
                                <span className="text-sm font-black text-slate-800 group-hover:text-black uppercase tracking-tight">{name}</span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="text-center mb-16">
                        <span className="text-[10px] font-black uppercase tracking-widest text-[#efc802]">Как работим</span>
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mt-2">От Обаждането до Ремонта</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: '01', title: 'Обаждате се', desc: 'Дежурен инженер приема обаждането 24/7 и прави бърза телефонна диагностика.' },
                            { step: '02', title: 'Изпращаме екип', desc: 'Мобилният екип тръгва незабавно с пълно аварийно оборудване и материали.' },
                            { step: '03', title: 'Диагностика', desc: 'Термокамера и визуална инспекция. Локализираме повредата точно преди да разкриваме.' },
                            { step: '04', title: 'Ремонт + Доклад', desc: 'Запечатваме аварията, издаваме технически доклад и гаранция на място.' },
                        ].map(({ step, title, desc }) => (
                            <div key={step} className="text-center">
                                <div className="w-16 h-16 bg-[#efc802] rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl font-black text-black">{step}</div>
                                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter mb-3">{title}</h3>
                                <p className="text-slate-500 text-sm font-medium leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-slate-900">
                <div className="container mx-auto px-4 text-center max-w-3xl">
                    <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-6">Имате Авария Сега?</h2>
                    <p className="text-slate-400 text-lg font-medium mb-10 leading-relaxed">
                        Не чакайте. Всеки час с активен теч удвоява щетите. Нашата аварийна линия работи 24/7, 365 дни в годината.
                    </p>
                    <a href="tel:+359892041499" className="inline-flex items-center justify-center gap-4 bg-red-500 text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-red-600 transition-all shadow-2xl shadow-red-500/30">
                        <Phone className="w-7 h-7" /> 0892 041 499
                    </a>
                    <p className="text-slate-500 text-xs font-black uppercase tracking-widest mt-6">Безплатна консултация · Реакция до 90 мин · 24/7</p>
                </div>
            </section>

            <Footer />
        </div>
    );
}
