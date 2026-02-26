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
    Droplets,
    Play,
    ChevronDown
} from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            {/* Mobile Hero - Visible only on mobile/tablet */}
            <section className="block lg:hidden relative h-[85vh] min-h-[550px] pt-24 overflow-hidden">
                {/* Background Image with Dark Overlay */}
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://i.ibb.co/zVCMzJ0Y/remont-pokrivi-a2.jpg" 
                        alt="Ремонт на покриви София" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"></div>
                </div>

                {/* Content Container */}
                <div className="container mx-auto px-6 relative z-10 h-full flex flex-col justify-center items-start">
                    <h1 className="text-[3.2rem] font-black text-white uppercase tracking-tighter leading-[0.9] mb-6 drop-shadow-2xl">
                        КАЧЕСТВЕН <br />
                        РЕМОНТ <br />
                        <span className="text-white">НА ПОКРИВИ</span>
                    </h1>
                    
                    <p className="text-white font-bold text-[10px] sm:text-xs uppercase tracking-[0.15em] mb-10 opacity-90">
                        IRIS BUILD ENGINEERING - КАЧЕСТВО | ГАРАНЦИЯ
                    </p>

                    <a 
                        href="tel:+359892041499" 
                        className="group flex items-center justify-between bg-[#efc802] text-black pl-8 pr-2 py-2 rounded-full font-black text-sm uppercase tracking-widest shadow-2xl active:scale-95 transition-all"
                    >
                        <span>ОБАДИ СЕ СЕГА {'>'}</span>
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center ml-6 shadow-inner">
                            <ChevronDown className="w-6 h-6 text-[#efc802]" />
                        </div>
                    </a>

                    {/* Bottom Indicators - Visual parity with reference */}
                    <div className="absolute bottom-10 left-6 flex gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#efc802]"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-white/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-white/50"></div>
                    </div>
                </div>
            </section>

            {/* Desktop Carousel - Hidden on mobile/tablet */}
            <div className="hidden lg:block banner">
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

            {/* Redesigned High-Conversion Trust Bar */}
            <div className="bg-slate-50 py-12 border-b border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="flex items-center gap-5 justify-center md:justify-start">
                            <div className="w-16 h-16 rounded-2xl bg-[#ecc805] text-black flex items-center justify-center shadow-lg shrink-0">
                                <ShieldCheck className="w-8 h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-lg uppercase tracking-tight">100% Гаранция</h4>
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

            {/* Premium Services */}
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
                            <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tighter">Ремонт на Покриви</h3>
                            <ul className="space-y-4 mb-10 flex-grow">
                                <li className="flex items-start gap-3 text-slate-700 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#ecc805] shrink-0 mt-1" /> 
                                    <span>Пренареждане на керемиди</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#ecc805] shrink-0 mt-1" /> 
                                    <span>Смяна на греди и ламперия</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#ecc805] shrink-0 mt-1" /> 
                                    <span>Почистване на улуци</span>
                                </li>
                            </ul>
                            <a href="/ceni" className="inline-flex items-center text-lg font-black text-[#ecc805] group-hover:translate-x-2 transition-transform">
                                Виж Цени <ArrowRight className="ml-3 w-6 h-6" />
                            </a>
                        </div>

                        <div className="group bg-slate-900 rounded-[2.5rem] p-10 transition-all duration-500 hover:shadow-2xl flex flex-col relative overflow-hidden">
                            <div className="w-20 h-20 bg-white/10 text-[#ecc805] rounded-3xl flex items-center justify-center mb-10 backdrop-blur-md group-hover:bg-[#ecc805] group-hover:text-black transition-all">
                                <Droplets className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tighter">Хидроизолация</h3>
                            <ul className="space-y-4 mb-10 flex-grow">
                                <li className="flex items-start gap-3 text-slate-300 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#ecc805] shrink-0 mt-1" /> 
                                    <span>Газопламъчно лепене</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-300 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#ecc805] shrink-0 mt-1" /> 
                                    <span>Работа с течна гума</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-300 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#ecc805] shrink-0 mt-1" /> 
                                    <span>Изолация на тераси и блокове</span>
                                </li>
                            </ul>
                            <a href="/ceni" className="inline-flex items-center text-lg font-black text-white hover:text-[#ecc805] transition-colors">
                                Виж Цени <ArrowRight className="ml-3 w-6 h-6" />
                            </a>
                        </div>

                        <div className="group bg-slate-50 rounded-[2.5rem] p-10 transition-all duration-500 hover:bg-white hover:shadow-2xl border border-transparent hover:border-slate-100 flex flex-col">
                            <div className="w-20 h-20 bg-white text-[#ecc805] rounded-3xl flex items-center justify-center mb-10 shadow-sm group-hover:bg-[#ecc805] group-hover:text-black transition-all">
                                <Construction className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tighter">Нови Покриви</h3>
                            <ul className="space-y-4 mb-10 flex-grow">
                                <li className="flex items-start gap-3 text-slate-700 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#ecc805] shrink-0 mt-1" /> 
                                    <span>Цялостни конструкции</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#ecc805] shrink-0 mt-1" /> 
                                    <span>Монтаж на метални керемиди</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700 font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#ecc805] shrink-0 mt-1" /> 
                                    <span>Тенекеджийски услуги</span>
                                </li>
                            </ul>
                            <a href="/ceni" className="inline-flex items-center text-lg font-black text-[#ecc805] group-hover:translate-x-2 transition-transform">
                                Виж Цени <ArrowRight className="ml-3 w-6 h-6" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
