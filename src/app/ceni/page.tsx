import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Ceni() {
    return (
        <>
            <Header />
            <div className="inner-banner"></div>
            <section className="services py-5 my-lg-5">
                <div className="container">
                    <h3 className="heading text-center text-capitalize mb-5">АКТУАЛНИ ЦЕНИ ЗА ПОКРИВИ</h3>
                    <div className="row service_grids">
                        <div className="col-lg-4 col-md-6 mb-md-0 mb-3 text-center">
                            <div className="serv_grid1">
                                <img src="/images/pokrivi-ceni-1.jpg" alt="цена за ремонт на покриви" />
                                <h4 className="text-uppercase">РЕМОНТ НА ПОКРИВИ С КЕРЕМИДИ. ВАРИАНТ I</h4>
                                <p className="mt-4 mb-5" style={{ textAlign: 'left' }}>
                                    ♦ Разкриване на покрива<br />♦ Почистване на кал<br />♦ Полагане на чешки воалит<br />♦ Наковаване на летви<br />♦ Нареждане на керемиди<br />♦ Измазване на капаци с вароциментов разтвор<br />♦ Сваляне и транспортиране на отпадъци
                                </p>
                                <h6 className="text-uppercase">ИМАМЕ СПЕЦИАЛНА ЦЕНА ЗА ТЕБ</h6>
                                <br /><a href="tel:+359892041499"> ОБАДИ СЕ СЕГА &gt; </a>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-md-0 mb-3 text-center">
                            <div className="serv_grid1 service_grid_active">
                                <img src="/images/pokrivi-ceni-2.jpg" alt="цена за ремонт на покриви" />
                                <h4 className="text-uppercase">РЕМОНТ НА ПОКРИВИ С КЕРЕМИДИ. ВАРИАНТ II</h4>
                                <p className="mt-4 mb-5" style={{ textAlign: 'left' }}>
                                    ♦ Разкриване на покрива<br />♦ Почистване на кал<br />♦ Полагане на универсално дифузно фолио, дишаща мембрана<br />♦ Наковаване на летви<br />♦ Нареждане на керемиди<br />♦ Измазване на капаци с вароцимент<br />♦ Tранспортиране на отпадъци
                                </p>
                                <h6 className="text-uppercase">ИМАМЕ СПЕЦИАЛНА ЦЕНА ЗА ТЕБ</h6>
                                <br /><a href="tel:+359892041499"> ОБАДИ СЕ СЕГА &gt; </a>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 text-center">
                            <div className="serv_grid1">
                                <img src="/images/pokrivi-ceni-3.jpg" alt="цена за ремонт на покриви" />
                                <h4 className="text-uppercase">РЕМОНТ НА ПОКРИВИ С КЕРЕМИДИ. ВАРИАНТ III</h4>
                                <p className="mt-4 mb-5" style={{ textAlign: 'left' }}>
                                    ♦ Разкриване на покрива<br />♦ Почистване на кал<br />♦ Полагане на чешки воалит<br />♦ Наковаване на летви<br />♦ Нареждане на керемиди<br />♦ Монтаж на профилирани метални листове<br />♦ Сваляне и транспортиране на отпадъците от ремонта
                                </p>
                                <h6 className="text-uppercase">ИМАМЕ СПЕЦИАЛНА ЦЕНА ЗА ТЕБ</h6>
                                <br /><a href="tel:+359892041499"> ОБАДИ СЕ СЕГА &gt; </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}
