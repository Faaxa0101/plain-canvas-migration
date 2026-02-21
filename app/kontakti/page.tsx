import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Contacts() {
    return (
        <>
            <Header />

            <div className="inner-banner"></div>

            <section className="contact py-5 my-lg-5">
                <div className="container">
                    <h3 className="heading text-center text-capitalize mb-5">СВЪРЖЕТЕ СЕ С НАС</h3>
                    <div className="row contact_information">
                        <div className="col-md-6 contact_left p-lg-5 p-4">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500793.338685056!2d24.422323399278245!3d42.71987443489941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40a8fec1c85bf089%3A0xa01269bf4c10!2sBulgaria!5e0!3m2!1sen!2sbg!4v1525273172823" width="100%" height="100%" frameBorder="0" style={{ border: 0 }} allowFullScreen></iframe>
                        </div>
                        <div className="col-md-6 mt-md-0 mt-4">
                            <div className="contact_right p-lg-5 p-4">
                                <form action="#" method="post">
                                    <div className="w3_agileits_contact_left">
                                        <h3 className="mb-3">ПОКРИВНИ РЕМОНТИ</h3>
                                        <br /><p style={{ textAlign: 'justify' }}>Ние от ПОКРИВНИ РЕМОНТИ даваме гаранция за всеки ремонт, който реализираме. Гарантираме качество и устойчовост на: ремонта на покриви, на изграждането на покриви, на направата на хидроизолация и на отстраняването на течове от покрива.
                                            <br /><br />Предлагаме най-добрите услуги на разумни цени! Изберете професионалисти, които да работят по покрива на Вашия дом!
                                            <br /><br />Имате въпроси, или искате оферта за ремонта на Вашия покрив?
                                            Обадете ни се още сега!</p>
                                    </div>
                                    <br /><br />
                                    <div className="w3_agileits_contact_right">
                                        <a href="tel:+359892041499">
                                            <img src="/images/phone.jpg" alt="обадете се на ирис билд инженеринг" />
                                        </a>
                                    </div>
                                    <div className="clearfix"> </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="mt-5 information">
                                <div className="row">
                                    <div className="col-sm-2 mb-sm-0 mb-3">
                                        <i className="fas fa-comments"></i>
                                    </div>
                                    <div className="col-sm-10">
                                        <h4 className="text-uppercase mb-4">ПИШЕТЕ НИ!</h4>
                                        <p className="mb-3" style={{ textAlign: 'justify' }}>Ако имате нужда от консултация или оферта относно изграждането на нов покрив, ремонта на стария Ви покрив или хидроизолацията на покрива Ви, не се колебайте да се свържете с нас! <a href="mailto:elisacvetkova@abv.bg">elisacvetkova@abv.bg</a></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 mt-md-5 mt-2 information">
                            <div className="row">
                                <div className="col-sm-2 mb-sm-0 mb-3">
                                    <i className="fas fa-phone"></i>
                                </div>
                                <div className="col-sm-10">
                                    <h4 className="text-uppercase mb-4">ОБАДЕТЕ НИ СЕ!</h4>
                                    <p className="mb-3" style={{ textAlign: 'justify' }}>За всякакви въпроси и изготвяне на експресна оферта, можете да се свържете с нас по телефона. Обадете ни се за да заявите желание за планов или експресен (авариен) ремонт. Тел.<a href="tel:+359892041499">0892 041 499</a></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="project py-5 text-center">
                <div className="container">
                    <h3 className="text-capitalize mb-5">ИСКАТЕ ЛИ ДА ВИ ИЗГОТВИМ ОФЕРТА ПО ТЕЛЕФОНА?</h3>
                    <a href="tel:+359892041499" className="text-uppercase">ОБАДЕТЕ НИ СЕ! <i className="fas fa-phone"></i> </a>
                </div>
            </section>

            <Footer />
        </>
    );
}
