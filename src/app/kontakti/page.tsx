import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Контакти - Денонощен Ремонт на Покриви",
    description: "Свържете се с Ирис Билд Инженеринг за безплатен оглед и оферта за вашия покрив. Обслужваме София и цялата страна денонощно.",
};

export default function Contacts() {
    return (
        <>
            <Header />
            <div className="inner-banner"></div>
            <section className="contact py-24 bg-slate-50">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-black text-slate-900 text-center uppercase tracking-tighter mb-12">СВЪРЖЕТЕ СЕ С НАС</h1>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="contact_left rounded-[2.5rem] overflow-hidden shadow-2xl h-[400px] lg:h-full border-4 border-white">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500793.338685056!2d24.422323399278245!3d42.71987443489941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40a8fec1c85bf089%3A0xa01269bf4c10!2sBulgaria!5e0!3m2!1sen!2sbg!4v1525273172823" width="100%" height="100%" frameBorder="0" style={{ border: 0 }} allowFullScreen title="Карта на покритие на Ирис Билд"></iframe>
                        </div>
                        <div className="contact_right bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100">
                            <h2 className="text-3xl font-black mb-6 uppercase tracking-tighter text-[#efc802]">ПОКРИВНИ РЕМОНТИ</h2>
                            <p className="text-slate-600 font-medium leading-relaxed mb-8">Ние от ИРИС БИЛД ИНЖЕНЕРИНГ даваме пълна гаранция за всеки ремонт, който реализираме. Гарантираме безкомпромисно качество и устойчивост на ремонта на вашия покрив в София и страната.</p>
                            <div className="space-y-6">
                                <a href="tel:+359892041499" className="flex flex-col items-center justify-center p-8 bg-slate-900 rounded-3xl group transition-all hover:scale-105 active:scale-95">
                                    <span className="text-[#efc802] font-black tracking-widest text-xs uppercase mb-2">Обадете ни се сега</span>
                                    <span className="text-white text-3xl font-black">0892 041 499</span>
                                </a>
                                <div className="text-center pt-4">
                                    <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">Нашият имейл</p>
                                    <a href="mailto:elisacvetkova@abv.bg" className="text-slate-900 text-lg font-black hover:text-[#efc802] transition-colors">elisacvetkova@abv.bg</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}
