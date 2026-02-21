import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Реализирани Обекти - Галерия",
    description: "Разгледайте нашите успешно завършени проекти за ремонт на покриви, хидроизолация и изграждане на нови покривни конструкции в цяла България.",
};

export default function Gallery() {
    const images = [
        { id: '1', type: 'cat-item-3', src: '/images/2021-1.jpg', alt: 'Професионален ремонт на покрив 2021 - Ирис Билд' },
        { id: '2', type: 'cat-item-3', src: '/images/2021-2.jpg', alt: 'Завършен покрив с керемиди 2021' },
        { id: '3', type: 'cat-item-3', src: '/images/2021-3.jpg', alt: 'Майсторско изпълнение на покрив 2021' },
        { id: '4', type: 'cat-item-3', src: '/images/2021-4.jpg', alt: 'Детайл от ремонт на покрив 2021' },
        { id: '5', type: 'cat-item-3', src: '/images/2021-5.jpg', alt: 'Цялостен ремонт на покрив 2021' },
        { id: '6', type: 'cat-item-1', src: '/images/remont-pokrivi-a1.jpg', alt: 'Ремонт на скатен покрив София' },
        { id: '7', type: 'cat-item-1', src: '/images/2020-1.jpg', alt: 'Ремонт на покрив на къща 2020' },
    ];

    return (
        <>
            <Header />
            <div className="inner-banner"></div>
            <section className="wthree-row w3-gallery py-sm-5 py-3" id="section3">
                <div className="container-fluid py-md-5 py-3 text-center">
                    <h1 className="heading text-center text-capitalize mb-5 font-black text-3xl">РЕАЛИЗИРАНИ ОБЕКТИ</h1>
                    <ul className="portfolio-area clearfix grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-4">
                        {images.map((img) => (
                            <li key={img.id} className="portfolio-item2 overflow-hidden rounded-2xl shadow-lg group">
                                <div className="relative aspect-square">
                                    <img 
                                        src={img.src} 
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                                        alt={img.alt} 
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <span className="text-white font-bold px-4 text-center">{img.alt}</span>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
            <Footer />
        </>
    );
}
