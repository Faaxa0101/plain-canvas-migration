import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
    ShieldCheck, 
    Zap, 
    Award, 
    Clock, 
    Hammer, 
    Droplets, 
    Construction, 
    ArrowRight,
    CheckCircle2,
    ChevronDown
} from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            {/* HIGH-CONVERSION MOBILE HERO - Matches reference exactly */}
            <section className="block lg:hidden relative h-[85vh] min-h-[550px] pt-20 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img 
                        src="https://i.ibb.co/zVCMzJ0Y/remont-pokrivi-a2.jpg" 
                        alt="Ремонт на покриви" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"></div>
                </div>

                <div className="container mx-auto px-6 relative z-10 h-full flex flex-col justify-center items-start">
                    <h1 className="text-[3.2rem] font-black text-white uppercase tracking-tighter leading-[0.9] mb-6 drop-shadow-2xl animate-in fade-in slide-in-from-left duration-700">
                        КАЧЕСТВЕН <br />
                        РЕМОНТ <br />
                        <span className="text-white">НА ПОКРИВИ</span>
                    </h1>
                    
                    <p className="text-white font-bold text-[10px] sm:text-xs uppercase tracking-[0.15em] mb-10 opacity-90 animate-in fade-in slide-in-from-left duration-700 delay-100">
                        IRIS BUILD ENGINEERING - КАЧЕСТВО | ГАРАНЦИЯ
                    </p>

                    <a 
                        href="tel:+359892041499" 
                        className="group flex items-center justify-between bg-[#efc802] text-black pl-8 pr-2 py-2 rounded-full font-black text-sm uppercase tracking-widest shadow-2xl active:scale-95 transition-all animate-in zoom-in duration-500 delay-300"
                    >
                        <span>ОБАДИ СЕ СЕГА</span>
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center ml-6 shadow-inner">
                            <ChevronDown className="w-6 h-6 text-[#efc802]" />
                        </div>
                    </a>

                    <div className="absolute bottom-10 left-6 flex gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#efc802]"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-white/50"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-white/50"></div>
                    </div>
                </div>
            </section>

            {/* DESKTOP HERO CAROUSEL */}
            <div className="hidden lg:block banner pt-20">
                <div id="carouselExampleIndicators" className="carousel slide" data-ride="carousel">
                    <div className="carousel-inner" role="listbox">
                        <div className="carousel-item active">
                            <div className="carousel-caption">
                                <h3 className="text-6xl uppercase font-black tracking-tighter leading-tight">Качествен Ремонт <br /> <span>на Покриви</span></h3>
                                <p className="text-capitalize mt-3 mb-8 text-base font-bold uppercase tracking-widest">IRIS BUILD ENGINEERING - КАЧЕСТВО | ГАРАНЦИЯ</p>
                                <a href="tel:+359892041499" className="text-base px-10 py-4 bg-[#efc802] text-black font-black rounded-xl hover:bg-white transition-colors uppercase tracking-widest shadow-lg">ОБАДИ СЕ СЕГА ></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Trust Bar */}
            <div className="bg-slate-50 py-8 sm:py-12 border-b border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                        <div className="flex items-center gap-4 p-4 bg-white sm:bg-transparent rounded-2xl sm:rounded-none shadow-sm sm:shadow-none">
                            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-[#efc802] text-black flex items-center justify-center shadow-lg shrink-0">
                                <ShieldCheck className="w-6 h-6 sm:w-8 sm:h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-base sm:text-lg uppercase tracking-tight">100% Гаранция</h4>
                                <p className="text-slate-500 text-xs sm:text-sm font-medium">До 15 години пълна сигурност.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 bg-white sm:bg-transparent rounded-2xl sm:rounded-none shadow-sm sm:shadow-none">
                            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-[#efc802] text-black flex items-center justify-center shadow-lg shrink-0">
                                <Clock className="w-6 h-6 sm:w-8 sm:h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-base sm:text-lg uppercase tracking-tight">Експресен Оглед</h4>
                                <p className="text-slate-500 text-xs sm:text-sm font-medium">Реакция до 24ч. в цялата страна.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 bg-white sm:bg-transparent rounded-2xl sm:rounded-none shadow-sm sm:shadow-none sm:col-span-2 md:col-span-1 justify-center sm:justify-start">
                            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-[#efc802] text-black flex items-center justify-center shadow-lg shrink-0">
                                <Award className="w-6 h-6 sm:w-8 sm:h-8" />
                            </div>
                            <div>
                                <h4 className="font-black text-slate-900 text-base sm:text-lg uppercase tracking-tight">Най-добра Цена</h4>
                                <p className="text-slate-500 text-xs sm:text-sm font-medium">Директни цени от изпълнител.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Services Section */}
            <section className="py-16 sm:py-24 md:py-32 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
                        <span className="text-[#efc802] font-black tracking-[0.2em] text-[10px] sm:text-xs uppercase mb-4 block">Нашите Услуги</span>
                        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 mb-6 leading-tight tracking-tighter uppercase">Професионални решения</h2>
                        <div className="w-16 h-1.5 bg-[#efc802] mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                        <div className="group bg-slate-50 rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-10 transition-all duration-500 hover:bg-white hover:shadow-2xl border border-transparent hover:border-slate-100 flex flex-col">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white text-[#efc802] rounded-2xl sm:rounded-3xl flex items-center justify-center mb-8 sm:mb-10 shadow-sm group-hover:bg-[#efc802] group-hover:text-black transition-all">
                                <Hammer className="w-8 h-8 sm:w-10 sm:h-10" />
                            </div>
                            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Ремонт на Покриви</h3>
                            <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 flex-grow">
                                <li className="flex items-start gap-3 text-slate-700 text-sm sm:text-base font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#efc802] shrink-0 mt-0.5" /> 
                                    <span>Пренареждане на керемиди</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700 text-sm sm:text-base font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#efc802] shrink-0 mt-0.5" /> 
                                    <span>Смяна на греди и ламперия</span>
                                </li>
                            </ul>
                            <a href="/services/remont-na-pokrivi" className="inline-flex items-center text-base sm:text-lg font-black text-[#efc802] group-hover:translate-x-2 transition-transform uppercase tracking-widest">
                                Виж Детайли <ArrowRight className="ml-3 w-5 h-5 sm:w-6 h-6" />
                            </a>
                        </div>

                        <div className="group bg-slate-900 rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-10 transition-all duration-500 hover:shadow-2xl flex flex-col relative overflow-hidden scale-100 md:scale-105 z-10 shadow-xl">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/10 text-[#efc802] rounded-2xl sm:rounded-3xl flex items-center justify-center mb-8 sm:mb-10 backdrop-blur-md group-hover:bg-[#efc802] group-hover:text-black transition-all">
                                <Droplets className="w-8 h-8 sm:w-10 sm:h-10" />
                            </div>
                            <h3 className="text-xl sm:text-2xl font-black text-white mb-4 uppercase tracking-tighter">Хидроизолация</h3>
                            <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 flex-grow">
                                <li className="flex items-start gap-3 text-slate-300 text-sm sm:text-base font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#efc802] shrink-0 mt-0.5" /> 
                                    <span>Газопламъчно лепене</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-300 text-sm sm:text-base font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#efc802] shrink-0 mt-0.5" /> 
                                    <span>Работа с течна гума</span>
                                </li>
                            </ul>
                            <a href="/services/hidroizolacia" className="inline-flex items-center text-base sm:text-lg font-black text-white hover:text-[#efc802] transition-colors uppercase tracking-widest">
                                Виж Детайли <ArrowRight className="ml-3 w-5 h-5 sm:w-6 h-6" />
                            </a>
                        </div>

                        <div className="group bg-slate-50 rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-10 transition-all duration-500 hover:bg-white hover:shadow-2xl border border-transparent hover:border-slate-100 flex flex-col">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white text-[#efc802] rounded-2xl sm:rounded-3xl flex items-center justify-center mb-8 sm:mb-10 shadow-sm group-hover:bg-[#efc802] group-hover:text-black transition-all">
                                <Construction className="w-8 h-8 sm:w-10 sm:h-10" />
                            </div>
                            <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 uppercase tracking-tighter">Нови Покриви</h3>
                            <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 flex-grow">
                                <li className="flex items-start gap-3 text-slate-700 text-sm sm:text-base font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#efc802] shrink-0 mt-0.5" /> 
                                    <span>Цялостни конструкции</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-700 text-sm sm:text-base font-bold">
                                    <CheckCircle2 className="w-5 h-5 text-[#efc802] shrink-0 mt-0.5" /> 
                                    <span>Монтаж на метални керемиди</span>
                                </li>
                            </ul>
                            <a href="/services/novi-pokrivi" className="inline-flex items-center text-base sm:text-lg font-black text-[#efc802] group-hover:translate-x-2 transition-transform uppercase tracking-widest">
                                Виж Детайли <ArrowRight className="ml-3 w-5 h-5 sm:w-6 h-6" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}