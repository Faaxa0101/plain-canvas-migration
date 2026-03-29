
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Phone, CheckCircle2, ShieldCheck, Zap, ArrowRight, MapPin, Award, Clock, Droplets, Hammer, Construction, Sun, ThermometerSun, Building2, HardHat } from 'lucide-react';
import type { Metadata } from 'next';

const PREFIX = "ремонт-на-покриви-";

const CITIES_DATA: Record<string, string> = {
    "софия": "София", "пловдив": "Пловдив", "варна": "Варна", "бургас": "Бургас", "русе": "Русе",
    "стара-загора": "Стара Загора", "плевен": "Плевен", "сливен": "Сливен", "добрич": "Добрич",
    "шумен": "Шумен", "перник": "Перник", "хасково": "Хасково", "ямбол": "Ямбол",
    "пазарджик": "Пазарджик", "благоевград": "Благоевград", "велико-търново": "Велико Търново",
    "враца": "Враца", "габрово": "Габрово", "видин": "Видин", "монтана": "Монтана",
    "кюстендил": "Кюстендил", "кърджали": "Кърджали", "ловеч": "Ловеч", "силистра": "Силистра",
    "разград": "Разград", "смолян": "Смолян", "търговище": "Търговище", "дупница": "Дупница",
    "казанлък": "Казанлък", "асеновград": "Асеновград", "димитровград": "Димитровград",
    "сандански": "Сандански", "самоков": "Самоков", "лом": "Лом", "свищов": "Свищов",
    "троян": "Троян", "велинград": "Велинград", "ботевград": "Ботевград", "гоце-делчев": "Гоце Делчев",
    "пещера": "Пещера", "карлово": "Карлово", "свиленград": "Свиленград", "панагюрище": "Панагюрище",
    "чирпан": "Чирпан", "попово": "Попово", "раковски": "Раковски", "радомир": "Радомир",
    "първомай": "Първомай", "берковица": "Берковица", "раднево": "Раднево", "поморие": "Поморие",
    "провадия": "Провадия", "нови-пазар": "Нови Пазар", "червен-бряг": "Червен бряг",
    "козлодуй": "Козлодуй", "севлиево": "Севлиево", "мездра": "Мездра", "ихтиман": "Ихтиман",
    "омуртаг": "Омуртаг", "симитли": "Симитли", "септември": "Септември", "сопот": "Сопот",
    "кричим": "Кричим", "белослав": "Белослав", "девня": "Девня", "божурище": "Божурище",
    "костинброд": "Костинброд", "елин-пелин": "Елин Пелин"
};

function getCityFromSlug(slug: string): string | null {
    const decodedSlug = decodeURIComponent(slug).toLowerCase();
    if (!decodedSlug.startsWith(PREFIX)) return null;
    const cityPart = decodedSlug.replace(PREFIX, "");
    return CITIES_DATA[cityPart] || null;
}

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const slug = (await params).slug;
    const cityName = getCityFromSlug(slug);
    if (!cityName) return { title: 'Градът не е намерен' };

    return {
        title: `Ремонт на Покриви ${cityName} - Цени и Качество | pokrivniteremonti.com`,
        description: `Търсите майстор за ремонт на покриви в ${cityName}? ИРИС БИЛД предлага професионална хидроизолация и ремонт в ${cityName} с 15г. гаранция и безплатен оглед.`,
        keywords: [`ремонт на покриви ${cityName}`, `хидроизолация ${cityName}`, `майстори покриви ${cityName}`, `цени покриви ${cityName}`],
    };
}

export default async function CityPage({ params }: { params: any }) {
    const slug = (await params).slug;
    const cityName = getCityFromSlug(slug);

    if (!cityName) {
        notFound();
    }

    const services = [
        { title: "Ремонт на Покриви", href: "/services/remont-na-pokrivi" },
        { title: "Хидроизолация", href: "/services/hidroizolacia" },
        { title: "Нови Покриви", href: "/services/novi-pokrivi" },
        { title: "Тенекеджийски услуги", href: "/services/tenekedjiiski-uslugi" }
    ];

    const isPlovdiv = cityName === "Пловдив";

    return (
        <div className="min-h-screen bg-slate-50">
            <Header />

            <div className="pt-28 sm:pt-32 pb-12 sm:pb-20 bg-slate-900 relative overflow-hidden text-center text-white">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <span className="inline-flex items-center gap-2 bg-[#efc802] text-black px-4 py-1 rounded-full text-[10px] font-black tracking-widest uppercase mb-6">Локални Услуги</span>
                    <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-tight">
                        Професионален Ремонт на покриви <span className="text-[#efc802]">{cityName}</span>
                    </h1>
                    <p className="text-slate-400 text-sm sm:text-lg font-medium max-w-2xl mx-auto">
                        Топ качество, писмена гаранция 15г. и директни цени от изпълнител за град {cityName} и целия регион.
                    </p>
                </div>
            </div>

            <section className="py-12 sm:py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-8">
                            <div className="prose prose-slate prose-lg max-w-none text-slate-600 font-medium leading-relaxed
                                prose-h2:text-3xl prose-h2:font-black prose-h2:text-slate-900 prose-h2:uppercase prose-h2:tracking-tighter prose-h2:mt-12 prose-h2:mb-6 prose-h2:border-l-8 prose-h2:border-[#efc802] prose-h2:pl-6
                                prose-strong:text-slate-900 prose-strong:font-black
                                prose-a:text-[#efc802] prose-a:font-black prose-a:no-underline hover:prose-a:underline
                            ">
                                <h2>Най-добрите Майстори за Покриви в {cityName}</h2>
                                <p>
                                    Търсите ли сигурна фирма за <strong>ремонт на покриви в {cityName}</strong>? ИРИС БИЛД ИНЖЕНЕРИНГ разполага с мобилни екипи, които обслужват района на {cityName} и всички околни села. Ние разбираме спецификата на местната архитектура и предлагаме безплатен оглед и изготвяне на оферта до 24 часа.
                                </p>
                                <p>
                                    Нашият 15-годишен опит ни позволява да се справяме с всякакви предизвикателства в <strong>{cityName}</strong> - от стандартно пренареждане на керемиди до сложна <strong>хидроизолация на покриви</strong>. Използваме само сертифицирани материали от лидери като Bramac, Tondach и General Membrane, за да гарантираме дълготрайна защита на Вашия дом.
                                </p>

                                {isPlovdiv && (
                                    <>
                                        <div className="mt-16 p-10 bg-slate-900 rounded-[3rem] text-white not-prose mb-16 relative overflow-hidden shadow-2xl">
                                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#efc802]/10 rounded-full blur-[100px]"></div>
                                            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-8">
                                                Пловдив: <span className="text-[#efc802]">SEO Monster Guide</span> за Покривни Системи
                                            </h2>
                                            <p className="text-xl text-slate-300 font-medium leading-relaxed mb-8">
                                                Добре дошли в най-изчерпателното техническо ръководство за <strong>ремонт на покриви в Пловдив</strong>. Градът под тепетата изисква специфичен инженерингов подход поради своите уникални климатични и архитектурни дадености. В Ирис Билд Инженеринг сме посветили десетилетия на изучаване на пловдивската градска среда, за да предложим решения, които издържат на времето.
                                            </p>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                                                <div className="flex items-center gap-3">
                                                    <ThermometerSun className="text-[#efc802] w-6 h-6 shrink-0" />
                                                    <span>Защита от екстремната топлина в Тракийската низина</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Building2 className="text-[#efc802] w-6 h-6 shrink-0" />
                                                    <span>Специфики на квартали като Тракия и Кючук Париж</span>
                                                </div>
                                            </div>
                                        </div>

                                        <h2>Климатът в Пловдив: Предизвикателството на 40-градусовите жеги</h2>
                                        <p>
                                            Пловдив е разположен в сърцето на Горнотракийската низина, което го прави един от най-горещите градове в България. През летните месеци температурите на повърхността на един <strong>покрив в Пловдив</strong> могат да достигнат до критичните 80-90°C. Този "термичен шок" е основният убиец на некачествените изолационни материали.
                                        </p>
                                        <p>
                                            Когато извършваме <strong>хидроизолация на покриви в Пловдив</strong>, ние задължително избираме материали с висока термоустойчивост. Използваме модифицирани битумни мембрани (SBS), които не омекват и не се "разтичат" при високи температури, запазвайки своята еластичност. Това е особено критично за плоските покриви на жилищните кооперации в район Южен и Тракия.
                                        </p>

                                        <h2>Квартал Тракия: Плоски покриви и Индустриална хидроизолация</h2>
                                        <p>
                                            В район <strong>Тракия</strong>, Пловдив, преобладават мащабни жилищни блокове и нови индустриални халета. Тук основното търсене е за <strong>ремонт на плоски покриви</strong>. Проблемът в Тракия често е свързан с огромната площ, където дори най-малкият дефект в шева на хидроизолацията може да доведе до наводнение на десетки апартаменти.
                                        </p>
                                        <p>
                                            Ние прилагаме иновативната система за двуслойно газопламъчно лепене con SBS-битум и минерална посипка, която отразява UV лъчите. За индустриалните халета в Тракия Икономическа Зона предлагаме и течна гума – технология, която създава 100% безшевна мембрана, елиминирайки риска от протичане при "слабите места" – воронки, бордове и комини.
                                        </p>

                                        <h2>Кючук Париж: Специфики на старото строителство</h2>
                                        <p>
                                            В <strong>Кючук Париж (район Южен)</strong>, архитектурата е комбинация от стари фамилни къщи и панелно строителство от 80-те. При <strong>ремонта на покриви в Кючук Париж</strong> често се сблъскваме с амортизирани дървени конструкции. Старите греди в Пловдив често страдат от вредители поради влажността от Марица и горещината.
                                        </p>
                                        <p>
                                            Процесът ни включва пълна подмяна на дървената скара, импрегнация на новия материал и задължително полагане на дифузно фолио от висок клас (140гр/кв.м). Това позволява на къщите в този район да "дишат", предотвратявайки конденза, който е масов проблем при старите гредореди.
                                        </p>

                                        <h2>Старият Град на Пловдив: Реставрация и Тенекеджийска прецизност</h2>
                                        <p>
                                            Работата в <strong>Стария град на Пловдив</strong> изисква не само умения на майстор, но и на реставратор. Тук <strong>ремонтът на покриви</strong> трябва да спазва строги архитектурни изисквания. Използваме автентични керамични керемиди и специализирани <strong>тенекеджийски услуги</strong> за обшиване на специфичните еркери и капандури.
                                        </p>
                                        <p>
                                            Нашите тенекеджии са обучени в детайлното обшиване на комини con поцинкована или медна ламарина, което гарантира, че историческата визия ще бъде запазена, но с модерна защита от течове.
                                        </p>

                                        <h2>Технически детайли: Защо Ирис Билд е лидер в Пловдив?</h2>
                                        <p>
                                            За да предложим най-добрите <strong>цени за ремонт на покриви в Пловдив</strong>, без да правим компромис с качеството, ние инвестираме в собствена механизация. Разполагаме с мобилни екипи, които познават всяка уличка в Пловдив и околните села като <strong>Марково</strong>, <strong>Белащица</strong> и <strong>Ягодово</strong>.
                                        </p>
                                        <ul>
                                            <li><strong>Двойна летвена скара:</strong> Задължителен елемент при всеки ремонт с керемиди в Пловдив. Осигурява въздушен поток, който охлажда конструкцията през лятото.</li>
                                            <li><strong>Скоби за керемиди:</strong> Поради силните ветрове в Тракия, ние механично укрепваме всяка трета керемида – стандарт, който малко бригади в Пловдив спазват.</li>
                                            <li><strong>Хидроизолация con 15г. гаранция:</strong> Използваме италиански воалит General Membrane – доказан в пловдивските условия.</li>
                                        </ul>

                                        <h2>Цени за ремонт на покриви Пловдив 2026</h2>
                                        <p>
                                            Пазарът в Пловдив е конкурентен, но често ниската цена крие риск от използване на материали, които няма да издържат и два сезона. Нашите <a href="/ceni">цени в Пловдив</a> включват пълен логистичен пакет – транспорт, скеле, качване на материали и извозване на отпадъци. Ние гарантираме, че офертата, която получите след безплатния оглед, ще бъде крайна и окончателна.
                                        </p>

                                        <h2>Инженерингово решение за всеки теч</h2>
                                        <p>
                                            Независимо дали сте в <strong>Мараша</strong>, <strong>Каменица</strong> или <strong>Смирненски</strong>, ако Вашият покрив плаче за ремонт – не чакайте. Влагата в Пловдив бързо разрушава мазилките и конструкцията. Обадете се на Ирис Билд за професионална консултация. Ние сме Вашите <strong>майстори за покриви в Пловдив</strong>, на които можете да разчитате 24/7.
                                        </p>

                                        <div className="mt-16 bg-slate-100 p-12 rounded-[3rem] border border-slate-200 text-slate-800">
                                            <h3 className="text-2xl font-black uppercase mb-6 flex items-center gap-3">
                                                <HardHat className="text-[#efc802] w-8 h-8" /> Процес на работа в Пловдив:
                                            </h3>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                                <div>
                                                    <span className="text-4xl font-black text-[#efc802] block mb-2">01</span>
                                                    <p className="font-bold uppercase text-xs mb-2">Безплатен Оглед</p>
                                                    <p className="text-xs">До 24 часа пристигаме на обекта в Пловдив или региона.</p>
                                                </div>
                                                <div>
                                                    <span className="text-4xl font-black text-[#efc802] block mb-2">02</span>
                                                    <p className="font-bold uppercase text-xs mb-2">Писмена Оферта</p>
                                                    <p className="text-xs">Детайлно описание на материали и труд con фиксирана крайна цена.</p>
                                                </div>
                                                <div>
                                                    <span className="text-4xl font-black text-[#efc802] block mb-2">03</span>
                                                    <p className="font-bold uppercase text-xs mb-2">Изпълнение</p>
                                                    <p className="text-xs">Бърза работа от сертифициран екип и издаване на 15г. гаранция.</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-12 text-slate-500 italic text-sm">
                                            Keywords: ремонт на покриви Пловдив, хидроизолация Пловдив, цени ремонт на покриви Пловдив, майстори за покриви Пловдив, Тракия Пловдив покриви, Кючук Париж покриви, ремонт на плоски покриви Пловдив.
                                        </div>
                                    </>
                                )}

                                <h2>Нашите Услуги в град {cityName}</h2>
                                <p>
                                    В град {cityName} предлагаме пълен спектър от професионални покривни дейности:
                                </p>
                                <ul>
                                    <li><strong>Основен ремонт на покриви:</strong> Пълно разкриване, почистване на кал, подмяна на скара и полагане на дифузно фолио.</li>
                                    <li><strong>Хидроизолация:</strong> Професионално газопламъчно лепене на воалит и полагане на течна гума за тераси и плоски покриви в {cityName}.</li>
                                    <li><strong>Изграждане на нови покриви:</strong> Проектиране и монтаж на дървени и метални конструкции с висока здравина.</li>
                                    <li><strong>Тенекеджийски услуги:</strong> Обшиване на комини, монтаж на безшевни улуци и водосточни системи в района на {cityName}.</li>
                                </ul>

                                <h2>Защо да изберете Ирис Билд за Вашия обект в {cityName}?</h2>
                                <p>
                                    Ние вярваме, че покривът е най-важната инвестиция за сигурността на Вашия имот. За всеки проект в <strong>{cityName}</strong> ние предоставяме:
                                </p>
                                <ul>
                                    <li>15 години писмена гаранция и легитимен договор.</li>
                                    <li>Директни цени от изпълнител без излишни прекупвачи.</li>
                                    <li>Собствен транспорт и скеле, което ни прави по-бързи от конкуренцията.</li>
                                    <li>Екип от специалисти с над 15г. опит на терен в цяла България.</li>
                                </ul>
                                <p>
                                    Вижте нашите актуални <Link href="/ceni">цени за ремонт на покриви</Link> и се свържете с нас още днес за консултация. Не отлагайте защитата на дома си!
                                </p>
                            </div>
                        </div>

                        <div className="lg:col-span-4 space-y-8">
                            <div className="sticky top-24">
                                <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#efc802]/10 rounded-full blur-3xl"></div>
                                    <h3 className="text-xl font-black mb-8 uppercase tracking-tighter">Бързи Връзки</h3>
                                    <div className="space-y-4">
                                        {services.map((service) => (
                                            <Link 
                                                key={service.href} 
                                                href={service.href}
                                                className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl group hover:bg-[#efc802] hover:text-black transition-all"
                                            >
                                                <span className="font-black text-xs uppercase tracking-widest">{service.title}</span>
                                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </Link>
                                        ))}
                                    </div>

                                    <div className="mt-12 pt-8 border-t border-white/10 text-center">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-[#efc802] mb-4">Обадете се сега</p>
                                        <a 
                                            href="tel:+359892041499" 
                                            className="text-2xl font-black block whitespace-nowrap hover:text-[#efc802] transition-colors"
                                        >
                                            0892 041 499
                                        </a>
                                    </div>
                                </div>

                                <div className="mt-8 bg-[#efc802] rounded-[2.5rem] p-10 shadow-xl group hover:scale-[1.02] transition-transform">
                                    <Zap className="w-10 h-10 text-black mb-6" />
                                    <h4 className="text-xl font-black uppercase tracking-tighter mb-4 leading-none">Безплатен Оглед в {cityName}</h4>
                                    <p className="text-black/70 text-xs font-bold uppercase mb-8">Нашите майстори са на разположение 24/7 за вашия регион.</p>
                                    <Link href="/kontakti" className="inline-flex items-center justify-center gap-2 bg-black text-white w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest whitespace-nowrap">
                                        ЗАЯВИ ОГЛЕД <CheckCircle2 className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
