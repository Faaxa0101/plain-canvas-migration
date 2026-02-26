'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useState } from 'react';
import { Phone, ArrowRight, Camera } from 'lucide-react';

const IMAGES = [
    // Ремонти през 2021
    { id: '2021-1', src: 'https://i.ibb.co/yBkyM6p8/2021-1.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2021-2', src: 'https://i.ibb.co/KcYxCzr0/2021-2.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2021-3', src: 'https://i.ibb.co/Q72784KJ/2021-3.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2021-4', src: 'https://i.ibb.co/60YQQyQQ/2021-4.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },
    { id: '2021-5', src: 'https://i.ibb.co/Q7wJqpDv/2021-5.jpg', alt: 'Ремонт на покрив 2021', type: 'repair', tag: '2021' },

    // Ремонт на покриви
    { id: '2020-4', src: 'https://i.ibb.co/HDR4pdgT/2020-4.jpg', alt: 'Ремонт на покрив София', type: 'repair' },
    { id: '2020-5', src: 'https://i.ibb.co/KzLfcJFg/2020-5.jpg', alt: 'Ремонт на покрив Пловдив', type: 'repair' },
    { id: '2020-6', src: 'https://i.ibb.co/KcdPkqVt/2020-6.jpg', alt: 'Ремонт на покрив Варна', type: 'repair' },
    { id: '2020-7', src: 'https://i.ibb.co/0yjq5Qp5/2020-7.jpg', alt: 'Ремонт на покрив Бургас', type: 'repair' },
    { id: '2020-8', src: 'https://i.ibb.co/RGH5vmRp/2020-8.jpg', alt: 'Ремонт на покрив Благоевград', type: 'repair' },
    { id: '2020-9', src: 'https://i.ibb.co/pvhgSZX4/2020-9.jpg', alt: 'Ремонт на покрив Шумен', type: 'repair' },
    { id: '2020-10', src: 'https://i.ibb.co/235K0jY0/2020-10.jpg', alt: 'Ремонт на покрив Враца', type: 'repair' },
    { id: '2020-11', src: 'https://i.ibb.co/qQ8k9ZY/2020-11.jpg', alt: 'Ремонт на покрив Перник', type: 'repair' },
    { id: '2020-12', src: 'https://i.ibb.co/sL7Jnz5/2020-12.jpg', alt: 'Ремонт на покрив Русе', type: 'repair' },
    { id: '2020-13', src: 'https://i.ibb.co/WWBRfCx7/2020-13.jpg', alt: 'Ремонт на покрив Хасково', type: 'repair' },
    { id: 'rp-a1', src: 'https://i.ibb.co/mrRJFsrx/remont-pokrivi-a1.jpg', alt: 'Майстор за покриви', type: 'repair' },
    { id: 'rp-a2', src: 'https://i.ibb.co/zVCMzJ0Y/remont-pokrivi-a2.jpg', alt: 'Ремонт на покриви София цени', type: 'repair' },
    { id: 'rp-a3', src: 'https://i.ibb.co/xSCJf1pR/remont-pokrivi-a3.jpg', alt: 'Изграждане на покрив', type: 'repair' },
    { id: 'rp-a4', src: 'https://i.ibb.co/cSxCkxjV/remont-pokrivi-a4.jpg', alt: 'Цялостен ремонт на покрив', type: 'repair' },
    { id: 'rp-a5', src: 'https://i.ibb.co/MkknKJqz/remont-pokrivi-a5.jpg', alt: 'Ремонт на покриви con керемиди', type: 'repair' },
    { id: 'rp-a6', src: 'https://i.ibb.co/GvPvzHRJ/remont-pokrivi-a6.jpg', alt: 'Майстори за ремонт на покриви', type: 'repair' },
    { id: 'rp-a7', src: 'https://i.ibb.co/230vq8Fc/remont-pokrivi-a7.jpg', alt: 'Ремонт на покриви в страната', type: 'repair' },
    { id: 'rp-a8', src: 'https://i.ibb.co/k2XCtCcY/remont-pokrivi-a8.jpg', alt: 'Професионален ремонт на покрив', type: 'repair' },
    { id: 'rp-a9', src: 'https://i.ibb.co/DgDGp2ZJ/remont-pokrivi-a9.jpg', alt: 'Покривни услуги', type: 'repair' },
    { id: 'rp-a10', src: 'https://i.ibb.co/JWkB5kCP/remont-pokrivi-a10.jpg', alt: 'Качествен ремонт на покриви', type: 'repair' },
    { id: 'rp-a11', src: 'https://i.ibb.co/JF701RpJ/remont-pokrivi-a11.jpg', alt: 'Ремонт на стари покриви', type: 'repair' },
    { id: 'rp-a12', src: 'https://i.ibb.co/DThRzYY/remont-pokrivi-a12.jpg', alt: 'Майстори за покриви Пловдив', type: 'repair' },
    { id: 'rp-a13', src: 'https://i.ibb.co/NgFJCr8p/remont-pokrivi-a13.jpg', alt: 'Ремонт на покриви Варна цени', type: 'repair' },
    { id: 'rp-a14', src: 'https://i.ibb.co/0yCb5vKM/remont-pokrivi-a14.jpg', alt: 'Ремонт на покриви Бургас фирма', type: 'repair' },
    { id: 'rp-a15', src: 'https://i.ibb.co/GfC3qZsg/remont-pokrivi-a15.jpg', alt: 'Ремонт на покриви con гаранция', type: 'repair' },
    { id: 'rp-a16', src: 'https://i.ibb.co/h1sHYPxh/remont-pokrivi-a16.jpg', alt: 'Покривни ремонти София', type: 'repair' },
    { id: 'rp-a17', src: 'https://i.ibb.co/S4NMCtYK/remont-pokrivi-a17.jpg', alt: 'Фирма за ремонт на покриви', type: 'repair' },
    { id: 'rp-a18', src: 'https://i.ibb.co/XZN4rJ2L/remont-pokrivi-a18.jpg', alt: 'Ремонт на покрив цени 2026', type: 'repair' },

    // Хидроизолация на покриви
    { id: 'hydro-a8', src: 'https://i.ibb.co/k2XCtCcY/remont-pokrivi-a8.jpg', alt: 'Хидроизолация на покрив', type: 'hydro' },
    { id: 'hydro-a10', src: 'https://i.ibb.co/JWkB5kCP/remont-pokrivi-a10.jpg', alt: 'Хидроизолация на покриви цени', type: 'hydro' },
    { id: 'hydro-a12', src: 'https://i.ibb.co/DThRzYY/remont-pokrivi-a12.jpg', alt: 'Хидроизолация на плосък покрив', type: 'hydro' },
    { id: 'hydro-a14', src: 'https://i.ibb.co/0yCb5vKM/remont-pokrivi-a14.jpg', alt: 'Полагане на хидроизолация', type: 'hydro' },
    { id: 'hydro-a21', src: 'https://i.ibb.co/HDnbktB7/remont-pokrivi-a21.jpg', alt: 'Хидроизолация con воалит', type: 'hydro' },
    { id: 'hydro-a22', src: 'https://i.ibb.co/6RHzczVT/remont-pokrivi-a22.jpg', alt: 'Хидроизолация на тераси', type: 'hydro' },
    { id: 'hydro-a23', src: 'https://i.ibb.co/pvXVDNL2/remont-pokrivi-a23.jpg', alt: 'Течна гума за покриви', type: 'hydro' },
    { id: 'hydro-a24', src: 'https://i.ibb.co/bMss6DBY/remont-pokrivi-a24.jpg', alt: 'Хидроизолация София', type: 'hydro' },
    { id: 'hydro-a25', src: 'https://i.ibb.co/PZkCstJ2/remont-pokrivi-a25.jpg', alt: 'Хидроизолация Пловдив', type: 'hydro' },
    { id: 'hydro-a26', src: 'https://i.ibb.co/d0nRpRVK/remont-pokrivi-a26.jpg', alt: 'Хидроизолация Варна', type: 'hydro' },
    { id: 'hydro-a27', src: 'https://i.ibb.co/hJWTpyLb/remont-pokrivi-a27.jpg', alt: 'Хидроизолация Бургас', type: 'hydro' },
    { id: 'hydro-a28', src: 'https://i.ibb.co/G35Q4Qhw/remont-pokrivi-a28.jpg', alt: 'Хидроизолация на блок', type: 'hydro' },
];

const CATEGORIES = [
    { id: 'all', name: 'ВИЖ ВСИЧКИ' },
    { id: '2021', name: 'РЕМОНТИ ПРЕЗ 2021' },
    { id: 'repair', name: 'РЕМОНТ НА ПОКРИВИ' },
    { id: 'hydro', name: 'ХИДРОИЗОЛАЦИЯ' },
];

export default function Gallery() {
    const [activeCategory, setActiveCategory] = useState('all');

    const filteredImages = activeCategory === 'all' 
        ? IMAGES 
        : activeCategory === '2021'
            ? IMAGES.filter(img => img.tag === '2021')
            : IMAGES.filter(img => img.type === activeCategory);

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            {/* Gallery Header Section */}
            <div className="pt-20 sm:pt-24 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-[#efc802] mb-6">Доказано Качество</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4 leading-tight">
                        Реализирани Обекти
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Разгледайте нашите проекти за ремонт на покриви и хидроизолация в София, Варна, Бургас, Пловдив и цялата страна.
                    </p>
                </div>
            </div>

            {/* Category Filter Section */}
            <div className="bg-white border-b border-slate-100">
                <div className="container mx-auto px-4 py-6 sm:py-8">
                    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-5 py-3 sm:px-8 sm:py-4 rounded-full font-black text-[10px] sm:text-sm uppercase tracking-tight transition-all duration-300 active:scale-95 ${
                                    activeCategory === cat.id
                                    ? 'bg-[#efc802] text-white shadow-xl shadow-[#efc802]/20 scale-105'
                                    : 'text-slate-900 hover:text-[#efc802] bg-slate-50'
                                }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Gallery Grid */}
            <section className="py-12 sm:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
                        {filteredImages.map((img) => (
                            <div 
                                key={img.id} 
                                className="group relative aspect-square rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden bg-white shadow-xl border border-slate-100 animate-in fade-in zoom-in duration-500"
                            >
                                <img 
                                    src={img.src} 
                                    alt={img.alt} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                />
                                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center p-6 sm:p-8 backdrop-blur-[2px]">
                                    <Camera className="w-8 h-8 sm:w-12 sm:h-12 text-[#efc802] mb-4 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500" />
                                    <span className="text-white font-black text-center uppercase tracking-tighter text-base sm:text-lg leading-tight transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                                        {img.alt}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    {filteredImages.length === 0 && (
                        <div className="text-center py-20">
                            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Camera className="w-8 h-8 sm:w-10 sm:h-10 text-slate-300" />
                            </div>
                            <p className="text-slate-400 font-black uppercase tracking-widest text-xs sm:text-sm">Галерията се обновява...</p>
                            <p className="text-slate-400 font-medium mt-2 text-sm">Очаквайте скоро новите ни проекти.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* High-Conversion CTA Section */}
            <section className="py-16 sm:py-24 bg-white border-t border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto bg-slate-900 rounded-[2rem] sm:rounded-[3rem] p-8 sm:p-16 md:p-20 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute bottom-0 right-0 w-64 sm:w-80 h-64 sm:h-80 bg-[#efc802]/10 rounded-full blur-[80px] sm:blur-[100px] translate-x-1/4 translate-y-1/4"></div>
                        
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-12 relative z-10">
                            <div className="text-center lg:text-left">
                                <h2 className="text-2xl sm:text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter leading-tight">
                                    Харесва ли ви <br className="hidden sm:block" />
                                    <span className="text-[#efc802]">работата ни?</span>
                                </h2>
                                <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-md mx-auto lg:mx-0">
                                    Вашият покрив може да бъде следващият ни успех. Обслужваме София, Пловдив, Варна и Бургас.
                                </p>
                            </div>
                            
                            <div className="flex flex-col gap-4 w-full lg:w-auto">
                                <a 
                                    href="tel:+359892041499" 
                                    className="flex items-center justify-center gap-3 bg-[#efc802] text-black px-8 py-4 sm:px-10 sm:py-6 rounded-2xl font-black text-lg sm:text-xl hover:scale-[1.02] transition-all shadow-xl active:scale-95"
                                >
                                    <Phone className="w-5 h-5 sm:w-6 h-6" />
                                    0892 041 499
                                </a>
                                <a 
                                    href="/kontakti" 
                                    className="flex items-center justify-center gap-3 bg-white/10 text-white px-8 py-4 sm:px-10 sm:py-6 rounded-2xl font-black text-lg sm:text-xl hover:bg-white/20 transition-all border border-white/20 active:scale-95"
                                >
                                    КОНТАКТИ <ArrowRight className="w-5 h-5 sm:w-6 h-6 text-[#efc802]" />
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