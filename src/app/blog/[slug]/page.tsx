import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Calendar, User, ArrowLeft, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const BLOG_POSTS: Record<string, any> = {
    'kak-da-izberem-maistor-za-remont-na-pokrivi-v-sofia': {
        title: 'Как да изберем правилния майстор за ремонт на покриви в София?',
        category: 'Ремонт на покриви',
        date: '28 Февруари, 2026',
        description: 'Научете как да изберете най-добрия майстор за ремонт на покриви в София. Съвети за договори, гаранции и материали от ИРИС БИЛД.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Ремонтът на покрива е една от най-важните инвестиции, които ще направите за вашия дом. Когато става въпрос за <strong>ремонт на покриви в София</strong>, конкуренцията е голяма, но как да разпознаете истинските професионалисти? В този мащабен наръчник ще разгледаме всичко - от първоначалния оглед до финалното приемане на обекта.</p>
            
            <h2>1. Проверете опита и репутацията на фирмата</h2>
            <p>Винаги търсете фирми с доказан стаж. ИРИС БИЛД ИНЖЕНЕРИНГ разполага с над 15 години опит в сектора. Разгледайте завършените обекти в секцията ни "Галерия". Важно е да разберете, че в София спецификите на старата архитектура изискват майстори, които познават както гредоредните конструкции, така и модерните стоманобетонни плочи.</p>
            <p>Преди да наемете някого, разгледайте нашите <a href="/services">услуги</a>, за да разберете какъв точно тип ремонт е необходим за вашия имот. Професионалният майстор винаги започва с детайлен оглед на подпокривното пространство, а не само с поглед от улицата.</p>

            <h2>2. Писмена гаранция и легитимен договор</h2>
            <p>Истинският професионалист не се страхува да застане зад работата си. Ние предлагаме до 15 години писмена гаранция за всеки наш обект. Договорът трябва да включва детайлно описание на вложените материали, сроковете за изпълнение и неустойките при забавяне.</p>
            <p>Много често "евтините" майстори изчезват веднага след първия дъжд. Ние от ИРИС БИЛД гарантираме присъствие на пазара и отговорност към всеки клиент. Вижте актуалните ни <a href="/ceni">цени за ремонт на покриви</a>, за да се убедите в прозрачността на нашето предложение. Един легитимен договор ви дава сигурност, че материалите, за които плащате (например керемиди <strong>Bramac</strong> или <strong>Tondach</strong>), наистина ще бъдат положени.</p>

            <h2>3. Прозрачно ценообразуване без скрити такси</h2>
            <p>Избягвайте "майстори", които дават цена без оглед. Една коректна оферта се изготвя след детайлна инспекция на състоянието на покривната конструкция. В София често се сблъскме с подпокривни пространства, които са били лошо изолирани, което води до конденз и гниене на гредите.</p>
            <p>Цената трябва да бъде разбита по пера: труд, материали, транспорт и извозване на строителни отпадъци. В Ирис Билд ние предоставяме крайна цена, която не се променя в процеса на работа, освен ако клиентът не пожелае допълнителни услуги.</p>
            
            <h2>4. Материали и технологии за столицата</h2>
            <p>Изборът на материали е критичен. В нашия блог често обсъждаме защо немските и италианските хидроизолации са по-добри за нашия климат. Софийските зими могат да бъдат сурови, а температурите да варират от -20 до +40 градуса през лятото. Това изисква материали с висока еластичност.</p>
            <p>За професионална консултация, не се колебайте да разгледате нашите специализирани <a href="/services/remont-na-pokrivi">услуги за ремонт на покриви</a>. Правилният избор днес ви спестява хиляди левове утре. Ние използваме дифузни фолия с висока паропропускливост, които позволяват на дървото да "диша", предотвратявайки гниенето.</p>

            <h2>5. Пълен списък с въпроси към майстора</h2>
            <ul>
                <li>Колко обекта сте завършили в София през последната година?</li>
                <li>Разполагате ли със собствено скеле и транспорт?</li>
                <li>Какви точно мембрани ще използвате за хидроизолация?</li>
                <li>Как се процедира при неочаквани повреди на конструкцията?</li>
                <li>Имате ли сертификати от производителите на керемиди?</li>
            </ul>

            <h2>6. Архитектурни особености на софийските квартали</h2>
            <p>Ремонтът на покриви в Лозенец или центъра на София се различава драстично от този в новите квартали като Манастирски ливади. Старите сгради често имат нужда от подсилване на носещата конструкция, докато при новите фокусът е върху правилната <a href="/services/hidroizolacia">хидроизолация</a> на плоски покриви и тераси.</p>
            <p>В квартали като Драгалевци и Бояна, където снеговалежите са по-обилни, е задължително монтирането на снегозадържащи елементи и усилени улуци.</p>
            
            <h2>Заключение: Сигурността е на първо място</h2>
            <p>Не рискувайте с неопитни екипи. Покривът е защитата на вашия дом. Изберете качеството и опита на ИРИС БИЛД ИНЖЕНЕРИНГ. Ние сме на ваше разположение 24/7 за аварийни ситуации и безплатни огледи.</p>
        `
    },
    'ceni-za-remont-na-pokrivi-2026-kakvo-da-ochakvame': {
        title: 'Цени за ремонт на покриви през 2026: Пълен наръчник',
        category: 'Ремонт на покриви',
        date: '26 Февруари, 2026',
        description: 'Разберете актуалните цени за ремонт на покриви през 2026. Труд, материали и регионални разлики в София, Варна и Бургас.',
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Пазарът на строителни услуги се променя динамично. В тази статия ще разгледаме актуалните <strong>цени за ремонт на покриви</strong> през 2026 година и как да планирате бюджета си ефективно без излишни изненади.</p>
            
            <h2>Фактори, влияещи на цената през 2026</h2>
            <p>Цената на ремонта зависи от няколко основни компонента: площта на покрива, вида на керемидите (керамични, бетонни или метални) и сложността на конструкцията. Инфлацията при строителните материали (дървен материал, битумни смеси) също оказва влияние, но ние в Ирис Билд поддържаме конкурентни нива благодарение на директните доставки от производителите.</p>
            <p>За детайлна разбивка на разходите по пакети, посетете нашата страница с <a href="/ceni">актуални цени</a>. Помнете, че трудът съставлява около 40-50% от общата стойност на един качествен ремонт.</p>

            <h2>Защо най-ниската цена често излиза най-скъпо?</h2>
            <p>Изборът на евтини материали или неквалифицирана работна ръка води до бърза поява на нови течове. Качественият ремонт е инвестиция, която ви спестява пари в дългосрочен план. В София и Пловдив виждаме много случаи на "претупани" ремонти, които трябва да бъдат преправени само след две години.</p>
            <p>Евтините оферти често крият спестяване от важни елементи като паропропускливи мембрани, качествени крепежни елементи или двойна летвена скара. Вижте какви <a href="/services/remont-na-pokrivi">професионални ремонти</a> предлагаме ние, за да разберете разликата в качеството.</p>

            <h2>Разликата между частичен и основен ремонт</h2>
            <p>Частичният ремонт включва подмяна на счупени керемиди и почистване на улуци. Това е добро решение за поддръжка, но ако дървената конструкция е прогнила, е необходим основен ремонт. Основният ремонт изисква пълно разкриване, подмяна на скарата и хидроизолационната мембрана. Вижте нашите <a href="/services">услуги</a> за цялостна реновация на вашата сграда.</p>

            <h2>Регионални разлики в цените: София, Варна, Бургас</h2>
            <p>Цените могат да варират леко в зависимост от логистиката. В София транспортните разходи са оптимизирани, но таксите за депа са по-високи. По Черноморието (Варна и Бургас) се изискват по-скъпи материали с антикорозионно покритие заради соления въздух и високата влажност. Затова ние винаги препоръчваме <a href="/services/novi-pokrivi">изграждане на нови покриви</a> с висококачествени метални керемиди или италиански битумни шиндли в тези райони.</p>

            <h2>Как да получите най-добрата оферта?</h2>
            <p>Най-добрият начин е чрез директен контакт с изпълнителя. Избягвайте посредници, които само оскъпяват услугата. Ние предлагаме директни цени и безплатен оглед в цялата страна. Нашите специалисти ще ви изготвят оферта на място, която включва всички необходими дейности за постигане на 15-годишна гаранция.</p>
        `
    }
};

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const slug = (await params).slug;
    const post = BLOG_POSTS[slug];
    if (!post) return { title: 'Post Not Found' };

    return {
        title: `${post.title} | Блог на ИРИС БИЛД`,
        description: post.description || post.content.replace(/<[^>]*>/g, '').substring(0, 160),
    };
}

export default async function BlogPost({ params }: { params: any }) {
    const slug = (await params).slug;
    const post = BLOG_POSTS[slug];

    if (!post) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-white">
            <Header />

            <div className="pt-28 pb-16">
                <div className="container mx-auto px-4">
                    <Link 
                        href="/blog" 
                        className="inline-flex items-center gap-2 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] hover:text-[#efc802] mb-12 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" /> Назад към блога
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-8">
                            <span className="bg-[#efc802]/10 text-[#efc802] px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 inline-block">
                                {post.category}
                            </span>
                            <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 uppercase tracking-tighter leading-[1.1]">
                                {post.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-8 text-slate-400 text-xs font-black uppercase tracking-widest mb-12 border-b border-slate-100 pb-8">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-[#efc802]" /> {post.date}
                                </div>
                                <div className="flex items-center gap-2">
                                    <User className="w-5 h-5 text-[#efc802]" /> Ирис Билд
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-[#efc802]" /> 15 мин четене
                                </div>
                            </div>

                            <div 
                                className="prose prose-slate prose-xl max-w-none text-slate-600 font-medium leading-[1.8]
                                    prose-h2:text-3xl prose-h2:font-black prose-h2:text-slate-900 prose-h2:uppercase prose-h2:tracking-tighter prose-h2:mt-16 prose-h2:mb-8 prose-h2:border-l-[12px] prose-h2:border-[#efc802] prose-h2:pl-8
                                    prose-h3:text-2xl prose-h3:font-black prose-h3:text-slate-800 prose-h3:mt-12
                                    prose-strong:text-slate-900 prose-strong:font-black
                                    prose-a:text-[#efc802] prose-a:font-black prose-a:no-underline hover:prose-a:underline
                                    prose-ul:list-none prose-ul:pl-0 prose-li:mb-6 prose-li:relative prose-li:pl-8 prose-li:before:content-['✓'] prose-li:before:absolute prose-li:before:left-0 prose-li:before:text-[#efc802] prose-li:before:font-black
                                    prose-p:mb-8
                                "
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />
                        </div>

                        <div className="lg:col-span-4 space-y-8">
                            <div className="sticky top-24">
                                <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#efc802]/10 rounded-full blur-3xl"></div>
                                    <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter">Нуждаете се от оглед?</h3>
                                    <p className="text-slate-400 text-sm mb-8 font-medium leading-relaxed">
                                        Нашите майстори са на разположение 24/7. Свържете се con нас още сега за професионална консултация и безплатен оглед до 24 часа.
                                    </p>
                                    <div className="space-y-4">
                                        <a 
                                            href="tel:+359892041499" 
                                            className="flex items-center justify-center gap-3 bg-[#efc802] text-black w-full py-6 rounded-2xl font-black text-xl hover:scale-[1.02] transition-all shadow-lg active:scale-95 whitespace-nowrap"
                                        >
                                            <Phone className="w-6 h-6" />
                                            0892 041 499
                                        </a>
                                        <div className="flex flex-col gap-4 mt-8 border-t border-white/10 pt-8">
                                            <div className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.1em] text-slate-300">
                                                <ShieldCheck className="w-5 h-5 text-[#efc802]" /> 15г. Пълна Гаранция
                                            </div>
                                            <div className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.1em] text-slate-300">
                                                <CheckCircle2 className="w-5 h-5 text-[#efc802]" /> Безплатен оглед до 24ч.
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 bg-slate-50 border border-slate-100 rounded-[3rem] p-10 shadow-xl overflow-hidden relative group hover:scale-[1.02] transition-transform">
                                    <h4 className="text-xl font-black mb-6 uppercase tracking-tighter">Експерти на линия</h4>
                                    <p className="text-slate-500 text-xs mb-8 font-bold leading-relaxed">
                                        Ние обслужваме София, Пловдив, Варна, Бургас и цяла България. Получете оферта докато пиете кафето си.
                                    </p>
                                    <Link href="/kontakti" className="flex items-center justify-center gap-2 bg-slate-900 text-white w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#efc802] hover:text-black transition-all">
                                        Заяви Оглед <CheckCircle2 className="w-4 h-4" />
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
