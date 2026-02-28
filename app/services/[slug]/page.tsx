import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, CheckCircle2, ShieldCheck, ArrowLeft, ArrowRight, Clock, Award, Hammer, Droplets, Construction, Wind, Home, Zap } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const SERVICE_DATA: Record<string, any> = {
    'remont-na-pokrivi': {
        title: 'Професионален Ремонт на Покриви - София и Цяла България',
        icon: Hammer,
        category: 'Ремонт на Покриви',
        image: 'https://i.ibb.co/gFP32yXN/Gemini-Generated-Image-i1yem2i1yem2i1ye.png',
        description: 'Цялостен ремонт на покриви с 15 години гаранция. Експертно пренареждане на керемиди и ремонт на конструкции.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Ремонтът на покрива е критична инвестиция за сигурността на Вашия дом. В ИРИС БИЛД ИНЖЕНЕРИНГ съчетаваме 15-годишен опит с най-модерните технологии за <strong>ремонт на покриви в София</strong>, Пловдив и страната.</p>
            
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Защо да не отлагате ремонта?</h2>
            <p class="mb-6">Малкият теч днес е разрушена конструкция утре. Влагата води до гниене на дървените греди и поява на опасен мухъл. Ние предлагаме безплатна диагностика, за да установим точното състояние на Вашия покрив.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Нашият Технологичен Процес</h2>
            <ul class="space-y-4 mb-8">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Инспекция и почистване:</strong> Пълно разкриване на стария покрив и почистване на прах и наслоявания.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Ремонт на конструкцията:</strong> Подмяна на изгнили греди и укрепване на носещата система.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Хидроизолация:</strong> Полагане на висококачествено дифузно фолио (дишаща мембрана).</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Двойна летвена скара:</strong> Осигурява необходимата вентилация под керемидите.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Пренареждане на керемиди:</strong> Използваме сертифицирани материали от <strong>Bramac</strong> и <strong>Tondach</strong>.</li>
            </ul>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Регионално покритие и Цени</h2>
            <p>Обслужваме всички големи градове и малки населени места. Вижте нашите актуални <a href="/ceni" class="text-[#efc802] font-black underline">цени за ремонт на покриви</a> и изберете пакета, който отговаря на Вашия бюджет.</p>
        `
    },
    'hidroizolacia': {
        title: 'Хидроизолация на Покриви и Тераси - Спрете Течовете Завинаги',
        icon: Droplets,
        category: 'Хидроизолация',
        image: 'https://i.ibb.co/Y4VpWJMY/Gemini-Generated-Image-v693hlv693hlv693.png',
        description: 'Качествена хидроизолация за плоски и скатни покриви. Газопламъчно лепене и течна гума.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Влагата е най-големият враг на сградата. Нашата <strong>хидроизолация на покриви в София</strong> и страната гарантира 100% херметичност и дълготрайна защита.</p>
            
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Видове хидроизолационни системи</h2>
            <p class="mb-6">Изборът на материал зависи от типа на покрива. Ние работим с водещи марки като General Membrane и чешки воалит.</p>
            <ul class="space-y-4 mb-8">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Битумна хидроизолация:</strong> Класическо газопламъчно лепене на воалит с посипка за UV защита.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Течна гума:</strong> Иновативно безшевно покритие, идеално за тераси и сложни геометрии.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Мембрани за плоски покриви:</strong> Специализирани решения за жилищни блокове и индустриални халета.</li>
            </ul>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Гарантирано Качество</h2>
            <p>Всяка хидроизолация се полага върху перфектно подготвена и грундирана основа. Предлагаме до 15 години писмена гаранция. За повече информация, разгледайте нашите <a href="/services/remont-na-pokrivi" class="text-[#efc802] font-black underline">услуги за ремонт</a> или се свържете с нас за <a href="/kontakti" class="text-[#efc802] font-black underline">безплатен оглед</a>.</p>
        `
    },
    'novi-pokrivi': {
        title: 'Изграждане на Нови Покриви - Дърво и Метал',
        icon: Construction,
        category: 'Нови Покриви',
        image: 'https://i.ibb.co/35XdVJFX/Gemini-Generated-Image-k8g4yjk8g4yjk8g4.png',
        description: 'Проектиране и изграждане на изцяло нови покривни конструкции с доживотна здравина.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Изграждането на нов покрив изисква прецизност и инженерна мисъл. ИРИС БИЛД ИНЖЕНЕРИНГ е лидер в <strong>изграждането на покриви в София</strong> и цяла България.</p>
            
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Цялостни решения от А до Я</h2>
            <p class="mb-6">Ние поемаме обекта от гола плоча до поставянето на последния капак. Включваме проектиране, доставка на материали и монтаж.</p>
            <ul class="space-y-4 mb-8">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Дървени конструкции:</strong> Използваме само сух и импрегниран дървен материал.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Метални покриви:</strong> Монтаж на метални керемиди и трапецовидна ламарина с антикорозионно покритие.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Мансардни нива:</strong> Изграждане на обитаеми подпокривни пространства.</li>
            </ul>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Модерни материали</h2>
            <p>Работим с най-добрите в бранша, за да осигурим здравина, която устоява на времето. Научете повече за нашите <a href="/ceni" class="text-[#efc802] font-black underline">ценови предложения за нови покриви</a>.</p>
        `
    },
    'tenekedjiiski-uslugi': {
        title: 'Тенекеджийски Услуги и Водосточни Системи',
        icon: Wind,
        category: 'Тенекеджийски Услуги',
        image: 'https://i.ibb.co/ksTQ26zq/image.png',
        description: 'Професионално обшиване на комини, бордове и монтаж на безшевни улуци.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Правилното отводняване е ключът към сухия дом. Нашите <strong>тенекеджийски услуги в София</strong> обхващат всичко от улука до обшивката на комина.</p>
            
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Прецизност в детайлите</h2>
            <p class="mb-6">Металните детайли са най-уязвимите места на един покрив. Ние гарантираме безупречно изпълнение.</p>
            <ul class="space-y-4 mb-8">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Безшевни улуци:</strong> Американски тип улуци без снадки, които предотвратяват протичането.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Обшиване на комини:</strong> Прецизна работа с поцинкована или пластифицирана ламарина.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Подулучни и надулучни поли:</strong> Пълна защита на челните дъски и стрехите.</li>
            </ul>

            <p>Тенекеджийството често е финалният етап на всеки <a href="/services/remont-na-pokrivi" class="text-[#efc802] font-black underline">ремонт на покрив</a>. Свържете се с нас за консултация.</p>
        `
    },
    'nadstroika-na-tavani': {
        title: 'Надстройка на Тавани и Мансарди',
        icon: Home,
        category: 'Надстройка на Тавани',
        image: 'https://i.ibb.co/XxDmhzrB/Gemini-Generated-Image-9gh9989gh9989gh9.png',
        description: 'Превърнете стария таван в модерно жилищно пространство чрез повдигане и надстройка.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Имате нужда от повече пространство? Изберете <strong>надстройка на таван</strong>. Ние трансформираме неизползваеми тавански помещения в светли и уютни мансарди.</p>
            
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Процес на реновиране</h2>
            <p class="mb-6">Това е сложен процес, който включва повдигане на нивата, нова изолация и укрепване.</p>
            <ul class="space-y-4 mb-8">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Повдигане на покрива:</strong> Увеличаване на полезната височина на помещението.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Топлоизолация:</strong> Полагане на минерална вата за енергийна ефективност.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Гипсокартон и финишни работи:</strong> Подготовка за боядисване и настилки.</li>
            </ul>

            <p>Този тип проекти изискват сериозна <a href="/services/hidroizolacia" class="text-[#efc802] font-black underline">хидроизолация</a> и опитен екип. Вижте нашите <a href="/galeria" class="text-[#efc802] font-black underline">реализирани обекти</a> за вдъхновение.</p>
        `
    },
    'avariini-remonti': {
        title: 'Аварийни Ремонти на Покриви - 24/7 Реакция',
        icon: ShieldCheck,
        category: 'Аварийни Ремонти',
        image: 'https://i.ibb.co/VphR6hPd/Gemini-Generated-Image-hhvprehhvprehhvp.png',
        description: 'Спешна помощ при течове и бури. Отстраняване на проблема в рамките на 24 часа.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">При внезапен теч всяка минута е важна. ИРИС БИЛД ИНЖЕНЕРИНГ предлага <strong>аварийни ремонти на покриви в София</strong> с експресна мобилизация.</p>
            
            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Спешни услуги</h2>
            <p class="mb-6">Ние сме на разположение денонощно, за да защитим Вашето имущество.</p>
            <ul class="space-y-4 mb-8">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Локализиране на теча:</strong> Професионална диагностика на проблемните зони.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Временно покритие:</strong> Спиране на водата до извършване на основен ремонт.</li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black">✓</span> <strong>Бърза поправка:</strong> Смяна на счупени керемиди или повредени улуци веднага.</li>
            </ul>

            <p>Не чакайте щетите да се разраснат. <a href="tel:+359892041499" class="text-[#efc802] font-black underline">Обадете се сега</a> за незабавна помощ!</p>
        `
    }
};

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const slug = (await params).slug;
    const service = SERVICE_DATA[slug];
    if (!service) return { title: 'Service Not Found' };

    return {
        title: `${service.title} | ИРИС БИЛД`,
        description: service.description,
    };
}

export default async function ServicePage({ params }: { params: any }) {
    const slug = (await params).slug;
    const service = SERVICE_DATA[slug];

    if (!service) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-28 sm:pt-32 pb-16 bg-white">
                <div className="container mx-auto px-4">
                    <Link 
                        href="/services" 
                        className="inline-flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-[#efc802] mb-12 group transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Назад към всички услуги
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* MAIN CONTENT COLUMN */}
                        <div className="lg:col-span-8">
                            <span className="bg-[#efc802]/10 text-[#efc802] px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 inline-block">
                                {service.category}
                            </span>
                            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 uppercase tracking-tighter leading-[1.1]">
                                {service.title}
                            </h1>

                            <div className="grid grid-cols-3 gap-4 mb-12 bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
                                <div className="text-center">
                                    <Award className="w-8 h-8 text-[#efc802] mx-auto mb-2" />
                                    <span className="block text-[10px] font-black uppercase tracking-tight text-slate-900 leading-none">15г. Гаранция</span>
                                </div>
                                <div className="text-center border-x border-slate-200">
                                    <ShieldCheck className="w-8 h-8 text-[#efc802] mx-auto mb-2" />
                                    <span className="block text-[10px] font-black uppercase tracking-tight text-slate-900 leading-none">Сертифициран екип</span>
                                </div>
                                <div className="text-center">
                                    <Clock className="w-8 h-8 text-[#efc802] mx-auto mb-2" />
                                    <span className="block text-[10px] font-black uppercase tracking-tight text-slate-900 leading-none">24/7 Реакция</span>
                                </div>
                            </div>

                            <div className="rounded-[3rem] overflow-hidden mb-12 shadow-2xl border-8 border-slate-50 group">
                                <img 
                                    src={service.image} 
                                    alt={service.title} 
                                    className="w-full object-cover aspect-video group-hover:scale-105 transition-transform duration-700" 
                                />
                            </div>

                            <div 
                                className="text-slate-600 font-medium leading-relaxed text-lg
                                    prose-strong:text-slate-900 prose-strong:font-black
                                    prose-a:text-[#efc802] prose-a:font-black prose-a:no-underline hover:prose-a:underline
                                "
                                dangerouslySetInnerHTML={{ __html: service.content }}
                            />

                            {/* MOBILE ONLY CTA */}
                            <div className="mt-16 p-8 bg-[#efc802] rounded-[2.5rem] lg:hidden">
                                <h3 className="text-xl font-black mb-4 uppercase tracking-tight text-black">Нуждаете се от цена веднага?</h3>
                                <a 
                                    href="tel:+359892041499" 
                                    className="flex items-center justify-center gap-3 bg-black text-white w-full py-5 rounded-2xl font-black text-sm active:scale-95 transition-transform"
                                >
                                    <Phone className="w-5 h-5" /> 0892 041 499
                                </a>
                            </div>
                        </div>

                        {/* SIDEBAR COLUMN */}
                        <div className="lg:col-span-4 space-y-8">
                            <div className="sticky top-24">
                                <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#efc802]/10 rounded-full blur-3xl"></div>
                                    <h3 className="text-2xl font-black mb-8 uppercase tracking-tighter">Защо Ирис Билд?</h3>
                                    
                                    <div className="space-y-8 mb-10">
                                        <div className="flex gap-4">
                                            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                                <Zap className="w-6 h-6 text-[#efc802]" />
                                            </div>
                                            <div>
                                                <h4 className="font-black text-sm uppercase tracking-tight mb-1">Експресност</h4>
                                                <p className="text-xs text-slate-400 font-medium">Оглед до 24ч. Започване до 3 дни.</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                                <ShieldCheck className="w-6 h-6 text-[#efc802]" />
                                            </div>
                                            <div>
                                                <h4 className="font-black text-sm uppercase tracking-tight mb-1">Пълна Гаранция</h4>
                                                <p className="text-xs text-slate-400 font-medium">15 години писмена гаранция.</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                                                <Award className="w-6 h-6 text-[#efc802]" />
                                            </div>
                                            <div>
                                                <h4 className="font-black text-sm uppercase tracking-tight mb-1">Топ Материали</h4>
                                                <p className="text-xs text-slate-400 font-medium">Работим само със сертифицирани марки.</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <p className="text-center text-[10px] font-black uppercase tracking-[0.2em] text-[#efc802]">Експерт на линия 24/7</p>
                                        <a 
                                            href="tel:+359892041499" 
                                            className="flex items-center justify-center gap-3 bg-[#efc802] text-black w-full py-6 rounded-2xl font-black text-xl hover:scale-[1.02] transition-all shadow-xl active:scale-95"
                                        >
                                            <Phone className="w-6 h-6" />
                                            0892 041 499
                                        </a>
                                        <Link 
                                            href="/kontakti" 
                                            className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all"
                                        >
                                            Заяви безплатен оглед <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FINAL CTA SECTION */}
            <section className="py-24 bg-slate-50 border-t border-slate-100">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-5xl mx-auto bg-white rounded-[3rem] p-12 md:p-24 shadow-xl border border-slate-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-[#efc802]/5 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2"></div>
                        
                        <span className="inline-flex items-center gap-2 bg-slate-100 px-6 py-2 rounded-full text-xs font-black tracking-widest uppercase text-slate-500 mb-10">Готови ли сте да започнем?</span>
                        <h2 className="text-4xl md:text-7xl font-black text-slate-900 mb-10 uppercase tracking-tighter leading-[0.9]">
                            Не позволявайте на <br /> теча да <span className="text-[#efc802]">разруши дома Ви</span>
                        </h2>
                        <p className="text-slate-500 text-lg sm:text-xl mb-14 font-medium max-w-2xl mx-auto leading-relaxed">
                            Обадете се още днес за професионална консултация. Ние гарантираме коректност, бързина и най-добро съотношение цена-качество в България.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                            <a 
                                href="tel:+359892041499" 
                                className="w-full sm:w-auto flex items-center justify-center gap-4 bg-slate-900 text-white px-12 py-7 rounded-2xl font-black text-2xl hover:scale-105 transition-all shadow-xl active:scale-95"
                            >
                                <Zap className="w-8 h-8 text-[#efc802] fill-current" />
                                0892 041 499
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
