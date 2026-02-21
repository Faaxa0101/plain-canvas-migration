import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
    Phone, 
    CheckCircle2, 
    ShieldCheck, 
    Zap, 
    ArrowRight, 
    UserCheck, 
    HardHat, 
    Hammer, 
    Droplets, 
    Award, 
    Clock, 
    Search,
    MessageSquare,
    Construction
} from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            {/* Original Bootstrap Banner Slider - KEPT EXACTLY AS IS */}
            <div className="banner">
                <div id="carouselExampleIndicators" className="carousel slide" data-ride="carousel">
                    <ol className="carousel-indicators">
                        <li data-target="#carouselExampleIndicators" data-slide-to="0" className="active"></li>
                        <li data-target="#carouselExampleIndicators" data-slide-to="1"></li>
                        <li data-target="#carouselExampleIndicators" data-slide-to="2"></li>
                    </ol>
                    <div className="carousel-inner" role="listbox">
                        <div className="carousel-item active">
                            <div className="carousel-caption">
                                <h3>КАЧЕСТВЕН РЕМОНТ<span>НА ПОКРИВИ</span></h3>
                                <p className="text-capitalize mt-3 mb-sm-5 mb-4">IRIS BUILD ENGINEERING - КАЧЕСТВО | ГАРАНЦИЯ</p>
                                <a href="tel:+359892041499">ОБАДИ СЕ СЕГА ><span className="fas fa-long-arrow-alt-down"></span></a>
                            </div>
                        </div>
                        <div className="carousel-item item2">
                            <div className="carousel-caption">
                                <h3>ХИДРОИЗОЛАЦИЯ<span>НА ПОКРИВИ</span></h3>
                                <p className="text-capitalize mt-3 mb-sm-5 mb-4">IRIS BUILD ENGINEERING - КАЧЕСТВО | ГАРАНЦИЯ</p>
                                <a href="tel:+359892041499">ОБАДИ СЕ СЕГА ><span className="fas fa-long-arrow-alt-down"></span></a>
                            </div>
                        </div>
                        <div className="carousel-item item3">
                            <div className="carousel-caption">
                                <h3>ИЗГРАЖДАНЕ НА<span>НОВИ ПОКРИВИ</span></h3>
                                <p className="text-capitalize mt-3 mb-sm-5 mb-4">IRIS BUILD ENGINEERING - КАЧЕСТВО | ГАРАНЦИЯ</p>
                                <a href="tel:+359892041499">ОБАДИ СЕ СЕГА ><span className="fas fa-long-arrow-alt-down"></span></a>
                            </div>
                        </div>
                    </div>
                    <a className="carousel-control-prev" href="#carouselExampleIndicators" role="button" data-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="sr-only">Previous</span>
                    </a>
                    <a className="carousel-control-next" href="#carouselExampleIndicators" role="button" data-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="sr-only">Next</span>
                    </a>
                </div>
            </div>

            {/* Trust Bar - Value Proposition */}
            <div className="bg-slate-50 py-12 border-b border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                        <div className="flex flex-col md:flex-row items-center gap-4 group">
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                                <Award className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-lg">100% Гаранция</h4>
                                <p className="text-slate-500 text-sm">Дългогодишна писмена гаранция за всеки обект.</p>
                            </div>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-4 group">
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                                <Search className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-lg">Безплатен Оглед</h4>
                                <p className="text-slate-500 text-sm">Професионална оценка на място без обвързване.</p>
                            </div>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-4 group">
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-lg">Сертифициран екип</h4>
                                <p className="text-slate-500 text-sm">Опитни майстори с над 15 години стаж.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Core Services Redesign */}
            <section className="py-24 md:py-32">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-blue-600 font-bold tracking-widest text-sm uppercase mb-4 block">Нашите Услуги</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">Професионални решения за вашия покрив</h2>
                        <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Service 1 */}
                        <div className="group relative bg-white border border-slate-100 rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full">
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                <Hammer className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Ремонт на покриви</h3>
                            <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                                Цялостно обновяване на скатни и плоски покриви. Пренареждане на керемиди, смяна на дървена конструкция и премахване на течове с гарантиран резултат.
                            </p>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" /> Пренареждане на керемиди
                                </li>
                                <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" /> Смяна на гнили греди
                                </li>
                                <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" /> Измазване на капаци
                                </li>
                            </ul>
                            <a href="/ceni" className="inline-flex items-center font-bold text-blue-600 hover:text-blue-700 transition-colors">
                                Виж цени <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>

                        {/* Service 2 */}
                        <div className="group relative bg-white border border-slate-100 rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full ring-2 ring-blue-600/5 lg:scale-105 lg:-translate-y-2 z-10">
                            <div className="absolute top-0 right-10 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-bold tracking-widest px-4 py-1.5 rounded-full uppercase">Най-търсено</div>
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                <Droplets className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Хидроизолация</h3>
                            <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                                Професионално полагане на течна и газопламъчна хидроизолация. Идеално решение за блокове, гаражи, тераси и фундаменти с висок клас материали.
                            </p>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" /> Газопламъчно лепене
                                </li>
                                <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" /> Течна хидроизолация
                                </li>
                                <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" /> Изолация на тераси
                                </li>
                            </ul>
                            <a href="/ceni" className="inline-flex items-center font-bold text-blue-600 hover:text-blue-700 transition-colors">
                                Виж цени <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>

                        {/* Service 3 */}
                        <div className="group relative bg-white border border-slate-100 rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full">
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                <Construction className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Нови покриви</h3>
                            <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                                Цялостно проектиране и изграждане на нови покривни конструкции. Работим по ваш проект или предлагаме наше решение с фокус върху здравина и естетика.
                            </p>
                            <ul className="space-y-3 mb-8">
                                <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" /> Нови конструкции
                                </li>
                                <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" /> Дървена ламперия
                                </li>
                                <li className="flex items-center gap-2 text-sm font-medium text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-green-500" /> Монтаж на улуци
                                </li>
                            </ul>
                            <a href="/ceni" className="inline-flex items-center font-bold text-blue-600 hover:text-blue-700 transition-colors">
                                Виж цени <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Us Section */}
            <section className="py-24 bg-slate-900 text-white overflow-hidden relative isolate">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px] opacity-10 -z-10 translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 space-y-8">
                            <h2 className="text-4xl md:text-5xl font-black leading-tight">Защо да изберете ИРИС БИЛД ИНЖЕНЕРИНГ?</h2>
                            <p className="text-slate-400 text-lg">Ние не просто правим покриви, ние градим доверие. Нашата цел е вашият дом да бъде защитен десетилетия напред.</p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8">
                                <div className="space-y-4">
                                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                    <h4 className="text-xl font-bold">Бързина</h4>
                                    <p className="text-slate-500 text-sm">Стриктно спазваме уговорените срокове без компромис с качеството.</p>
                                </div>
                                <div className="space-y-4">
                                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                                        <Zap className="w-6 h-6" />
                                    </div>
                                    <h4 className="text-xl font-bold">Техника</h4>
                                    <p className="text-slate-500 text-sm">Разполагаме със собствено скеле, транспорт и професионални машини.</p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                            <div className="space-y-4 pt-8">
                                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                                    <img src="/images/remont-pokrivi-a2.jpg" alt="Roofing work 1" className="w-full h-full object-cover" />
                                </div>
                                <div className="bg-blue-600 p-8 rounded-3xl text-center">
                                    <div className="text-4xl font-black mb-1">15+</div>
                                    <div className="text-[10px] font-bold tracking-widest uppercase opacity-80">Години опит</div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl text-center">
                                    <div className="text-4xl font-black mb-1">2100+</div>
                                    <div className="text-[10px] font-bold tracking-widest uppercase opacity-80">Обекта</div>
                                </div>
                                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                                    <img src="/images/remont-pokrivi-a26.jpg" alt="Roofing work 2" className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Promotions Grid - CLEANED & POLISHED */}
            <section className="py-24 md:py-32 bg-slate-50">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-blue-600 font-bold tracking-widest text-sm uppercase mb-4 block">Актуални Оферти</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900">Изберете Качеството</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((num) => (
                            <div 
                                key={num} 
                                className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-slate-200 shadow-sm transition-all duration-700 hover:shadow-2xl hover:-translate-y-2"
                            >
                                <img 
                                    src={`/images/discount${num}.jpg`} 
                                    alt="Roofing promotion" 
                                    className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110" 
                                />
                                
                                {/* Clean Hover Effect: Shows only phone */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-8 bg-blue-600/10 backdrop-blur-[2px]">
                                    <a 
                                        href="tel:+359892041499"
                                        className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black text-lg shadow-2xl transform translate-y-10 group-hover:translate-y-0 transition-all duration-500 flex items-center gap-3 border border-slate-100 active:scale-95"
                                    >
                                        <Phone className="w-6 h-6 text-blue-600" />
                                        0892 041 499
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA Section - Conversion Monster */}
            <section className="py-24 relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="relative bg-gradient-to-br from-blue-600 to-indigo-800 rounded-[3rem] p-12 md:p-24 text-center text-white shadow-2xl overflow-hidden">
                        {/* Decorative elements */}
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl translate-x-1/4 translate-y-1/4"></div>
                        
                        <div className="relative z-10 max-w-3xl mx-auto">
                            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-8">Безплатна Консултация</div>
                            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Вашият нов покрив е само на един разговор разстояние</h2>
                            <p className="text-xl text-blue-50 mb-12 font-medium opacity-90">Заявете безплатен оглед още днес и получете най-добрата цена на пазара.</p>
                            
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                                <a 
                                    href="tel:+359892041499" 
                                    className="w-full sm:w-auto flex items-center justify-center gap-4 bg-white text-blue-700 px-12 py-6 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.1)] active:scale-95"
                                >
                                    <Phone className="w-6 h-6" />
                                    0892 041 499
                                </a>
                                <a 
                                    href="/kontakti" 
                                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-transparent text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-white/10 transition-colors border-2 border-white/30 backdrop-blur-sm"
                                >
                                    <MessageSquare className="w-6 h-6 mr-2" />
                                    Пишете ни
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
