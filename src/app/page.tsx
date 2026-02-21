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
    Play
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

            {/* Premium Services Redesign */}
            <section className="py-24 md:py-32 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[#ecc805] font-black tracking-widest text-xs uppercase mb-4 block">Нашите Услуги</span>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-none tracking-tighter uppercase">Професионални решения</h2>
                        <div className="w-20 h-2 bg-[#ecc805] mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Service Card 1 */}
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

                        {/* Service Card 2 - Highlighted */}
                        <div className="group bg-slate-900 rounded-[2.5rem] p-10 transition-all duration-500 hover:shadow-2xl flex flex-col relative overflow-hidden">
                            <div className="absolute top-0 right-10 -translate-y-1/2 bg-[#ecc805] text-black text-[10px] font-black tracking-widest px-6 py-2 rounded-full uppercase z-10">Топ Продукт</div>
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

                        {/* Service Card 3 */}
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

            {/* Authority Section */}
            <section className="py-24 bg-slate-900 text-white relative isolate overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#ecc805] rounded-full blur-[150px] opacity-10 -z-10 translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
                            <h2 className="text-4xl md:text-6xl font-black leading-tight uppercase tracking-tighter">Лидер в покривните услуги</h2>
                            <p className="text-slate-400 text-xl font-medium">С над 15 години реален опит, ние предлагаме качество, на което можете да разчитате.</p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-6">
                                <div className="space-y-4">
                                    <div className="w-14 h-14 bg-[#ecc805] text-black rounded-2xl flex items-center justify-center shadow-lg mx-auto lg:mx-0">
                                        <Zap className="w-7 h-7" />
                                    </div>
                                    <h4 className="text-xl font-black uppercase tracking-tight">Собствена Техника</h4>
                                    <p className="text-slate-500 text-sm leading-relaxed font-bold">Разполагаме con всичко необходимо за работа на всякаква височина.</p>
                                </div>
                                <div className="space-y-4">
                                    <div className="w-14 h-14 bg-[#ecc805] text-black rounded-2xl flex items-center justify-center shadow-lg mx-auto lg:mx-0">
                                        <UserCheck className="w-7 h-7" />
                                    </div>
                                    <h4 className="text-xl font-black uppercase tracking-tight">Сертифициран Екип</h4>
                                    <p className="text-slate-500 text-sm leading-relaxed font-bold">Всички наши майстори са с дългогодишен професионален стаж.</p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
                            <div className="space-y-4 pt-10">
                                <img src="/images/remont-pokrivi-a2.jpg" alt="Майстори за ремонт на покриви в действие" className="rounded-[2rem] w-full aspect-[3/4] object-cover shadow-2xl border-4 border-white/5" />
                                <div className="bg-[#ecc805] text-black p-8 rounded-[2rem] text-center shadow-xl">
                                    <div className="text-4xl font-black mb-1">15+</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest opacity-80">Години Опит</div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] text-center shadow-xl">
                                    <div className="text-4xl font-black mb-1">2100+</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest opacity-80">Обекта</div>
                                </div>
                                <img src="/images/remont-pokrivi-a26.jpg" alt="Качествено завършен покрив - Ирис Билд" className="rounded-[2rem] w-full aspect-[3/4] object-cover shadow-2xl border-4 border-white/5" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* NEW: Video Showcase Section */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-[#ecc805] font-black tracking-widest text-xs uppercase mb-4 block">Вижте ни в действие</span>
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Професионализъм в детайли</h2>
                        <div className="w-20 h-2 bg-[#ecc805] mx-auto rounded-full mt-6"></div>
                    </div>

                    <div className="max-w-5xl mx-auto">
                        <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl border-8 border-slate-50 bg-slate-900 group">
                            <iframe 
                                src="https://www.youtube.com/embed/JHNVnhxN_Ds?autoplay=0&rel=0" 
                                title="IRIS BUILD ENGINEERING - Работа на терен"
                                className="absolute inset-0 w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowFullScreen
                            ></iframe>
                        </div>
                        
                        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-8 p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 bg-[#ecc805] rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
                                    <Play className="w-8 h-8 text-black fill-current" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight">Реални резултати</h4>
                                    <p className="text-slate-500 font-bold">Вижте как преобразяваме всеки покрив стъпка по стъпка.</p>
                                </div>
                            </div>
                            <a 
                                href="tel:+359892041499" 
                                className="flex items-center gap-3 bg-[#ecc805] text-black px-8 py-4 rounded-xl font-black text-sm hover:scale-105 transition-all shadow-xl"
                            >
                                <Phone className="w-5 h-5" />
                                ПИТАЙТЕ НИ
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Clean Promotions Grid */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="text-[#ecc805] font-black tracking-widest text-xs uppercase mb-4 block">Актуални Оферти</span>
                        <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Нашите Промоции</h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((num) => (
                            <div 
                                key={num} 
                                className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-slate-200 shadow-sm transition-all duration-500 hover:shadow-2xl cursor-pointer"
                            >
                                <img 
                                    src={`/images/discount${num}.jpg`} 
                                    alt="Промоция за ремонт на покрив - Ирис Билд Инженеринг" 
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                                />
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center p-6 backdrop-blur-[2px]">
                                    <a 
                                        href="tel:+359892041499"
                                        className="bg-[#ecc805] text-black px-6 py-4 rounded-xl font-black text-lg shadow-2xl flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                                    >
                                        <Phone className="w-6 h-6" />
                                        0892 041 499
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final Monster CTA */}
            <section className="py-24 md:py-32 bg-white">
                <div className="container mx-auto px-4">
                    <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-[3rem] p-10 md:p-20 text-center text-white shadow-2xl overflow-hidden">
                        <div className="absolute top-0 left-0 w-80 h-80 bg-[#ecc805]/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#ecc805]/10 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4"></div>
                        
                        <div className="relative z-10 max-w-4xl mx-auto">
                            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-5 py-2 rounded-full text-[10px] font-black tracking-widest uppercase mb-8">Безплатен Оглед и Оферта</span>
                            <h2 className="text-4xl md:text-7xl font-black mb-10 leading-[1.1] uppercase tracking-tighter">Не чакайте следващия дъжд!</h2>
                            <p className="text-lg md:text-2xl text-slate-300 mb-14 font-medium opacity-90 max-w-2xl mx-auto">
                                Свържете се с нас сега за професионална консултация и оферта в рамките на деня.
                            </p>
                            
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                                <a 
                                    href="tel:+359892041499" 
                                    className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#ecc805] text-black px-10 py-6 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-xl active:scale-95"
                                >
                                    <Phone className="w-7 h-7" />
                                    0892 041 499
                                </a>
                                <a 
                                    href="/kontakti" 
                                    className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white/10 text-white px-10 py-6 rounded-2xl font-black text-xl hover:bg-white/20 transition-all border border-white/30 backdrop-blur-sm"
                                >
                                    <MessageSquare className="w-7 h-7 text-[#ecc805]" />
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
