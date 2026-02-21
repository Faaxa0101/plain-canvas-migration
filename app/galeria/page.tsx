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
        { id: '8', type: 'cat-item-1', src: '/images/2020-4.jpg', alt: 'ремонт на покриви' },
        { id: '9', type: 'cat-item-1', src: '/images/2020-5.jpg', alt: 'ремонт на покриви' },
        { id: '10', type: 'cat-item-1', src: '/images/2020-6.jpg', alt: 'ремонт на покриви' },
        { id: '11', type: 'cat-item-1', src: '/images/2020-7.jpg', alt: 'ремонт на покриви' },
        { id: '12', type: 'cat-item-1', src: '/images/2020-8.jpg', alt: 'ремонт на покриви' },
        { id: '13', type: 'cat-item-1', src: '/images/2020-9.jpg', alt: 'ремонт на покриви' },
        { id: '14', type: 'cat-item-1', src: '/images/2020-10.jpg', alt: 'ремонт на покриви' },
        { id: '15', type: 'cat-item-1', src: '/images/2020-11.jpg', alt: 'ремонт на покриви' },
        { id: '16', type: 'cat-item-1', src: '/images/2020-12.jpg', alt: 'ремонт на покриви' },
        { id: '17', type: 'cat-item-1', src: '/images/2020-13.jpg', alt: 'ремонт на покриви' },
        { id: '18', type: 'cat-item-1', src: '/images/remont-pokrivi-a2.jpg', alt: 'ремонт на покриви' },
        { id: '19', type: 'cat-item-1', src: '/images/remont-pokrivi-a3.jpg', alt: 'ремонт на покриви' },
        { id: '20', type: 'cat-item-1', src: '/images/remont-pokrivi-a4.jpg', alt: 'ремонт на покриви' },
        { id: '21', type: 'cat-item-2', src: '/images/remont-pokrivi-a8.jpg', alt: 'Хидроизолация на покриви' },
        { id: '22', type: 'cat-item-1', src: '/images/remont-pokrivi-a5.jpg', alt: 'ремонт на покриви' },
        { id: '23', type: 'cat-item-1', src: '/images/remont-pokrivi-a6.jpg', alt: 'ремонт на покриви' },
        { id: '24', type: 'cat-item-1', src: '/images/remont-pokrivi-a7.jpg', alt: 'ремонт на покриви' },
        { id: '25', type: 'cat-item-1', src: '/images/remont-pokrivi-a8.jpg', alt: 'ремонт на покриви' },
        { id: '26', type: 'cat-item-2', src: '/images/remont-pokrivi-a10.jpg', alt: 'Хидроизолация на покриви' },
        { id: '27', type: 'cat-item-2', src: '/images/remont-pokrivi-a12.jpg', alt: 'Хидроизолация на покриви' },
        { id: '28', type: 'cat-item-1', src: '/images/remont-pokrivi-a9.jpg', alt: 'ремонт на покриви' },
        { id: '29', type: 'cat-item-2', src: '/images/remont-pokrivi-a14.jpg', alt: 'Хидроизолация на покриви' },
        { id: '30', type: 'cat-item-1', src: '/images/remont-pokrivi-a10.jpg', alt: 'ремонт на покриви' },
        { id: '31', type: 'cat-item-1', src: '/images/remont-pokrivi-a11.jpg', alt: 'ремонт на покриви' },
        { id: '32', type: 'cat-item-1', src: '/images/remont-pokrivi-a12.jpg', alt: 'ремонт на покриви' },
        { id: '33', type: 'cat-item-1', src: '/images/remont-pokrivi-a13.jpg', alt: 'ремонт на покриви' },
        { id: '34', type: 'cat-item-2', src: '/images/remont-pokrivi-a21.jpg', alt: 'Хидроизолация на покриви' },
        { id: '35', type: 'cat-item-1', src: '/images/remont-pokrivi-a14.jpg', alt: 'ремонт на покриви' },
        { id: '36', type: 'cat-item-2', src: '/images/remont-pokrivi-a22.jpg', alt: 'Хидроизолация на покриви' },
        { id: '37', type: 'cat-item-2', src: '/images/remont-pokrivi-a23.jpg', alt: 'Хидроизолация на покриви' },
        { id: '38', type: 'cat-item-1', src: '/images/remont-pokrivi-a15.jpg', alt: 'ремонт на покриви' },
        { id: '39', type: 'cat-item-1', src: '/images/remont-pokrivi-a16.jpg', alt: 'ремонт на покриви' },
        { id: '40', type: 'cat-item-1', src: '/images/remont-pokrivi-a17.jpg', alt: 'ремонт на покриви' },
        { id: '41', type: 'cat-item-2', src: '/images/remont-pokrivi-a24.jpg', alt: 'Хидроизолация на покриви' },
        { id: '42', type: 'cat-item-1', src: '/images/remont-pokrivi-a18.jpg', alt: 'ремонт на покриви' },
        { id: '43', type: 'cat-item-2', src: '/images/remont-pokrivi-a25.jpg', alt: 'Хидроизолация на покриви' },
        { id: '44', type: 'cat-item-2', src: '/images/remont-pokrivi-a26.jpg', alt: 'Хидроизолация на покриви' },
        { id: '45', type: 'cat-item-2', src: '/images/remont-pokrivi-a27.jpg', alt: 'Хидроизолация на покриви' },
        { id: '46', type: 'cat-item-2', src: '/images/remont-pokrivi-a28.jpg', alt: 'Хидроизолация на покриви' },
    ];

    return (
        <>
            <Header />

            <div className="inner-banner"></div>

            <section className="wthree-row w3-gallery py-sm-5 py-3" id="section3">
                <div className="container-fluid py-md-5 py-3 text-center">
                    <h3 className="heading text-center text-capitalize mb-5">РЕАЛИЗИРАНИ ОБЕКТИ</h3>
                    <ul className="portfolio-categ filter mb-5 text-center">
                        <li className="port-filter all active">
                            <a href="#">ВИЖ ВСИЧКИ</a>
                        </li>
                        <li className="cat-item-3">
                            <a href="#" title="Category 3">РЕМОНТИ ПРЕЗИ 2021</a>
                        </li>
                        <li className="cat-item-1">
                            <a href="#" title="Category 1">РЕМОНТ НА ПОКРИВИ</a>
                        </li>
                        <li className="cat-item-2">
                            <a href="#" title="Category 2">ХИДРОИЗОЛАЦИЯ НА ПОКРИВИ</a>
                        </li>
                    </ul>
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
