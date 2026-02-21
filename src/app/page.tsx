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

            {/* banner - RESTORED ORIGINAL SLIDER (UNTOUCHED) */}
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
                                <a href="tel:+359892041499">ОБАДИ СЕ СЕГА &gt;<span className="fas fa-long-arrow-alt-down"></span></a>
                            </div>
                        </div>
                        <div className="carousel-item item2">
                            <div className="carousel-caption">
                                <h3>ХИДРОИЗОЛАЦИЯ<span>НА ПОКРИВИ</span></h3>
                                <p className="text-capitalize mt-3 mb-sm-5 mb-4">IRIS BUILD ENGINEERING - КАЧЕСТВО | ГАРАНЦИЯ</p>
                                <a href="tel:+359892041499">ОБАДИ СЕ СЕГА &gt;<span className="fas fa-long-arrow-alt-down"></span></a>
                            </div>
                        </div>
                        <div className="carousel-item item3">
                            <div className="carousel-caption">
                                <h3>ИЗГРАЖДАНЕ НА<span>НОВИ ПОКРИВИ</span></h3>
                                <p className="text-capitalize mt-3 mb-sm-5 mb-4">IRIS BUILD ENGINEERING - КАЧЕСТВО | ГАРАНЦИЯ</p>
                                <a href="tel:+359892041499">ОБАДИ СЕ СЕГА &gt;<span className="fas fa-long-arrow-alt-down"></span></a>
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
            {/* //banner */}

            {/* Trust Bar - High Conversion Entry */}
            <div className="bg-slate-50 py-12 border-b border-slate-100 relative z-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                        <div className="flex flex-col md:flex-row items-center gap-5 group">
                            <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <ShieldCheck className="w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-xl">100% Писмена Гаранция</h4>
                                <p className="text-slate-500 text-sm font-medium">Сигурност за вашия дом до 15 години.</p>
                            </div>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-5 group">
                            <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <Clock className="w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-xl">Експресен Оглед</h4>
                                <p className="text-slate-500 text-sm font-medium">До 24 часа след вашето обаждане.</p>
                            </div>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-5 group">
                            <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <Award className="w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-xl">Най-добра Цена</h4>
                                <p className="text-slate-500 text-sm font-medium">Оптимално съотношение качество-цена.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Services Redesign - Converting Monster Section */}
            <section className="py-24 md:py-32 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-4xl mx-auto mb-20">
                        <span className="text-blue-600 font-black tracking-widest text-xs uppercase mb-4 block">Професионални Услуги</span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-[1.1]">Експертни решения за всеки тип покрив</h2>
                        <div className="w-24 h-2 bg-blue-600 mx-auto rounded-full mb-8"></div>
                        <p className="text-slate-600 text-lg md:text-xl font-medium max-w-2xl mx-auto">
                            Доверете се на над 15 години опит в покривните ремонти и хидроизолацията.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Service 1 */}
                        <div className="group bg-slate-50 rounded-[3rem] p-10 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-slate-100 flex flex-col">
                            <div className="w-20 h-20 bg-white text-blue-600 rounded-3xl flex items-center justify-center mb-10 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                <Hammer className="w-10 h-10" />
                            </div>
                            <h3 className="text-3xl font-black text-slate-900 mb-6">Ремонт на Покриви</h3>
                            <ul className="space-y-4 mb-10 flex-grow">
                                <li className="flex items-start gap-3 text-slate-700 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" /> 
                                    <span>Пренареждане на керемиди</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" /> 
                                    <span>Смяна на дървена конструкция</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" /> 
                                    <span>Измазване на капаци и комини</span>
                                </li>
                            </ul>
                            <a href="/ceni" className="inline-flex items-center text-xl font-black text-blue-600 group-hover:text-blue-700">
                                Цени за ремонт <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </a>
                        </div>

                        {/* Service 2 - Highlighted */}
                        <div className="group bg-slate-900 rounded-[3rem] p-10 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 flex flex-col relative overflow-hidden">
                            <div className="absolute top-0 right-12 -translate-y-1/2 bg-blue-600 text-white text-[10px] font-black tracking-widest px-6 py-2 rounded-full uppercase z-10">Препоръчано</div>
                            <div className="w-20 h-20 bg-white/10 text-blue-400 rounded-3xl flex items-center justify-center mb-10 backdrop-blur-md group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                <Droplets className="w-10 h-10" />
                            </div>
                            <h3 className="text-3xl font-black text-white mb-6">Хидроизолация</h3>
                            <ul className="space-y-4 mb-10 flex-grow">
                                <li className="flex items-start gap-3 text-slate-300 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" /> 
                                    <span>Газопламъчно лепене (воалит)</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-300 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" /> 
                                    <span>Течна хидроизолация</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-300 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" /> 
                                    <span>Изолация на тераси и гаражи</span>
                                </li>
                            </ul>
                            <a href="/ceni" className="inline-flex items-center text-xl font-black text-white hover:text-blue-400 transition-colors">
                                Цени за изолация <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </a>
                        </div>

                        {/* Service 3 */}
                        <div className="group bg-slate-50 rounded-[3rem] p-10 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-slate-100 flex flex-col">
                            <div className="w-20 h-20 bg-white text-blue-600 rounded-3xl flex items-center justify-center mb-10 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                                <Construction className="w-10 h-10" />
                            </div>
                            <h3 className="text-3xl font-black text-slate-900 mb-6">Нови Покриви</h3>
                            <ul className="space-y-4 mb-10 flex-grow">
                                <li className="flex items-start gap-3 text-slate-700 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" /> 
                                    <span>Проектиране на конструкция</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" /> 
                                    <span>Монтаж на метални керемиди</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" /> 
                                    <span>Улуци и тенекеджийски услуги</span>
                                </li>
                            </ul>
                            <a href="/ceni" className="inline-flex items-center text-xl font-black text-blue-600 group-hover:text-blue-700">
                                Цени за изграждане <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Authority Section - Why Us */}
            <section className="py-24 bg-slate-900 text-white relative isolate overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600 rounded-full blur-[150px] opacity-10 -z-10 translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <div className="lg:w-1/2 space-y-10">
                            <h2 className="text-4xl md:text-6xl font-black leading-tight">Защо стотици клиенти ни се довериха?</h2>
                            <p className="text-slate-400 text-xl font-medium">Ние не просто правим покриви, ние осигуряваме спокойствието на вашето семейство чрез безкомпромисно качество.</p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 pt-8">
                                <div className="space-y-4">
                                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.4)]">
                                        <Zap className="w-8 h-8" />
                                    </div>
                                    <h4 className="text-2xl font-black">Собствена Техника</h4>
                                    <p className="text-slate-500 text-base leading-relaxed">Разполагаме със собствено скеле, транспорт и най-модерните професионални инструменти.</p>
                                </div>
                                <div className="space-y-4">
                                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.4)]">
                                        <UserCheck className="w-8 h-8" />
                                    </div>
                                    <h4 className="text-2xl font-black">Опитен Екип</h4>
                                    <p className="text-slate-500 text-base leading-relaxed">Нашите майстори са с над 15 години стаж и са специализирани в различни покривни системи.</p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/2 grid grid-cols-2 gap-6 relative">
                            <div className="space-y-6 pt-12">
                                <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/5">
                                    <img src="/images/remont-pokrivi-a2.jpg" alt="Roofing Expertise" className="w-full h-full object-cover" />
                                </div>
                                <div className="bg-blue-600 p-10 rounded-[2.5rem] text-center shadow-2xl">
                                    <div className="text-5xl font-black mb-2">15+</div>
                                    <div className="text-xs font-black tracking-widest uppercase opacity-80">Години Опит</div>
                                </div>
                            </div>
                            <div className="space-y-6">
                                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-10 rounded-[2.5rem] text-center shadow-2xl">
                                    <div className="text-5xl font-black mb-2">2100+</div>
                                    <div className="text-xs font-black tracking-widest uppercase opacity-80">Обекта</div>
                                </div>
                                <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/5">
                                    <img src="/images/remont-pokrivi-a26.jpg" alt="Quality Work" className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Promotion Cards - CLEAN & INTERACTIVE */}
            <section className="py-24 md:py-32 bg-slate-50">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-blue-600 font-black tracking-widest text-xs uppercase mb-4 block">Нашите Предложения</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900">Изберете Качеството</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[1, 2, 3, 4].map((num) => (
                            <div 
                                key={num} 
                                className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-slate-200 shadow-sm transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
                            >
                                <img 
                                    src={`/images/discount${num}.jpg`} 
                                    alt="Roofing Promotion" 
                                    className="absolute inset-0 w-full h-full object-cover" 
                                />
                                
                                {/* Hover Only - Phone Card */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-8 bg-blue-600/10 backdrop-blur-[1px]">
                                    <a 
                                        href="tel:+359892041499"
                                        className="bg-white text-slate-900 px-8 py-5 rounded-2xl font-black text-xl shadow-2xl transform translate-y-12 group-hover:translate-y-0 transition-all duration-500 flex items-center gap-4 border border-slate-100 active:scale-95"
                                    >
                                        <Phone className="w-7 h-7 text-blue-600" />
                                        0892 041 499
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final Conversion Monster CTA */}
            <section className="py-24 md:py-32 relative overflow-hidden bg-white">
                <div className="container mx-auto px-4">
                    <div className="relative bg-gradient-to-br from-blue-600 to-indigo-900 rounded-[4rem] p-12 md:p-24 text-center text-white shadow-[0_30px_60px_-15px_rgba(37,99,235,0.4)] overflow-hidden">
                        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400/20 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4"></div>
                        
                        <div className="relative z-10 max-w-4xl mx-auto">
                            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-6 py-2 rounded-full text-xs font-black tracking-widest uppercase mb-10">Безплатна Консултация и Оферта</div>
                            <h2 className="text-4xl md:text-7xl font-black mb-10 leading-[1.1]">Вашият нов покрив започва с един разговор</h2>
                            <p className="text-xl md:text-2xl text-blue-50 mb-16 font-medium opacity-90 max-w-2xl mx-auto">
                                Не чакайте следващия дъжд. Обадете ни се сега за безплатен оглед и професионално мнение.
                            </p>
                            
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                                <a 
                                    href="tel:+359892041499" 
                                    className="w-full sm:w-auto flex items-center justify-center gap-4 bg-white text-blue-700 px-14 py-7 rounded-[2rem] font-black text-2xl hover:scale-105 transition-all shadow-2xl active:scale-95"
                                >
                                    <Phone className="w-8 h-8" />
                                    0892 041 499
                                </a>
                                <a 
                                    href="/kontakti" 
                                    className="w-full sm:w-auto flex items-center justify-center gap-4 bg-white/10 text-white px-14 py-7 rounded-[2rem] font-black text-2xl hover:bg-white/20 transition-all border-2 border-white/30 backdrop-blur-sm"
                                >
                                    <MessageSquare className="w-8 h-8" />
                                    Пишете ни
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SEO Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "RoofingContractor",
                        "name": "ИРИС БИЛД ИНЖЕНЕРИНГ - Ремонт на Покриви",
                        "image": "https://www.pokrivni-remonti.com/images/logo.jpg",
                        "telephone": "+359892041499",
                        "address": {
                            "@type": "PostalAddress",
                            "addressLocality": "София",
                            "addressCountry": "BG"
                        },
                        "areaServed": ["София", "Пловдив", "Бургас", "Варна", "Стара Загора", "Благоевград", "цяла България"],
                        "description": "Професионални услуги за ремонт на покриви, хидроизолация и изграждане на нови покриви в цяла България с писмена гаранция."
                    })
                }}
            />

            <Footer />
        </div>
    );
}
