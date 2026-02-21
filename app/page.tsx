import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
    return (
        <>
            <Header />

            {/* banner */}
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

            {/* Premium Intro Section */}
            <section className="relative py-24 sm:py-32 bg-slate-50 overflow-hidden isolate">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-tr from-blue-100 to-white rounded-full blur-3xl opacity-50 -z-10 -mr-[400px] -mt-[400px]"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-slate-100 to-blue-50 rounded-full blur-3xl opacity-50 -z-10 -ml-[300px] -mb-[300px]"></div>

                <div className="container max-w-7xl mx-auto px-6 sm:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-16 xl:gap-24">
                        {/* Content */}
                        <article className="order-2 lg:order-1 flex-1 space-y-8">
                            <div>
                                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
                                    Откриване и отстраняване на течове с <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">гарантиран резултат</span>
                                </h1>
                                <p className="text-xl sm:text-2xl text-slate-600 font-medium pb-4 border-b-2 border-slate-200 inline-block w-full">ИРИС БИЛД ИНЖЕНЕРИНГ</p>
                            </div>

                            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                                <p>
                                    Ние работим на територията на цялата страна, предлагайки конкурентни цени и професионален подход към всеки детайл. Отнасяме се с уважение към желанията на клиентите си и стриктно спазваме уговорените срокове. Поверете покрива си в сигурни ръце.
                                </p>
                                <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 border-l-4 border-l-blue-600 hover:shadow-lg transition-shadow duration-300">
                                    <p className="text-slate-800 font-medium sm:text-lg">
                                        Възползвайте се от <strong>безплатен оглед</strong> на Вашия обект. Наш експерт ще Ви даде обективна оценка и професионален съвет, абсолютно без обвързване!
                                    </p>
                                </div>
                            </div>

                            <div className="pt-6 flex flex-col sm:flex-row items-center sm:items-stretch gap-6">
                                <a
                                    href="tel:+359892041499"
                                    className="group relative inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-white transition-all duration-300 bg-slate-900 rounded-2xl hover:bg-black shadow-[0_10px_30px_rgba(15,23,42,0.2)] hover:-translate-y-1 w-full sm:w-auto"
                                >
                                    <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/20 to-transparent rounded-b-2xl"></span>
                                    <i className="fa fa-phone mr-3 group-hover:rotate-12 transition-transform"></i> Обадете се сега
                                </a>
                                <div className="flex items-center gap-4 bg-white/60 backdrop-blur-md px-6 py-4 rounded-2xl border border-slate-200 w-full sm:w-auto">
                                    <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xl shrink-0">
                                        <i className="fas fa-user-tie"></i>
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-1">Главен изпълнител</p>
                                        <p className="text-slate-900 font-bold text-sm sm:text-base leading-tight">Александър Цветков</p>
                                    </div>
                                </div>
                            </div>
                        </article>

                        {/* Video Presenter */}
                        <div className="order-1 lg:order-2 flex-1 w-full max-w-2xl lg:max-w-none mx-auto">
                            <div className="relative w-full rounded-[2rem] overflow-hidden shadow-2xl p-2 sm:p-3 bg-white/50 backdrop-blur-sm border border-white/60 group">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-600 animate-pulse opacity-20 -z-10 rounded-[2rem]"></div>
                                <div className="relative aspect-video w-full rounded-3xl overflow-hidden bg-slate-900 shadow-inner">
                                    <iframe
                                        className="absolute inset-0 w-full h-full"
                                        src="https://www.youtube.com/embed/JHNVnhxN_Ds?si=w7n6I3_1jF9djfg7"
                                        title="Ремонт на покриви - ИРИС БИЛД ИНЖЕНЕРИНГ"
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Premium Services Section */}
            <section className="py-24 sm:py-32 bg-white relative">
                <div className="container max-w-7xl mx-auto px-6 sm:px-8">
                    <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-16 sm:mb-24">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-semibold mb-6">
                                <i className="fas fa-star text-amber-400"></i> Премиум услуги
                            </div>
                            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                                Изберете нашата <br className="hidden sm:block" />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-600 to-slate-400">експертиза</span>
                            </h2>
                        </div>
                        <div className="hidden lg:block text-slate-500 max-w-md text-lg">
                            ТОП УСЛУГИ - Ремонт на покриви, Хидроизолация, Пренареждане на керемиди, и Изграждане на нови покривни конструкции с високо качество.
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {/* Card 1 */}
                        <div className="group bg-slate-50 rounded-[2rem] p-8 sm:p-10 transition-all duration-500 hover:bg-slate-900 hover:-translate-y-2 cursor-pointer shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-16 -translate-y-16 group-hover:bg-blue-500/20 transition-colors"></div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white text-blue-600 rounded-2xl flex items-center justify-center text-2xl mb-8 shadow-sm group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                                    <i className="fas fa-hammer"></i>
                                </div>
                                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 group-hover:text-white transition-colors">Опит в строителството</h3>
                                <p className="text-slate-600 group-hover:text-slate-300 transition-colors leading-relaxed">Дългогодишен опит в строителството и ремонта на всякакви покривни конструкции.</p>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="group bg-slate-50 rounded-[2rem] p-8 sm:p-10 transition-all duration-500 hover:bg-slate-900 hover:-translate-y-2 cursor-pointer shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-16 -translate-y-16 group-hover:bg-blue-500/20 transition-colors"></div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white text-blue-600 rounded-2xl flex items-center justify-center text-2xl mb-8 shadow-sm group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                                    <i className="fas fa-tools"></i>
                                </div>
                                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 group-hover:text-white transition-colors">Собствена техника</h3>
                                <p className="text-slate-600 group-hover:text-slate-300 transition-colors leading-relaxed">Разполагаме с всички необходими професионални инструменти и скелета за безопасна работа.</p>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="group bg-slate-50 rounded-[2rem] p-8 sm:p-10 transition-all duration-500 hover:bg-slate-900 hover:-translate-y-2 cursor-pointer shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-16 -translate-y-16 group-hover:bg-blue-500/20 transition-colors"></div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white text-blue-600 rounded-2xl flex items-center justify-center text-2xl mb-8 shadow-sm group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                                    <i className="fas fa-tachometer-alt"></i>
                                </div>
                                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 group-hover:text-white transition-colors">Бързина и качество</h3>
                                <p className="text-slate-600 group-hover:text-slate-300 transition-colors leading-relaxed">Изготвяме бърза оферта след оглед, работим експедитивно и спазваме уговорените срокове.</p>
                            </div>
                        </div>

                        {/* Card 4 */}
                        <div className="group bg-slate-50 rounded-[2rem] p-8 sm:p-10 transition-all duration-500 hover:bg-slate-900 hover:-translate-y-2 cursor-pointer shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-16 -translate-y-16 group-hover:bg-blue-500/20 transition-colors"></div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white text-blue-600 rounded-2xl flex items-center justify-center text-2xl mb-8 shadow-sm group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                                    <i className="fas fa-gem"></i>
                                </div>
                                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4 group-hover:text-white transition-colors">Качествени материали</h3>
                                <p className="text-slate-600 group-hover:text-slate-300 transition-colors leading-relaxed">Използваме само доказани и висококачествени материали с дълга гаранция от производителя.</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-center mt-16 sm:mt-20">
                        <a href="/ceni" className="inline-flex items-center justify-center px-10 py-5 text-lg font-bold text-slate-900 border-2 border-slate-200 rounded-full hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 group">
                            ВИЖТЕ ВСИЧКИ УСЛУГИ И ЦЕНИ <i className="fas fa-arrow-right ml-3 group-hover:translate-x-2 transition-transform"></i>
                        </a>
                    </div>
                </div>
            </section>

            {/* Premium Areas Covered Section */}
            <section className="py-24 sm:py-32 bg-slate-50 relative overflow-hidden">
                <div className="absolute top-1/2 left-0 w-full h-[500px] bg-white -skew-y-3 -z-10 origin-top-left shadow-sm"></div>
                <div className="container max-w-7xl mx-auto px-6 sm:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
                        <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                            Къде работим?
                        </h2>
                        <p className="text-lg text-slate-600">
                            Извършваме първокласни покривни ремонти и хидроизолация на територията на цялата страна.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                        {/* Area 1 */}
                        <div className="group relative h-80 rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] cursor-pointer">
                            <img src="/images/remont-pokrivi-a2.jpg" alt="Ремонт на покриви в цялата страна" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                            <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <h3 className="text-2xl font-bold text-white mb-2">Национално покритие</h3>
                                <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    София, Пловдив, Бургас, Стара Загора, Велико Търново и други.
                                </p>
                            </div>
                        </div>

                        {/* Area 2 */}
                        <div className="group relative h-80 rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] cursor-pointer">
                            <img src="/images/remont-pokrivi-a26.jpg" alt="Хидроизолация" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                            <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <h3 className="text-2xl font-bold text-white mb-2">Хидроизолация</h3>
                                <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    Безупречна хидроизолация с най-висок клас материали.
                                </p>
                            </div>
                        </div>

                        {/* Area 3 */}
                        <div className="group relative h-80 rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] cursor-pointer">
                            <img src="/images/remont-pokrivi-a13.jpg" alt="Изграждане на покриви" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                            <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <h3 className="text-2xl font-bold text-white mb-2">Нови покриви</h3>
                                <p className="text-slate-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    Проектиране и изграждане на покривни конструкции с десетилетна гаранция.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Premium Mission / Vision / Values Section */}
            <section className="py-24 sm:py-32 bg-white relative">
                <div className="container max-w-7xl mx-auto px-6 sm:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
                        <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                            Нашата <span className="text-blue-600">философия</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative z-10">
                        {/* Mission */}
                        <div className="bg-slate-50/50 backdrop-blur-sm rounded-[2rem] p-8 lg:p-10 border border-slate-100 hover:bg-white hover:shadow-[0_20px_40px_rgb(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1">
                            <div className="w-14 h-14 bg-white text-blue-600 rounded-2xl flex items-center justify-center text-xl mb-8 shadow-sm border border-slate-100">
                                <i className="fas fa-bullseye"></i>
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Мисия</h3>
                            <p className="text-slate-600 mb-8 leading-relaxed">
                                Да създаваме здрави и красиви покриви, осигуряващи спокойствие и сигурност за Вас и Вашето семейство.
                            </p>
                            <ul className="space-y-4 text-slate-700 font-medium">
                                <li className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 text-xs"><i className="fas fa-check"></i></div>
                                    <span>Сигурни домове</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 text-xs"><i className="fas fa-check"></i></div>
                                    <span>Безкомпромисно качество</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 text-xs"><i className="fas fa-check"></i></div>
                                    <span>Пълна удовлетвореност</span>
                                </li>
                            </ul>
                        </div>

                        {/* Vision */}
                        <div className="bg-slate-50/50 backdrop-blur-sm rounded-[2rem] p-8 lg:p-10 border border-slate-100 hover:bg-white hover:shadow-[0_20px_40px_rgb(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1 relative sm:-top-8">
                            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-400 to-blue-600 rounded-t-[2rem]"></div>
                            <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-xl mb-8 shadow-[0_8px_16px_rgba(37,99,235,0.2)]">
                                <i className="fas fa-eye"></i>
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Визия</h3>
                            <p className="text-slate-600 mb-8 leading-relaxed">
                                Да бъдем утвърден лидер и предпочитан партньор, като предлагаме иновативни и надеждни строителни решения.
                            </p>
                            <ul className="space-y-4 text-slate-700 font-medium">
                                <li className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 text-xs"><i className="fas fa-check"></i></div>
                                    <span>Най-добро обслужване</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 text-xs"><i className="fas fa-check"></i></div>
                                    <span>Непрекъснато развитие</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 text-xs"><i className="fas fa-check"></i></div>
                                    <span>Доверен партньор</span>
                                </li>
                            </ul>
                        </div>

                        {/* Values */}
                        <div className="bg-slate-50/50 backdrop-blur-sm rounded-[2rem] p-8 lg:p-10 border border-slate-100 hover:bg-white hover:shadow-[0_20px_40px_rgb(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1">
                            <div className="w-14 h-14 bg-white text-blue-600 rounded-2xl flex items-center justify-center text-xl mb-8 shadow-sm border border-slate-100">
                                <i className="fas fa-heart"></i>
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Ценности</h3>
                            <p className="text-slate-600 mb-8 leading-relaxed">
                                Залагаме на коректност, отговорност и професионализъм във всеки един етап от нашата съвместна работа.
                            </p>
                            <ul className="space-y-4 text-slate-700 font-medium">
                                <li className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 text-xs"><i className="fas fa-check"></i></div>
                                    <span>Изграждане на доверие</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 text-xs"><i className="fas fa-check"></i></div>
                                    <span>Индивидуален подход</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0 text-xs"><i className="fas fa-check"></i></div>
                                    <span>Голяма отговорност</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Premium Stats Section */}
            <section className="py-24 sm:py-32 bg-slate-900 text-white relative isolate overflow-hidden">
                <div className="absolute inset-0 -z-10 bg-[url('/images/remont-pokrivi-a4.jpg')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600 rounded-full blur-[120px] opacity-20 -z-10"></div>

                <div className="container max-w-7xl mx-auto px-6 sm:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
                        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
                            Доказани резултати
                        </h2>
                        <p className="text-slate-400 text-lg">
                            Числата говорят сами за нашия опит и отдаденост.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 divide-x divide-white/10">
                        <div className="text-center px-4">
                            <h3 className="text-5xl sm:text-6xl font-black text-white mb-4 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">850<span className="text-blue-500">+</span></h3>
                            <p className="text-slate-400 font-semibold tracking-wide text-sm sm:text-base">Нови Покриви</p>
                        </div>
                        <div className="text-center px-4">
                            <h3 className="text-5xl sm:text-6xl font-black text-white mb-4 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">1200<span className="text-blue-500">+</span></h3>
                            <p className="text-slate-400 font-semibold tracking-wide text-sm sm:text-base">Хидроизолации</p>
                        </div>
                        <div className="text-center px-4">
                            <h3 className="text-5xl sm:text-6xl font-black text-white mb-4 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">2100<span className="text-blue-500">+</span></h3>
                            <p className="text-slate-400 font-semibold tracking-wide text-sm sm:text-base">Цялостни ремонти</p>
                        </div>
                        <div className="text-center px-4">
                            <h3 className="text-5xl sm:text-6xl font-black text-white mb-4 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">3400<span className="text-blue-500">+</span></h3>
                            <p className="text-slate-400 font-semibold tracking-wide text-sm sm:text-base">Доволни Клиенти</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Premium Promotions Section */}
            <section className="py-24 sm:py-32 bg-slate-50">
                <div className="container max-w-7xl mx-auto px-6 sm:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-red-50 text-red-600 font-semibold mb-6">
                            <i className="fas fa-tags"></i> Оферти
                        </div>
                        <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
                            Актуални промоции
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {[1, 2, 3, 4].map((num) => (
                            <a href="tel:+359892041499" key={num} className="group relative rounded-[2rem] overflow-hidden shadow-sm hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 block">
                                <div className="aspect-[4/5] w-full bg-slate-200 relative">
                                    <img src={`/images/discount${num}.jpg`} alt="Промоция" className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                                    <div className="absolute inset-0 flex flex-col justify-end p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <h4 className="text-white font-bold text-2xl mb-2">Изберете нас!</h4>
                                        <p className="text-slate-300 font-medium mb-6">Покривни ремонти</p>
                                        <div className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white text-slate-900 rounded-xl font-bold text-sm shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <i className="fas fa-phone"></i> 0892 041 499
                                        </div>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Premium CTA Section */}
            <section className="py-24 sm:py-32 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 text-white relative isolate overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2"></div>

                <div className="container max-w-5xl mx-auto px-6 sm:px-8 text-center">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-8">
                        Имате нужда от <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white">надежден покрив?</span>
                    </h2>
                    <p className="text-xl sm:text-2xl text-blue-100 font-medium mb-12 max-w-3xl mx-auto leading-relaxed">
                        Нашите експерти ще Ви консултират и ще изготвят безплатна оферта по телефона или след оглед!
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <a href="tel:+359892041499" className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-slate-900 bg-white rounded-2xl hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300 w-full sm:w-auto">
                            <i className="fas fa-phone mr-3 text-blue-600"></i> Обадете се сега
                        </a>
                        <a href="/kontakti" className="inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white bg-white/10 border border-white/20 backdrop-blur-md rounded-2xl hover:bg-white/20 transition-all duration-300 w-full sm:w-auto">
                            <i className="fas fa-envelope mr-3"></i> Изпратете запитване
                        </a>
                    </div>
                </div>
            </section>

            {/* SEO Schema.org JSON-LD */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "RoofingContractor",
                        "name": "ИРИС БИЛД ИНЖЕНЕРИНГ - Ремонт на Покриви",
                        "image": "https://www.pokrivni-remonti.com/images/logo.jpg",
                        "@id": "https://www.pokrivni-remonti.com",
                        "url": "https://www.pokrivni-remonti.com",
                        "telephone": "+359892041499",
                        "address": {
                            "@type": "PostalAddress",
                            "addressLocality": "София",
                            "addressCountry": "BG"
                        },
                        "geo": {
                            "@type": "GeoCoordinates",
                            "latitude": 42.697708,
                            "longitude": 23.321868
                        },
                        "areaServed": [
                            "София", "Пловдив", "Бургас", "Варна", "Стара Загора", "Благоевград", "цяла България"
                        ],
                        "priceRange": "$$",
                        "description": "Професионални услуги за ремонт на покриви, хидроизолация и изграждане на нови покриви в цяла България."
                    })
                }}
            />

            <Footer />
        </>
    );
}
