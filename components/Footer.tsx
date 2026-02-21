import Link from 'next/link';

export default function Footer() {
    return (
        <>
            <footer>
                <div className="container py-5">
                    <div className="row">
                        <div className="col-lg-3 col-md-6">
                            <h3 className="text-uppercase mb-3">ВРЪЗКА С НАС</h3>
                            <address>
                                <p><strong>ПОКРИВНИ РЕМОНТИ:</strong></p>
                                <br /><p><strong>тел.</strong> : 0892 041 499</p>
                                <p><strong>Email</strong> : <a href="mailto:elisacvetkova@abv.bg">elisacvetkova@abv.bg</a></p>
                            </address>
                        </div>
                        <div className="col-lg-2 col-md-6 mt-lg-0 mt-sm-0 mt-4 p-md-0">
                            <h3 className="text-uppercase mb-3">БЪРЗИ ВРЪЗКИ</h3>
                            <div className="links">
                                <Link className="pt-2 text-capitalize" href="/"><i className="fas fa-angle-right"></i> НАЧАЛО</Link>
                                <Link className="pt-2 text-capitalize" href="/remont"><i className="fas fa-angle-right"></i> КОИ СМЕ НИЕ</Link>
                                <Link className="pt-2 text-capitalize" href="/ceni"><i className="fas fa-angle-right"></i> ЦЕНИ</Link>
                                <Link className="pt-2 text-capitalize" href="/galeria"><i className="fas fa-angle-right"></i> ГАЛЕРИЯ</Link>
                                <Link className="pt-2 text-capitalize" href="/kontakti"><i className="fas fa-angle-right"></i> КОНТАКТИ</Link>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 mt-lg-0 mt-4">
                            <h3 className="text-uppercase mb-3">ПОЛЕЗНО</h3>
                            <div className="posts">
                                <p className="pt-2">Можем да изготвим оферта за ремонт по телефона.</p>
                                <p className="py-2 my-2 middle">Обадете ни се за да реализираме безплатен оглед.</p>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mt-lg-0 mt-4">
                            <h3 className="text-uppercase mb-3">КЪДЕ РАБОТИМ?</h3>
                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500793.338685056!2d24.422323399278245!3d42.71987443489941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40a8fec1c85bf089%3A0xa01269bf4c10!2sBulgaria!5e0!3m2!1sen!2sbg!4v1525273172823" width="100%" height="80%" frameBorder="0" style={{ border: 0 }} allowFullScreen></iframe>
                        </div>
                    </div>
                </div>
            </footer>
            <div className="copyright py-4">
                <div className="container">
                    <div className="copyrightgrids row">
                        <div className="col-lg-6 col-12">
                            <p> All rights reserved 2018 ® Design by <a href="https://pokrivniteremonti.com">pokrivniteremonti.com</a></p>
                        </div>
                        <div className="col-lg-6 col-12">
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
