import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
    title: "Контакти за ремонт на покриви София, Варна, Бургас - Безплатен оглед",
    description: "Свържете се con нас за безплатен оглед и оферта за ремонт на покриви в София, Варна, Бургас, Пловдив, Благоевград, Шумен и Враца. Работим 24/7.",
    keywords: [
        "ремонт на покриви контакти", 
        "майстор за покриви софия", 
        "ремонт на покриви благоевград", 
        "ремонт на покриви враца"
    ],
};

export default function Contacts() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            {/* Contact Header Section - Increased pt-28 for mobile */}
            <div className="pt-28 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Свържете се con нас</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Ремонт на покриви в цяла България
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Потърсете ни за безплатен оглед в София, Пловдив, Варна, Бургас, Благоевград, Шумен и страната.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-stretch">
                        
                        {/* Contact Info Column */}
                        <div className="lg:col-span-5 space-y-6 sm:space-y-8">
                            <div className="h-full bg-white p-8 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#efc802]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                                
                                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-8 uppercase tracking-tighter">Нашите Контакти</h2>
                                
                                <div className="space-y-8 sm:space-y-10">
                                    <div className="flex items-start gap-4 sm:gap-6">
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-50 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 border border-slate-100 group-hover:bg-[#efc802] transition-colors duration-500">
                                            <Phone className="w-5 h-5 sm:w-6 h-6 text-[#efc802] group-hover:text-black transition-colors" />
                                        </div>
                                        <div className="text-left">
                                            <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Телефон за връзка</p>
                                            <a href="tel:+359892041499" className="text-xl sm:text-2xl font-black text-slate-900 hover:text-[#efc802] transition-colors">0892 041 499</a>
                                            <p className="text-[10px] sm:text-sm text-slate-500 font-medium mt-1">Денонощна линия за аварии</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 sm:gap-6">
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-50 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 border border-slate-100">
                                            <Mail className="w-5 h-5 sm:w-6 h-6 text-[#efc802]" />
                                        </div>
                                        <div className="text-left">
                                            <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Имейл адрес</p>
                                            <a href="mailto:elisacvetkova@abv.bg" className="text-base sm:text-xl font-black text-slate-900 hover:text-[#efc802] transition-colors break-all">elisacvetkova@abv.bg</a>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4 sm:gap-6">
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-slate-50 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 border border-slate-100">
                                            <MapPin className="w-5 h-5 sm:w-6 h-6 text-[#efc802]" />
                                        </div>
                                        <div className="text-left">
                                            <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Район на действие</p>
                                            <p className="text-base sm:text-xl font-black text-slate-900 uppercase">София и цялата страна</p>
                                            <p className="text-[10px] sm:text-sm text-slate-500 font-medium mt-1">Работим във всички населени места</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-slate-100">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="flex items-center gap-2 sm:gap-3">
                                            <Clock className="w-4 h-4 sm:w-5 h-5 text-[#efc802]" />
                                            <span className="text-[10px] sm:text-xs font-black uppercase tracking-tight text-slate-700">24/7 Реакция</span>
                                        </div>
                                        <div className="flex items-center gap-2 sm:gap-3">
                                            <ShieldCheck className="w-4 h-4 sm:w-5 h-5 text-[#efc802]" />
                                            <span className="text-[10px] sm:text-xs font-black uppercase tracking-tight text-slate-700">Гаранция</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Column */}
                        <div className="lg:col-span-7 min-h-[300px] sm:min-h-[500px]">
                            <div className="w-full h-full bg-white rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 sm:border-8 border-white relative group">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500793.338685056!2d24.422323399278245!3d42.71987443489941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40a8fec1c85bf089%3A0xa01269bf4c10!2sBulgaria!5e0!3m2!1sen!2sbg!4v1525273172823" 
                                    width="100%" 
                                    height="100%" 
                                    frameBorder="0" 
                                    style={{ border: 0 }} 
                                    allowFullScreen 
                                    loading="lazy"
                                    title="Ремонт на покриви София и страната"
                                    className="grayscale group-hover:grayscale-0 transition-all duration-700"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="pb-16 sm:pb-24">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-5xl mx-auto bg-slate-900 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-16 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-64 sm:w-80 h-64 sm:h-80 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/4 translate-y-1/4"></div>
                        
                        <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6 sm:mb-8">Спешна нуждa?</span>
                        <h3 className="text-2xl sm:text-4xl md:text-5xl font-black mb-6 sm:mb-8 uppercase tracking-tighter leading-tight">
                            Потърсете ни за <br className="hidden sm:block" />
                            <span className="text-[#efc802]">експресна оферта</span>
                        </h3>
                        <p className="text-slate-400 text-sm sm:text-lg mb-8 sm:mb-12 font-medium max-w-xl mx-auto leading-relaxed">
                            Не губете време в чакане. Обадете се за ремонт на покриви в София, Варна, Бургас, Пловдив и страната.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <a 
                                href="tel:+359892041499" 
                                className="w-full sm:w-auto flex items-center justify-center gap-4 bg-[#efc802] text-black px-8 py-4 sm:px-12 sm:py-6 rounded-xl sm:rounded-2xl font-black text-lg sm:text-2xl hover:scale-105 transition-all shadow-xl active:scale-95"
                            >
                                <Phone className="w-6 h-6 sm:w-8 h-8" />
                                0892 041 499
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
