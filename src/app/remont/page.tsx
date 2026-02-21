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
                            <p style={{ textAlign: 'justify' }}>Ние сме строителна фирма, специализираща в изграждането на покриви, ремонта на покриви и направата на професионална хидроизолация и отстраняване на течове. Доверете се на нас!</p>
                        </div>
                        <div className="col-lg-3 col-sm-6">
                            <img src="/images/logo.jpg" alt="ремонт на покриви лого" className="img-fluid" />
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}
