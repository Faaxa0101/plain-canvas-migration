import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "За Нас - ИРИС БИЛД ИНЖЕНЕРИНГ",
    description: "Научете повече за нашия екип от професионални майстори за ремонт на покриви. Над 15 години опит и над 2100 завършени обекта в цяла България.",
};

export default function Remont() {
    return (
        <>
            <Header />
            <div className="inner-banner"></div>
            <section className="about-top py-24 bg-white">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-black text-slate-900 text-center uppercase tracking-tighter mb-16">ПОВЕЧЕ ЗА <br className="hidden md:block" /> ИРИС БИЛД ИНЖЕНЕРИНГ</h1>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter border-l-8 border-[#ecc805] pl-6">ПРОФЕСИОНАЛНА КОМПАНИЯ ЗА РЕМОНТ НА ПОКРИВИ</h2>
                            <p className="text-slate-600 text-lg font-medium leading-relaxed">Ние сме специализирана строителна фирма с фокус върху изграждането, ремонта и хидроизолацията на покривни конструкции. Разполагаме с екипи от доказани майстори, които използват най-висококачествените материали на пазара.</p>
                            <p className="text-slate-600 text-lg font-medium leading-relaxed">Всеки проект за нас е мисия за сигурност. Доверете се на професионалистите с доказан опит!</p>
                            <div className="pt-4">
                                <a href="tel:+359892041499" className="inline-flex items-center gap-4 bg-[#ecc805] text-black px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-xl">
                                    ОБАДЕТЕ НИ СЕ СЕГА
                                </a>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl">
                                <img src="/images/logo.jpg" alt="Ирис Билд Инженеринг - Вашето доверие" className="w-full h-full object-contain" />
                            </div>
                            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl mt-8">
                                <img src="/images/remont-pokrivi-a2.jpg" alt="Работа по ремонт на покрив" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}
