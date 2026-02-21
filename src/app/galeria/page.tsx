import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Gallery() {
    const images = [
        { id: '1', type: 'cat-item-3', src: '/images/2021-1.jpg', alt: 'ремонт на покриви' },
        { id: '2', type: 'cat-item-3', src: '/images/2021-2.jpg', alt: 'ремонт на покриви' },
        { id: '3', type: 'cat-item-3', src: '/images/2021-3.jpg', alt: 'ремонт на покриви' },
        { id: '4', type: 'cat-item-3', src: '/images/2021-4.jpg', alt: 'ремонт на покриви' },
        { id: '5', type: 'cat-item-3', src: '/images/2021-5.jpg', alt: 'ремонт на покриви' },
        { id: '6', type: 'cat-item-1', src: '/images/remont-pokrivi-a1.jpg', alt: 'ремонт на покриви' },
        { id: '7', type: 'cat-item-1', src: '/images/2020-1.jpg', alt: 'ремонт на покриви' },
    ];

    return (
        <>
            <Header />
            <div className="inner-banner"></div>
            <section className="wthree-row w3-gallery py-sm-5 py-3" id="section3">
                <div className="container-fluid py-md-5 py-3 text-center">
                    <h3 className="heading text-center text-capitalize mb-5">РЕАЛИЗИРАНИ ОБЕКТИ</h3>
                    <ul className="portfolio-area clearfix">
                        {images.map((img) => (
                            <li key={img.id} className="portfolio-item2" data-id={`id-${img.id}`} data-type={img.type}>
                                <div>
                                    <span className="image-block img-hover">
                                        <a className="image-zoom" href={img.src} data-gal="prettyPhoto[gallery]">
                                            <img src={img.src} className="img-fluid w3layouts agileits" alt={img.alt} />
                                        </a>
                                    </span>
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
