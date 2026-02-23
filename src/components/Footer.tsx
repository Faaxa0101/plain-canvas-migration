
import Link from 'next/link';
import { Phone, Mail, MapPin, ChevronRight } from 'lucide-react';

export default function Footer() {
    return (
        <>
            <footer className="bg-slate-900 text-white pt-20 pb-10">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        <div>
                            <h3 className="text-xl font-black mb-8 uppercase tracking-tighter">ВРЪЗКА С НАС</h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <Phone className="w-5 h-5 text-[#ecc805] shrink-0 mt-1" />
                                    <div>
                                        <p className="text-white/70 text-sm font-bold uppercase tracking-widest mb-1">Обадете ни се</p>
                                        <a href="tel:+359892041499" className="text-lg font-black hover:text-[#ecc805] transition-colors">0892 041 499</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Mail className="w-5 h-5 text-[#ecc805] shrink-0 mt-1" />
                                    <div>
                                        <p className="text-white/70 text-sm font-bold uppercase tracking-widest mb-1">Пишете ни</p>
                                        <a href="mailto:elisacvetkova@abv.bg" className="text-lg font-black hover:text-[#ecc805] transition-colors break-all">elisacvetkova@abv.bg</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xl font-black mb-8 uppercase tracking-tighter">БЪРЗИ ВРЪЗКИ</h3>
                            <div className="flex flex-col gap-4">
                                <Link className="flex items-center gap-2 font-bold hover:text-[#ecc805] transition-colors" href="/">
                                    <ChevronRight className="w-4 h-4 text-[#ecc805]" /> НАЧАЛО
                                </Link>
                                <Link className="flex items-center gap-2 font-bold hover:text-[#ecc805] transition-colors" href="/services">
                                    <ChevronRight className="w-4 h-4 text-[#ecc805]" /> УСЛУГИ
                                </Link>
                                <Link className="flex items-center gap-2 font-bold hover:text-[#ecc805] transition-colors" href="/za-nas">
                                    <ChevronRight className="w-4 h-4 text-[#ecc805]" /> ЗА НАС
                                </Link>
                                <Link className="flex items-center gap-2 font-bold hover:text-[#ecc805] transition-colors" href="/ceni">
                                    <ChevronRight className="w-4 h-4 text-[#ecc805]" /> ЦЕНИ
                                </Link>
                                <Link className="flex items-center gap-2 font-bold hover:text-[#ecc805] transition-colors" href="/galeria">
                                    <ChevronRight className="w-4 h-4 text-[#ecc805]" /> ГАЛЕРИЯ
                                </Link>
                                <Link className="flex items-center gap-2 font-bold hover:text-[#ecc805] transition-colors" href="/blog">
                                    <ChevronRight className="w-4 h-4 text-[#ecc805]" /> БЛОГ
                                </Link>
                                <Link className="flex items-center gap-2 font-bold hover:text-[#ecc805] transition-colors" href="/kontakti">
                                    <ChevronRight className="w-4 h-4 text-[#ecc805]" /> КОНТАКТИ
                                </Link>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xl font-black mb-8 uppercase tracking-tighter">ПОЛЕЗНО</h3>
                            <div className="space-y-4 text-white/80 font-medium">
                                <p>Можем да изготвим оферта за ремонт по телефона.</p>
                                <p className="pt-4 border-t border-white/10">Обадете ни се за да реализираме безплатен оглед.</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-xl font-black mb-8 uppercase tracking-tighter">КЪДЕ РАБОТИМ?</h3>
                            <div className="rounded-2xl overflow-hidden border border-white/10 h-48 grayscale hover:grayscale-0 transition-all duration-500">
                                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1500793.338685056!2d24.422323399278245!3d42.71987443489941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40a8fec1c85bf089%3A0xa01269bf4c10!2sBulgaria!5e0!3m2!1sen!2sbg!4v1525273172823" width="100%" height="100%" frameBorder="0" style={{ border: 0 }} allowFullScreen></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
            <div className="bg-black py-8 border-t border-white/5">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-white text-sm font-bold">
                    <p>© 2026 made by <a href="https://maistor.faaxa.com" className="text-white hover:text-[#ecc805] transition-colors">maistor.faaxa.com</a></p>
                </div>
            </div>
        </>
    );
}
