import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Remont() {
    return (
        <>
            <Header />

            <div className="inner-banner"></div>

            <section className="about-top py-5 my-lg-5">
                <div className="container">
                    <h3 className="heading text-center text-capitalize mb-5">ПОВЕЧЕ ЗА <br />ПОКРИВНИ РЕМОНТИ</h3>
                    <div className="row top-grids">
                        <div className="col-lg-4">
                            <h4 className="mb-4 text-capitalize">ПРОФЕСИОНАЛНА КОМПАНИЯ ЗА РЕМОНТ <br />НА ПОКРИВИ</h4>
                            <a href="tel:+359892041499">ОБАДЕТЕ НИ СЕ <i className="fas fa-phone"></i></a>
                        </div>
                        <div className="col-lg-5 my-lg-0 my-5">
                            <p style={{ textAlign: 'justify' }}>Ние сме строителна фирма, специализираща в изграждането на покриви, ремонта на покриви и направата на професионална хидроизолация и отстраняване на течове. Разполагаме с опитни и обучени работници, спазващи Европейските стандарти за сигурност и устойчивост на покривните конструкции. Ако планирате ремонт на покрива си - доверете се на професионалистите! Доверете се на нас!</p>
                        </div>
                        <div className="col-lg-3 col-sm-6">
                            <img src="/images/logo.jpg" alt="ремонт на покриви лого" className="img-fluid" />
                            <img src="/images/alexcvetkov.jpg" alt="ремонт на покриви - александър цветков" className="img-fluid" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="help">
                <div className="layer py-5">
                    <div className="container py-lg-5">
                        <h3 className="heading text-center text-capitalize mb-5">НИЕ СМЕ НАЙ-ДОБРИТЕ, ЗАЩОТО ... </h3>
                        <div className="row help_grids">
                            <div className="col-sm-4 mt-sm-0 mt-4">
                                <div className="row">
                                    <div className="col-lg-9">
                                        <h4 className="text-uppercase mb-3">БЪРЗИНА</h4>
                                        <p className="mb-3">Ние работим бързо и спазваме стриктно сроковете, които сме определили.</p>
                                        <a href="/kontakti">СВЪРЖЕТЕ СЕ С НАС <i className="fas fa-angle-right"></i></a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-4 mt-sm-0 mt-4">
                                <div className="row">
                                    <div className="col-lg-9">
                                        <h4 className="text-uppercase mb-3">КАЧЕСТВО</h4>
                                        <p className="mb-3">Безкомпромисни сме към качеството на материалите и на услугата, която предлагаме.</p>
                                        <a href="/ceni">ВИЖТЕ УСЛУГИТЕ <i className="fas fa-angle-right"></i></a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-4 mt-sm-0 mt-4">
                                <div className="row">
                                    <div className="col-lg-9">
                                        <h4 className="text-uppercase mb-3">НИСКИ ЦЕНИ</h4>
                                        <p className="mb-3">Работим по ясни, фиксирани и разумни цени за всеки ремон на покрива.</p>
                                        <a href="/kontakti">СВЪРЖЕТЕ СЕ С НАС <i className="fas fa-angle-right"></i></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="about py-5 my-lg-5">
                <div className="container">
                    <h3 className="heading text-center text-capitalize mb-5">РАБОТИМ С НАЙ-ДОБРИТЕ<br />СТРОИТЕЛНИ МАТЕРИАЛИ</h3>
                    <div className="spldishes-agileinfo">
                        <div className="spldishes-grids">
                            <div id="owl-demo" className="owl-carousel agileinfo-gallery-row">
                                <div className="item g1">
                                    <img className="lazyOwl" src="/images/slide3.jpg" alt="изомакс" />
                                </div>
                                <div className="item g1">
                                    <img className="lazyOwl" src="/images/slide1.jpg" alt="тодач" />
                                </div>
                                <div className="item g1">
                                    <img className="lazyOwl" src="/images/slide2.jpg" alt="брамак" />
                                </div>
                                <div className="item g1">
                                    <img className="lazyOwl" src="/images/slide4.jpg" alt="" />
                                </div>
                                <div className="item g1">
                                    <img className="lazyOwl" src="/images/slide5.jpg" alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="project py-5 text-center">
                <div className="container">
                    <h3 className="text-capitalize mb-5">ИСКАТЕ ЛИ ДА ВИ ИЗГОТВИМ ОФЕРТА ПО ТЕЛЕФОНА?</h3>
                    <a href="/kontakti" className="text-uppercase">ОБАДЕТЕ НИ СЕ! <i className="fas fa-phone"></i> </a>
                </div>
            </section>

            <Footer />
        </>
    );
}
