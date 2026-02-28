import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, CheckCircle2, ShieldCheck, ArrowLeft, ArrowRight, Clock, Award, Hammer, Droplets, Construction, Wind, Home, Zap } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const SERVICE_DATA: Record<string, any> = {
    'remont-na-pokrivi': {
        title: 'Ремонт на Покриви София, Пловдив, Варна, Бургас - Пълен Наръчник',
        icon: Hammer,
        category: 'Ремонт на Покриви',
        image: 'https://i.ibb.co/gFP32yXN/Gemini-Generated-Image-i1yem2i1yem2i1ye.png',
        description: 'Професионален ремонт на покриви с 15 години гаранция. Обслужваме София и цялата страна с експресна реакция.',
        keywords: 'ремонт на покриви, ремонт на покриви софия, ремонт на покриви пловдив, ремонт на покриви варна, ремонт на покриви бургас, цени ремонт на покриви',
        content: `
            <p>Ремонтът на покрива е една от най-важните инвестиции за всеки собственик на имот. Независимо дали става въпрос за малък теч или цялостна реконструкция, ИРИС БИЛД ИНЖЕНЕРИНГ е вашият доверен партньор за <strong>ремонт на покриви в София</strong> и цяла България. Когато търсите качество, трябва да разгледате нашите актуални <a href="/ceni">цени за ремонт на покриви</a>, за да планирате бюджета си правилно.</p>
            
            <h2>Защо е важен навременният ремонт на покрива?</h2>
            <p>Много често собствениците пренебрегват малките проблеми, докато те не се превърнат в сериозни аварии. Един пропуснат теч може да доведе до гниене на дървената конструкция, поява на мухъл и разрушаване на интериора. Нашата фирма специализира в диагностиката и отстраняването на всякакви дефекти по покривната система. Често проблемът не е само в керемидите, а в липсата на качествена <a href="/services/hidroizolacia">хидроизолация на покрива</a>, която е втората линия на защита.</p>

            <h2>Нашият процес при ремонт на покриви</h2>
            <p>За да гарантираме 100% качество, ние следваме стриктен технологичен процес, който сме усъвършенствали през последните 15 години:</p>
            <ul>
                <li><strong>Безплатен оглед и диагностика:</strong> Нашите специалисти инспектират обекта и установяват причините за проблема. Можете да заявите своя оглед през страницата ни за <a href="/kontakti">контакти</a>.</li>
                <li><strong>Изготвяне на детайлна оферта:</strong> Получавате прозрачна цена за труд и материали.</li>
                <li><strong>Разкриване и почистване:</strong> Махаме старите керемиди и почистваме основата от прах и кал.</li>
                <li><strong>Ремонт на конструкцията:</strong> При нужда сменяме изгнили греди и ламперия. Това е критично за стабилността, особено при <a href="/services/novi-pokrivi">изграждане на нови покриви</a>.</li>
                <li><strong>Хидроизолация и мембрани:</strong> Полагаме висококачечко дифузно фолио.</li>
                <li><strong>Нареждане на керемиди:</strong> Използваме само сертифицирани материали от водещи марки.</li>
            </ul>

            <h2>Ремонт на покриви в Пловдив, Варна и Бургас</h2>
            <p>Благодарение на мобилните ни екипи, ние предлагаме <strong>ремонт на покриви в Пловдив</strong>, Варна, Бургас, Благоевград и Шумен. Всеки регион има своите климатични специфики. В морските региони например, солта и силният вятър изискват по-специфични <a href="/services/tenekedjiiski-uslugi">тенекеджийски услуги</a>, за да се гарантира, че обшивките няма да корозират.</p>

            <h2>Цени за ремонт на покриви 2026</h2>
            <p>Цената за ремонт на покрив зависи от сложността, площта и вида на материалите. Ние предлагаме три основни пакета, които можете да видите детайлно на нашата страница <a href="/ceni">ЦЕНИ</a>. Там ще откриете и информация за икономични варианти, както и за премиум изпълнение с немски материали и 15-годишна гаранция.</p>

            <h2>Често задавани въпроси (FAQ)</h2>
            <h3>Колко време отнема един стандартен ремонт?</h3>
            <p>За покрив от около 100 кв.м., ремонтът обикновено отнема между 3 и 5 работни дни, в зависимост от атмосферните условия. При спешни ситуации предлагаме и <a href="/services/avariini-remonti">аварийни ремонти</a>.</p>
            <h3>Предлагате ли гаранция?</h3>
            <p>Да, за всеки завършен обект получавате писмена гаранция от 10 до 15 години. Можете да разгледате нашите завършени обекти в секция <a href="/galeria">ГАЛЕРИЯ</a>.</p>
        `
    },
    'hidroizolacia': {
        title: 'Хидроизолация на Покриви и Тераси - Професионални Решения',
        icon: Droplets,
        category: 'Хидроизолация',
        image: 'https://i.ibb.co/Y4VpWJMY/Gemini-Generated-Image-v693hlv693hlv693.png',
        description: 'Качествена хидроизолация за плоски и скатни покриви. Спрете течовете завинаги с Ирис Билд.',
        keywords: 'хидроизолация, хидроизолация на покриви, хидроизолация софия, течна гума, газопламъчно лепене, хидроизолация цени',
        content: `
            <p>Хидроизолацията е критичен компонент за дълготрайността на всяка сграда. В ИРИС БИЛД ИНЖЕНЕРИНГ използваме най-модерните методи за <strong>хидроизолация на покриви в София</strong> и страната, осигурявайки 100% защита от влага и течове. За да видите какви материали използваме и на каква стойност, вижте нашите <a href="/ceni">цени за хидроизолация</a>.</p>

            <h2>Видове хидроизолация, които предлагаме</h2>
            <p>Изборът на метод зависи от типа на покрива и неговото предназначение. Ако вашият покрив се нуждае и от структурна поправка, първо прегледайте нашите услуги за <a href="/services/remont-na-pokrivi">ремонт на покриви</a>.</p>
            <ul>
                <li><strong>Газопламъчно лепене:</strong> Класически метод с използване на битумни мембрани (воалит).</li>
                <li><strong>Течна гума:</strong> Иновативно решение за безшевна изолация, често прилагано при <a href="/services/nadstroika-na-tavani">надстройка на тавани</a> за защита на новите нива.</li>
                <li><strong>PVC и TPO мембрани:</strong> Предпочитани за големи индустриални площи.</li>
            </ul>

            <h2>Хидроизолация на покриви в Бургас и Варна</h2>
            <p>Морските градове изискват специално внимание. Нашата <strong>хидроизолация във Варна и Бургас</strong> включва материали с висока устойчивост на UV лъчи. Добре изпълнената изолация често се комбинира с качествени <a href="/services/tenekedjiiski-uslugi">тенекеджийски услуги</a> за отвеждане на водата.</p>

            <h2>Защо да изберете нас?</h2>
            <p>Ние не просто лепим воалит – ние подготвяме основата перфектно. Ако имате спешен теч, потърсете нашите <a href="/services/avariini-remonti">аварийни ремонти</a>. За цялостен преглед на нашите възможности, посетете началната ни страница за <a href="/services">услуги</a>.</p>
        `
    },
    'novi-pokrivi': {
        title: 'Изграждане на Нови Покриви - Дървени и Метални Конструкции',
        icon: Construction,
        category: 'Нови Покриви',
        image: 'https://i.ibb.co/35XdVJFX/Gemini-Generated-Image-k8g4yjk8g4yjk8g4.png',
        description: 'Професионално изграждане на нови покриви от А до Я. Модерни конструкции с доживотна здравина.',
        keywords: 'нови покриви, изграждане на покрив, изграждане на покрив софия, нови покриви пловдив, метални керемиди, дървени покриви',
        content: `
            <p>Изграждането на нов покрив изисква инженерен подход. ИРИС БИЛД ИНЖЕНЕРИНГ предлага цялостно <strong>изграждане на покриви в София</strong> и страната. Преди да започнете, запознайте се с нашите <a href="/ceni">ценови пакети за нови покриви</a>.</p>

            <h2>Етапи на изграждане</h2>
            <p>От първата греда до последния капак, ние контролираме всеки детайл. Този процес е много по-сложен от обикновения <a href="/services/remont-na-pokrivi">ремонт на покриви</a> и изисква нов проект.</p>
            <ul>
                <li><strong>Проектиране:</strong> Изчисляване на натоварването.</li>
                <li><strong>Дървена конструкция:</strong> Използваме сух материал.</li>
                <li><strong>Тенекеджийска работа:</strong> Всяка нова конструкция се нуждае от професионални <a href="/services/tenekedjiiski-uslugi">тенекеджийски услуги</a> за комини и улуци.</li>
            </ul>

            <h2>Метални керемиди – модерният избор</h2>
            <p>Все повече клиенти избират метални керемиди. Те са идеални при <a href="/services/nadstroika-na-tavani">надстройка на тавани</a> поради ниското си тегло. За безплатен оглед и консултация, свържете се с нас чрез <a href="/kontakti">формата за контакти</a>.</p>
        `
    },
    'tenekedjiiski-uslugi': {
        title: 'Тенекеджийски Услуги - Обшиване на Комини и Монтаж на Улуци',
        icon: Wind,
        category: 'Тенекеджийски Услуги',
        image: 'https://i.ibb.co/ksTQ26zq/image.png',
        description: 'Професионални тенекеджийски услуги. Обшиване на комини, бордове и монтаж на водосточни системи.',
        keywords: 'тенекеджийски услуги, обшиване на комини, монтаж на улуци, водосточни тръби, тенекеджия софия, безшевни улуци',
        content: `
            <p>Металните обшивки са най-важната защита на покрива от течове. Нашите <strong>тенекеджийски услуги в София</strong> осигуряват перфектно отвеждане на водата. Вижте актуалните ни <a href="/ceni">цени за тенекеджийски услуги</a>.</p>

            <h2>Какво включват нашите услуги?</h2>
            <p>Тенекеджийството е неразделна част от всеки <a href="/services/remont-na-pokrivi">ремонт на покрив</a>.</p>
            <ul>
                <li><strong>Обшиване на комини:</strong> Критична точка за течове.</li>
                <li><strong>Монтаж на улуци:</strong> Вижте и нашите решения за <a href="/services/hidroizolacia">хидроизолация</a> на бордове.</li>
            </ul>
            <p>Ако изграждате <a href="/services/novi-pokrivi">нов покрив</a>, тенекеджийската работа трябва да бъде безупречна. Свържете се с нас за <a href="/kontakti">безплатен оглед</a>.</p>
        `
    },
    'nadstroika-na-tavani': {
        title: 'Надстройка на Тавани - Увеличете Жилищната си Площ',
        icon: Home,
        category: 'Надстройка на Тавани',
        image: 'https://i.ibb.co/XxDmhzrB/Gemini-Generated-Image-9gh9989gh9989gh9.png',
        description: 'Превърнете тъмния таван в модерна мансарда. Професионално повдигане и надстройка на тавани.',
        keywords: 'надстройка на тавани, повдигане на покрив, тавански помещения, мансарда изграждане, ремонт на таван',
        content: `
            <p>Имате нужда от повече място? Изберете <strong>надстройка на таван</strong>. Ние преобразяваме стари тавани в мансарди. Вижте <a href="/ceni">цените за надстройка</a> на нашия сайт.</p>
            <p>Този процес включва сложен <a href="/services/remont-na-pokrivi">ремонт на покрива</a> и често цялостно <a href="/services/novi-pokrivi">изграждане на нов покрив</a>. Задължително трябва да се предвиди и сериозна <a href="/services/hidroizolacia">хидроизолация</a>. Пишете ни за оглед в <a href="/kontakti">КОНТАКТИ</a>.</p>
        `
    },
    'avariini-remonti': {
        title: 'Аварийни Ремонти на Покриви - Спешна Помощ при Течове',
        icon: ShieldCheck,
        category: 'Аварийни Ремонти',
        image: 'https://i.ibb.co/VphR6hPd/Gemini-Generated-Image-hhvprehhvprehhvp.png',
        description: 'Спешен ремонт на покриви in София. Бърза реакция при бури и големи течове 24/7.',
        keywords: 'авариен ремонт на покрив, bugarian roof repair emergency, спешен ремонт покрив софия, теч от покрива помощ, поправка на покрив веднага',
        content: `
            <p>Течът е сериозен? ИРИС БИЛД ИНЖЕНЕРИНГ предлага <strong>аварийни ремонти на покриви в София</strong> с реакция до 24 часа. Не чакайте, а ни <a href="tel:+359892041499">се обадете веднага</a>.</p>
            <p>Аварията често изисква частичен <a href="/services/remont-na-pokrivi">ремонт на покриви</a> или спешна <a href="/services/hidroizolacia">хидроизолация</a>. След спиране на теча, можем да ви предложим оферта за цялостно <a href="/services/novi-pokrivi">изграждане</a>. Проверете нашите <a href="/ceni">ЦЕНИ</a>.</p>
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
        keywords: service.keywords,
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

            {/* Content Container - pt-32 for mobile to clear header */}
            <div className="pt-28 sm:pt-32 pb-16 bg-white">
                <div className="container mx-auto px-4">
                    <Link 
                        href="/services" 
                        className="inline-flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-[#efc802] mb-12"
                    >
                        <ArrowLeft className="w-4 h-4" /> Назад към услугите
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-8">
                            <span className="bg-[#efc802]/10 text-[#efc802] px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 inline-block">
                                {service.category}
                            </span>
                            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 uppercase tracking-tighter leading-[1.1]">
                                {service.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-8 text-slate-400 text-xs font-black uppercase tracking-widest mb-12 border-b border-slate-100 pb-8">
                                <div className="flex items-center gap-2">
                                    <Award className="w-5 h-5 text-[#efc802]" /> 15г. Гаранция
                                </div>
                                <div className="flex items-center gap-2">
                                    <ShieldCheck className="w-5 h-5 text-[#efc802]" /> Сертифициран екип
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-[#efc802]" /> 24/7 Реакция
                                </div>
                            </div>

                            <div className="rounded-[3rem] overflow-hidden mb-12 shadow-2xl border-8 border-slate-50">
                                <img src={service.image} alt={service.title} className="w-full object-cover aspect-video" />
                            </div>

                            <div 
                                className="prose prose-slate prose-lg max-w-none text-slate-600 font-medium leading-relaxed
                                    prose-h2:text-3xl prose-h2:font-black prose-h2:text-slate-900 prose-h2:uppercase prose-h2:tracking-tighter prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-l-8 prose-h2:border-[#efc802] prose-h2:pl-6
                                    prose-h3:text-xl prose-h3:font-black prose-h3:text-slate-800 prose-h3:mt-8
                                    prose-strong:text-slate-900 prose-strong:font-black
                                    prose-ul:list-disc prose-ul:pl-6 prose-li:mb-2
                                    prose-a:text-[#efc802] prose-a:font-black prose-a:no-underline hover:prose-a:underline
                                "
                                dangerouslySetInnerHTML={{ __html: service.content }}
                            />

                            <div className="mt-20 p-10 bg-slate-900 rounded-[3rem] text-white">
                                <h3 className="text-3xl font-black mb-6 uppercase tracking-tighter">Нуждаете се от цена веднага?</h3>
                                <p className="text-slate-400 mb-8 text-lg">
                                    Нашите майстори могат да ви консултират по телефона и да дадат ориентировъчна цена за вашия проект във всяка точка на България.
                                </p>
                                <a 
                                    href="tel:+359892041499" 
                                    className="inline-flex items-center gap-4 bg-[#efc802] text-black px-10 py-5 rounded-2xl font-black text-xl hover:scale-[1.02] transition-all shadow-xl"
                                >
                                    <Phone className="w-7 h-7" />
                                    ОБАДЕТЕ СЕ СЕГА
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-4 space-y-8">
                            <div className="sticky top-24">
                                <div className="bg-white border border-slate-100 rounded-[3rem] p-10 shadow-xl overflow-hidden relative">
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#efc802]/5 rounded-full blur-2xl"></div>
                                    <h3 className="text-2xl font-black mb-8 uppercase tracking-tighter border-b border-slate-50 pb-4">Защо да изберете нас?</h3>
                                    
                                    <div className="space-y-6">
                                        <div className="flex gap-4">
                                            <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
                                                <Zap className="w-6 h-6 text-[#efc802]" />
                                            </div>
                                            <div>
                                                <h4 className="font-black text-sm uppercase">Бързина</h4>
                                                <p className="text-xs text-slate-500">Започваме до 3 дни след поръчка.</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
                                                <ShieldCheck className="w-6 h-6 text-[#efc802]" />
                                            </div>
                                            <div>
                                                <h4 className="font-black text-sm uppercase">Гаранция</h4>
                                                <p className="text-xs text-slate-500">Писмен договор за всеки ремонт.</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
                                                <Award className="w-6 h-6 text-[#efc802]" />
                                            </div>
                                            <div>
                                                <h4 className="font-black text-sm uppercase">Качество</h4>
                                                <p className="text-xs text-slate-500">Само най-добрите материали.</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-10 pt-8 border-t border-slate-50 text-center">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Експерт на линия</p>
                                        <a href="tel:+359892041499" className="text-2xl font-black text-slate-900 block hover:text-[#efc802]">0892 041 499</a>
                                    </div>
                                </div>

                                <div className="mt-8 bg-[#efc802] p-8 rounded-[3rem] text-center shadow-lg group hover:scale-[1.02] transition-all">
                                    <h4 className="text-lg font-black uppercase mb-2">Безплатен Оглед</h4>
                                    <p className="text-xs font-bold opacity-80 mb-6 uppercase tracking-tighter">За София и цяла България</p>
                                    <Link href="/kontakti" className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest">
                                        Заяви Оглед <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
