import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, CheckCircle2, Shield, Zap, ArrowRight, UserCheck, HardHat, Hammer, Droplets } from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="/images/remont-pokrivi-a4.jpg" 
                        alt="Покривни ремонти" 
                        className="w-full h-full object-cover object-center scale-105 blur-[2px] opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-slate-50/90 to-slate-50"></div>
                </div>

                <div className="container relative z-10 mx-auto px-4 md:px-6">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-bold text-xs uppercase tracking-widest mb-8 border border-blue-100 shadow-sm animate-fade-in">
                            <Shield className="w-4 h-4" /> 10 Години Пълна Гаранция
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.05] mb-8">
                            Професионален ремонт на <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">покриви в цялата страна</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
                            Бързо и качествено отстраняване на течове, хидроизолация и изграждане на нови покривни конструкции с доказани материали.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                            <a 
                                href="tel:+359892041499" 
                                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-blue-600 transition-all hover:-translate-y-1 shadow-xl hover:shadow-blue-200 active:scale-95 group"
                            >
                                <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                0892 041 499
                            </a>
                            <a 
                                href="/ceni" 
                                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold text-lg border border-slate-200 hover:bg-slate-50 transition-all shadow-sm"
                            >
                                Вижте цените
                                <ArrowRight className="w-5 h-5" />
                            </a>
                        </div>

                        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
                            <div className="flex items-center gap-2 font-bold text-slate-900">
                                <CheckCircle2 className="w-5 h-5 text-green-500" /> Безплатен оглед
                            </div>
                            <div className="flex items-center gap-2 font-bold text-slate-900">
                                <CheckCircle2 className="w-5 h-5 text-green-500" /> Собствена техника
                            </div>
                            <div className="flex items-center gap-2 font-bold text-slate-900">
                                <CheckCircle2 className="w-5 h-5 text-green-500" /> Коректни цени
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Services */}
            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Какво правим най-добре?</h2>
                        <p className="text-lg text-slate-600 font-medium">Предлагаме пълна гама от покривни услуги, извършени от квалифицирани специалисти с дългогодишен опит.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="group bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100 hover:bg-slate-900 transition-all duration-500 hover:-translate-y-2 cursor-pointer relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Hammer className="w-24 h-24 text-blue-500" />
                            </div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md mb-8 group-hover:bg-blue-600 transition-colors">
                                    <Hammer className="w-8 h-8 text-blue-600 group-hover:text-white" />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-white transition-colors">Ремонт на покриви</h3>
                                <p className="text-slate-600 group-hover:text-slate-400 mb-6 leading-relaxed">Цялостен ремонт на скатни и плоски покриви, пренареждане на керемиди и отстраняване на течове.</p>
                                <div className="flex items-center text-blue-600 font-bold group-hover:text-white">
                                    Научи повече <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </div>

                        <div className="group bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100 hover:bg-slate-900 transition-all duration-500 hover:-translate-y-2 cursor-pointer relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Droplets className="w-24 h-24 text-blue-500" />
                            </div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md mb-8 group-hover:bg-blue-600 transition-colors">
                                    <Droplets className="w-8 h-8 text-blue-600 group-hover:text-white" />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-white transition-colors">Хидроизолация</h3>
                                <p className="text-slate-600 group-hover:text-slate-400 mb-6 leading-relaxed">Професионална хидроизолация с висококачествени материали за гаражи, тераси и жилищни блокове.</p>
                                <div className="flex items-center text-blue-600 font-bold group-hover:text-white">
                                    Научи повече <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </div>

                        <div className="group bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100 hover:bg-slate-900 transition-all duration-500 hover:-translate-y-2 cursor-pointer relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                                <HardHat className="w-24 h-24 text-blue-500" />
                            </div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-md mb-8 group-hover:bg-blue-600 transition-colors">
                                    <HardHat className="w-8 h-8 text-blue-600 group-hover:text-white" />
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-white transition-colors">Нови покриви</h3>
                                <p className="text-slate-600 group-hover:text-slate-400 mb-6 leading-relaxed">Проектиране и изграждане на чисто нови покривни конструкции от нулата с дългогодишна гаранция.</p>
                                <div className="flex items-center text-blue-600 font-bold group-hover:text-white">
                                    Научи повече <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Us / Video Presenter Section */}
            <section className="py-24 bg-slate-50 overflow-hidden">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="flex-1 space-y-8">
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                                Защо да се доверите на <br />
                                <span className="text-blue-600">ИРИС БИЛД ИНЖЕНЕРИНГ?</span>
                            </h2>
                            <div className="space-y-6">
                                <div className="flex gap-5 p-6 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                                        <Zap className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-2">Бърза реакция</h4>
                                        <p className="text-slate-600">Извършваме оглед до 24 часа и стартираме работа в най-кратки срокове.</p>
                                    </div>
                                </div>
                                <div className="flex gap-5 p-6 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center shrink-0">
                                        <Shield className="w-6 h-6 text-indigo-600" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-2">Писмена гаранция</h4>
                                        <p className="text-slate-600">Всички наши услуги са подплатени с договор и официална гаранция от 5 до 15 години.</p>
                                    </div>
                                </div>
                                <div className="flex gap-5 p-6 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                                    <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center shrink-0">
                                        <UserCheck className="w-6 h-6 text-green-600" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-2">Опитни бригади</h4>
                                        <p className="text-slate-600">Нашите майстори са с над 15 години стаж в специализираното строителство.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 w-full max-w-2xl">
                            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl bg-white p-3 border border-slate-200 aspect-video">
                                <iframe
                                    className="absolute inset-3 rounded-2xl w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)]"
                                    src="https://www.youtube.com/embed/JHNVnhxN_Ds?si=w7n6I3_1jF9djfg7"
                                    title="Ремонт на покриви Видео"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                            <div className="mt-8 flex items-center justify-center gap-4 text-slate-500 font-bold">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                                            <img src={`https://picsum.photos/seed/${i}/100/100`} alt="Клиент" />
                                        </div>
                                    ))}
                                </div>
                                <span>Над 3400+ доволни клиенти</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Statistics */}
            <section className="py-24 bg-slate-900 text-white relative isolate">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                        <div className="space-y-2">
                            <span className="text-6xl font-black text-blue-500">850+</span>
                            <p className="text-slate-400 font-bold tracking-widest text-sm uppercase">Нови Покриви</p>
                        </div>
                        <div className="space-y-2">
                            <span className="text-6xl font-black text-blue-500">1200+</span>
                            <p className="text-slate-400 font-bold tracking-widest text-sm uppercase">Хидроизолации</p>
                        </div>
                        <div className="space-y-2">
                            <span className="text-6xl font-black text-blue-500">2100+</span>
                            <p className="text-slate-400 font-bold tracking-widest text-sm uppercase">Ремонти</p>
                        </div>
                        <div className="space-y-2">
                            <span className="text-6xl font-black text-blue-500">15г.</span>
                            <p className="text-slate-400 font-bold tracking-widest text-sm uppercase">Опит</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Promotions Grid */}
            <section className="py-24 sm:py-32 bg-slate-50">
                <div className="container max-w-7xl mx-auto px-6 sm:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-red-50 text-red-600 font-semibold mb-6">
                            <Zap className="w-4 h-4" /> Експресни Оферти
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
                            Изберете качеството
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {[1, 2, 3, 4].map((num) => (
                            <a 
                                href="tel:+359892041499" 
                                key={num} 
                                className="group relative rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 block aspect-[4/5] bg-slate-200"
                            >
                                <img 
                                    src={`/images/discount${num}.jpg`} 
                                    alt="Промоция" 
                                    className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000" 
                                />
                                
                                {/* Hover Effect: Only Phone Number */}
                                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6 backdrop-blur-[2px]">
                                    <div className="bg-white text-slate-900 px-6 py-4 rounded-2xl font-black text-lg shadow-2xl transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 flex items-center gap-3">
                                        <Phone className="w-5 h-5 text-blue-600" />
                                        0892 041 499
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3rem] p-10 md:p-20 text-center text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
                        
                        <div className="relative z-10 max-w-3xl mx-auto">
                            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Имате нужда от безплатен оглед и оферта?</h2>
                            <p className="text-xl text-blue-50 mb-12 font-medium">Нашите експерти ще Ви посетят на място и ще Ви дадат най-добрата цена за Вашия проект, без обвързване.</p>
                            
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                                <a 
                                    href="tel:+359892041499" 
                                    className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-blue-600 px-12 py-6 rounded-2xl font-black text-xl hover:scale-105 transition-transform shadow-xl active:scale-95"
                                >
                                    <Phone className="w-6 h-6" />
                                    ОБАДИ СЕ СЕГА
                                </a>
                                <a 
                                    href="/kontakti" 
                                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-500 text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-blue-400 transition-colors border border-blue-400"
                                >
                                    Запитване по имейл
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
