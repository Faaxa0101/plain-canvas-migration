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
                                <h3 className="mb-3">ПОКРИВНИ РЕМОНТИ</h3>
                                <p style={{ textAlign: 'justify' }}>Ние от ПОКРИВНИ РЕМОНТИ даваме гаранция за всеки ремонт, който реализираме. Гарантираме качество и устойчовост на ремонта на покриви.</p>
                                <br />
                                <a href="tel:+359892041499">
                                    <img src="/images/phone.jpg" alt="обадете се на ирис билд инженеринг" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}
