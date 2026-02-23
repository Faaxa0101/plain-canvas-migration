import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';
import { Phone, ArrowRight, Camera } from 'lucide-react';

export const metadata: Metadata = {
    title: "Галерия ремонт на покриви София, Пловдив, Варна - Нашите обекти",
    description: "Разгледайте снимки от нашите завършени обекти за ремонт на покриви в София, Пловдив, Варна и Бургас. Доказано качество и професионализъм.",
    keywords: [
        "ремонт на покриви снимки", 
        "галерия ремонт на покриви", 
        "завършени обекти покриви"
    ],
};

export default function Gallery() {
    const images = [
        { id: '1', type: 'cat-item-3', src: '/images/2021-1.jpg', alt: 'Ремонт на покриви София 2021' },
        { id: '2', type: 'cat-item-3', src: '/images/2021-2.jpg', alt: 'Ремонт на покриви Пловдив 2021' },
        { id: '3', type: 'cat-item-3', src: '/images/2021-3.jpg', alt: 'Ремонт на покриви Варна 2021' },
        { id: '4', type: 'cat-item-3', src: '/images/2021-4.jpg', alt: 'Ремонт на покриви Бургас 2021' },
        { id: '5', type: 'cat-item-3', src: '/images/2021-5.jpg', alt: 'Ремонт на покриви Благоевград 2021' },
        { id: '6', type: 'cat-item-1', src: '/images/remont-pokrivi-a1.jpg', alt: 'Ремонт на покриви Шумен' },
        { id: '7', type: 'cat-item-1', src: '/images/2020-1.jpg', alt: 'Ремонт на покриви Враца' },
        { id: '8', type: 'cat-item-1', src: '/images/2020-4.jpg', alt: 'Качествен ремонт на покриви' },
        { id: '9', type: 'cat-item-1', src: '/images/2020-5.jpg', alt: 'Майстори за ремонт на покриви' },
        { id: '10', type: 'cat-item-1', src: '/images/2020-6.jpg', alt: 'Изграждане на нови покриви' },
        { id: '11', type: 'cat-item-1', src: '/images/2020-7.jpg', alt: 'Хидроизолация на покриви' },
        { id: '12', type: 'cat-item-1', src: '/images/2020-8.jpg', alt: 'Ремонт на покриви цени' },
        { id: '13', type: 'cat-item-1', src: '/images/2020-9.jpg', alt: 'Покривни ремонти България' },
        { id: '14', type: 'cat-item-1', src: '/images/2020-10.jpg', alt: 'Ремонт на покрив на къща' },
        { id: '15', type: 'cat-item-1', src: '/images/2020-11.jpg', alt: 'Спешен ремонт на покрив' },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            {/* Gallery Header Section */}
            <div className="pt-32 pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#ecc805]/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black tracking-widest uppercase text-[#ecc805] mb-6">Нашите Проекти</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">
                        Реализирани Обекти
                    </h1>
                    <p className="text-slate-400 text-lg font-medium max-w-2xl mx-auto">
                        Разгледайте нашите проекти за ремонт на покриви в София, Варна, Бургас, Пловдив и цялата страна.
                    </p>
                </div>
            </div>

            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {images.map((img) => (
                            <div 
                                key={img.id} 
                                className="group relative aspect-square rounded-[2.5rem] overflow-hidden bg-white shadow-xl border border-slate-100"
                            >
                                <img 
                                    src={img.src} 
                                    alt={img.alt} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                />
                                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-8 backdrop-blur-[2px]">
                                    <Camera className="w-12 h-12 text-[#ecc805] mb-4 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500" />
                                    <span className="text-white font-black text-center uppercase tracking-tighter text-lg leading-tight transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                                        {img.alt}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* High-Conversion CTA Section */}
            <section className="py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#ecc805]/10 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4"></div>
                        
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
                            <div className="text-center lg:text-left">
                                <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase tracking-tighter leading-tight">
                                    Харесва ли ви <br />
                                    <span className="text-[#ecc805]">работата ни?</span>
                                </h2>
                                <p className="text-slate-400 text-lg font-medium max-w-md mx-auto lg:mx-0">
                                    Вашият покрив може да бъде следващият ни успех. Обслужваме София, Пловдив, Варна и Бургас.
                                </p>
                            </div>
                            
                            <div className="flex flex-col gap-4 w-full lg:w-auto">
                                <a 
                                    href="tel:+359892041499" 
                                    className="flex items-center justify-center gap-3 bg-[#ecc805] text-black px-10 py-6 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-xl active:scale-95"
                                >
                                    <Phone className="w-6 h-6" />
                                    0892 041 499
                                </a>
                                <a 
                                    href="/kontakti" 
                                    className="flex items-center justify-center gap-3 bg-white/10 text-white px-10 py-6 rounded-2xl font-black text-xl hover:bg-white/20 transition-all border border-white/20"
                                >
                                    СВЪРЖЕТЕ СЕ С НАС <ArrowRight className="w-6 h-6 text-[#ecc805]" />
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
