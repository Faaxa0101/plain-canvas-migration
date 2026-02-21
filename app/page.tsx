import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
    Phone, 
    CheckCircle2, 
    ShieldCheck, 
    Zap, 
    ArrowRight, 
    UserCheck, 
    Award, 
    Clock, 
    MessageSquare,
    Construction,
    Hammer,
    Droplets
} from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            {/* banner - STRICTLY PRESERVED ORIGINAL BOOTSTRAP SLIDER */}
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

            {/* Trust Bar */}
            <div className="bg-slate-50 py-12 border-b border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="flex items-center gap-5 justify-center md:justify-start">
                            <div className="w-16 h-16 rounded-2xl bg-[#ecc805] text-black flex items-center justify-center shadow-lg shrink-0">
                                <ShieldCheck className="w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-lg uppercase tracking-tight">100% Писмена Гаранция</h4>
                                <p className="text-slate-500 text-sm font-medium">Пълна сигурност до 15 години.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-5 justify-center md:justify-start">
                            <div className="w-16 h-16 rounded-2xl bg-[#ecc805] text-black flex items-center justify-center shadow-lg shrink-0">
                                <Clock className="w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-lg uppercase tracking-tight">Експресен Оглед</h4>
                                <p className="text-slate-500 text-sm font-medium">Реакция до 24 часа след обаждане.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-5 justify-center md:justify-start">
                            <div className="w-16 h-16 rounded-2xl bg-[#ecc805] text-black flex items-center justify-center shadow-lg shrink-0">
                                <Award className="w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-lg uppercase tracking-tight">Най-добра Цена</h4>
                                <p className="text-slate-500 text-sm font-medium">Директни цени от изпълнител.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Redesigned content for high conversion */}
            <section className="py-24 md:py-32 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[#ecc805] font-black tracking-widest text-xs uppercase mb-4 block">Нашите Услуги</span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-none tracking-tighter uppercase">Професионални решения</h2>
                        <div className="w-20 h-2 bg-[#ecc805] mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="group bg-slate-50 rounded-[2.5rem] p-10 transition-all duration-500 hover:bg-white hover:shadow-2xl border border-transparent hover:border-slate-100 flex flex-col">
                            <div className="w-20 h-20 bg-white text-[#ecc805] rounded-3xl flex items-center justify-center mb-10 shadow-sm group-hover:bg-[#ecc805] group-hover:text-black transition-all">
                                <Hammer className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase">Ремонт</h3>
                            <p className="text-slate-600 font-medium mb-10">Професионално пренареждане на керемиди и ремонт на скатни покриви.</p>
                            <a href="/ceni" className="mt-auto inline-flex items-center text-lg font-black text-[#ecc805] group-hover:translate-x-2 transition-transform">
                                Виж Цени <ArrowRight className="ml-3 w-6 h-6" />
                            </a>
                        </div>
                        <div className="group bg-slate-900 text-white rounded-[2.5rem] p-10 shadow-2xl flex flex-col">
                            <div className="w-20 h-20 bg-white/10 text-[#ecc805] rounded-3xl flex items-center justify-center mb-10 shadow-sm group-hover:bg-[#ecc805] group-hover:text-black transition-all">
                                <Droplets className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-black text-white mb-4 uppercase">Хидроизолация</h3>
                            <p className="text-slate-300 font-medium mb-10">Трайно решение за плоски покриви, тераси и основи.</p>
                            <a href="/ceni" className="mt-auto inline-flex items-center text-lg font-black text-white hover:text-[#ecc805] transition-colors">
                                Виж Цени <ArrowRight className="ml-3 w-6 h-6" />
                            </a>
                        </div>
                        <div className="group bg-slate-50 rounded-[2.5rem] p-10 transition-all duration-500 hover:bg-white hover:shadow-2xl border border-transparent hover:border-slate-100 flex flex-col">
                            <div className="w-20 h-20 bg-white text-[#ecc805] rounded-3xl flex items-center justify-center mb-10 shadow-sm group-hover:bg-[#ecc805] group-hover:text-black transition-all">
                                <Construction className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 mb-4 uppercase">Изграждане</h3>
                            <p className="text-slate-600 font-medium mb-10">Проектиране и направа на изцяло нови покривни конструкции.</p>
                            <a href="/ceni" className="mt-auto inline-flex items-center text-lg font-black text-[#ecc805] group-hover:translate-x-2 transition-transform">
                                Виж Цени <ArrowRight className="ml-3 w-6 h-6" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Нашите Промоции</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((num) => (
                            <div key={num} className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-sm transition-all duration-500 hover:shadow-2xl">
                                <img src={`/images/discount${num}.jpg`} alt="Promo" className="absolute inset-0 w-full h-full object-cover" />
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center p-6 backdrop-blur-[2px]">
                                    <a href="tel:+359892041499" className="bg-[#ecc805] text-black px-6 py-4 rounded-xl font-black text-lg shadow-2xl flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                        <Phone className="w-6 h-6" />
                                        0892 041 499
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-slate-900 text-white text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[#ecc805]/5 pointer-events-none"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <h2 className="text-4xl md:text-6xl font-black mb-8 uppercase tracking-tighter">Спешна нуждa от ремонт?</h2>
                    <p className="text-xl md:text-2xl mb-12 font-medium opacity-90 max-w-2xl mx-auto">Обадете ни се сега за безплатен оглед и професионална консултация.</p>
                    <a href="tel:+359892041499" className="bg-[#ecc805] text-black px-12 py-6 rounded-2xl font-black text-2xl shadow-2xl hover:scale-105 transition-all inline-flex items-center gap-4">
                        <Phone className="w-8 h-8" />
                        0892 041 499
                    </a>
                </div>
            </section>

            <Footer />
        </div>
    );
}