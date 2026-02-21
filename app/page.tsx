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

            {/* Redesigned content for high conversion */}
            <div className="bg-slate-50 py-12 border-b border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="flex items-center gap-5 justify-center md:justify-start">
                            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shrink-0">
                                <ShieldCheck className="w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-lg uppercase tracking-tight">100% Писмена Гаранция</h4>
                                <p className="text-slate-500 text-sm font-medium">Пълна сигурност до 15 години.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-5 justify-center md:justify-start">
                            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shrink-0">
                                <Clock className="w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-lg uppercase tracking-tight">Експресен Оглед</h4>
                                <p className="text-slate-500 text-sm font-medium">Реакция до 24 часа след обаждане.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-5 justify-center md:justify-start">
                            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shrink-0">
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

            <section className="py-24 md:py-32 bg-white text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-12 uppercase tracking-tighter">Нашите Услуги</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="p-10 bg-slate-50 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all border border-transparent hover:border-slate-100">
                             <Hammer className="w-12 h-12 text-blue-600 mb-6 mx-auto" />
                             <h3 className="text-2xl font-black mb-4 uppercase">Ремонт</h3>
                             <p className="text-slate-600 font-medium">Професионално пренареждане на керемиди и ремонт на скатни покриви.</p>
                        </div>
                        <div className="p-10 bg-slate-900 text-white rounded-[2.5rem] shadow-2xl">
                             <Droplets className="w-12 h-12 text-blue-400 mb-6 mx-auto" />
                             <h3 className="text-2xl font-black mb-4 uppercase">Хидроизолация</h3>
                             <p className="text-slate-300 font-medium">Трайно решение за плоски покриви, тераси и основи.</p>
                        </div>
                        <div className="p-10 bg-slate-50 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all border border-transparent hover:border-slate-100">
                             <Construction className="w-12 h-12 text-blue-600 mb-6 mx-auto" />
                             <h3 className="text-2xl font-black mb-4 uppercase">Изграждане</h3>
                             <p className="text-slate-600 font-medium">Проектиране и направа на изцяло нови покривни конструкции.</p>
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
                                    <a href="tel:+359892041499" className="bg-white text-slate-900 px-6 py-4 rounded-xl font-black text-lg shadow-2xl flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                        <Phone className="w-6 h-6 text-blue-600" />
                                        0892 041 499
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 bg-blue-600 text-white text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl md:text-6xl font-black mb-8 uppercase tracking-tighter">Спешна нуждa от ремонт?</h2>
                    <p className="text-xl md:text-2xl mb-12 font-medium opacity-90 max-w-2xl mx-auto">Обадете ни се сега за безплатен оглед и професионална консултация.</p>
                    <a href="tel:+359892041499" className="bg-white text-blue-600 px-12 py-6 rounded-2xl font-black text-2xl shadow-2xl hover:scale-105 transition-all inline-flex items-center gap-4">
                        <Phone className="w-8 h-8" />
                        0892 041 499
                    </a>
                </div>
            </section>

            <Footer />
        </div>
    );
}
