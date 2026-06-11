
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Script from 'next/script';
import { Phone, CheckCircle2, ShieldCheck, ArrowLeft, ArrowRight, Clock, Award, Hammer, Droplets, Construction, Wind, Home, Zap } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const SERVICE_DATA: Record<string, any> = {
    'remont-na-pokrivi': {
        title: 'Ремонт на Покриви - Професионален Екип, 15г. Гаранция',
        icon: Hammer,
        category: 'Ремонт на Покриви',
        image: 'https://i.ibb.co/gFP32yXN/Gemini-Generated-Image-i1yem2i1yem2i1ye.png',
        description: 'Търсите фирма за ремонт на покриви? ИРИС БИЛД ИНЖЕНЕРИНГ - 15г. гаранция, безплатен оглед, директни цени. Обслужваме София, Пловдив, Варна и цяла България.',
        keywords: ['ремонт на покриви', 'ремонт на покрив', 'ремонт на покриви цени', 'майстор покриви', 'покривен ремонт', 'пренареждане на керемиди', 'ремонт на покриви Sofia', 'хидроизолация покриви'],
        faqItems: [
            { q: 'Колко струва ремонт на покриви?', a: 'Цената зависи от площта, вида на покрива и обема на щетите. Всяка оферта е индивидуална след оглед - предлагаме безплатна диагностика и писмена оферта без скрити такси.' },
            { q: 'Кога е необходим ремонт на покриви?', a: 'Видимите течове, петна по тавана, счупени или липсващи керемиди, ръждясали улуци и мухъл в тавана са сигурни знаци. Препоръчваме профилактичен оглед на всеки 3–5 години, дори без очевидни проблеми.' },
            { q: 'Колко дни отнема ремонтът на покрив?', a: 'За средна едносемейна къща (80–120 кв.м) пълният ремонт отнема 4–7 работни дни. Частичните ремонти и подмяна на керемиди приключват за 1–2 дни. Работим и в събота, за да не разтягаме срока.' },
            { q: 'Давате ли гаранция за ремонта?', a: 'Да - 15 години писмена гаранция с легитимен договор за всеки обект. Гаранцията покрива течове, дефекти в материалите и изпълнението. Работим само с материали от сертифицирани производители (Bramac, Tondach, General Membrane).' },
            { q: 'Работите ли навсякъде в България?', a: 'Да. Разполагаме с мобилни екипи, базирани в Sofia, Пловдив, Варна и Бургас. Обслужваме 60+ града и всички околни села. Транспортът е включен в офертата без допълнителни такси.' },
            { q: 'Трябва ли ми разрешително за ремонт на покрив?', a: 'При стандартен ремонт (смяна на керемиди, хидроизолация) разрешително не се изисква. При структурни промени - повдигане на покрива или надстройка - се налага разрешително. Ние консултираме безплатно по процедурата.' },
        ],
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Покривът е първата защита на Вашия дом от дъжд, сняг и вятър. Когато се появи теч или счупена керемида, всеки ден на изчакване увеличава щетата. В ИРИС БИЛД ИНЖЕНЕРИНГ извършваме <strong>ремонт на покриви</strong> в цяла България - бързо, прецизно и с 15-годишна писмена гаранция. Безплатен оглед, ясна оферта, без изненади.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Кога имате нужда от ремонт на покриви?</h2>
            <p class="mb-4">Не всеки проблем с покрива е видим от пръв поглед. Ето признаците, на които трябва да обърнете внимание:</p>
            <ul class="space-y-3 mb-8 list-none pl-0">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Петна и мухъл по тавана</strong> - влагата вече е проникнала в конструкцията. Отлагането е скъпо.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Счупени, хлъзнали или липсващи керемиди</strong> - при всеки дъжд водата влиза директно в дървото.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Ръждясали или деформирани улуци</strong> - водата не се отвежда правилно и потича по стените.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Видими пукнатини около комина или капандурите</strong> - тези зони са най-честият източник на течове.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Покривът е на повече от 20 години</strong> - дори без видими проблеми, дифузното фолио е амортизирано.</div></li>
            </ul>
            <p class="mb-6">Ако разпознавате поне един от тези симптоми, не чакайте. Обадете се за <a href="/kontakti" class="text-[#efc802] font-black underline">безплатен оглед</a> и ще получите точна диагноза в рамките на 24 часа.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Видове ремонт на покриви - кой е подходящ за Вас?</h2>
            <p class="mb-6">Не всяка ситуация изисква пълна подмяна. ИРИС БИЛД предлага три нива на намеса, за да получите точно това, от което имате нужда - без да плащате повече от необходимото.</p>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 not-prose">
                <div class="bg-slate-50 border border-slate-100 rounded-3xl p-6 shadow-sm">
                    <div class="w-10 h-10 bg-[#efc802]/15 rounded-xl flex items-center justify-center mb-4">
                        <span class="text-[#efc802] font-black text-lg">1</span>
                    </div>
                    <h3 class="text-base font-black uppercase text-slate-900 mb-2">Частичен Ремонт</h3>
                    <p class="text-sm text-slate-600">Смяна на единични счупени керемиди, запечатване на пукнатини около комина, локална хидроизолация. Идеален при ранни признаци или след буря.</p>
                </div>
                <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
                    <div class="w-10 h-10 bg-[#efc802]/20 rounded-xl flex items-center justify-center mb-4">
                        <span class="text-[#efc802] font-black text-lg">2</span>
                    </div>
                    <h3 class="text-base font-black uppercase text-white mb-2">Основен Ремонт</h3>
                    <p class="text-sm text-slate-400">Пълно разкриване, подмяна на амортизирано фолио, ремонт на скарата, пренареждане на всички керемиди. Препоръчан при покриви над 15-20 години.</p>
                </div>
                <div class="bg-slate-50 border border-slate-100 rounded-3xl p-6 shadow-sm">
                    <div class="w-10 h-10 bg-[#efc802]/15 rounded-xl flex items-center justify-center mb-4">
                        <span class="text-[#efc802] font-black text-lg">3</span>
                    </div>
                    <h3 class="text-base font-black uppercase text-slate-900 mb-2">Пълна Реконструкция</h3>
                    <p class="text-sm text-slate-600">Подмяна на носещата дървена конструкция, нова хидроизолация и нови материали от нулата. При тежки щети или промяна на конфигурацията.</p>
                </div>
            </div>
            <p class="mb-6">Не сте сигурни кой вариант се прилага за Вашия случай? Нашият инженер ще направи оглед, ще заснеме покрива и ще Ви даде честна препоръка - без натиск за по-скъпото решение.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Нашият процес на ремонт на покриви стъпка по стъпка</h2>
            <p class="mb-6">Прозрачността е наш принцип. Ето точно какво се случва от обаждането до издаването на гаранцията:</p>
            <ol class="space-y-6 mb-8 list-none pl-0">
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">1</span>
                    <div><strong class="text-slate-900 block mb-1">Безплатен оглед и термографска диагностика</strong><span class="text-slate-600 text-sm">Използваме инфрачервена камера за намиране на скрити течове - точката на протичане често е на метри от мокрото петно по тавана.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">2</span>
                    <div><strong class="text-slate-900 block mb-1">Писмена оферта до 24 часа</strong><span class="text-slate-600 text-sm">Получавате детайлна разбивка по позиции - материали, труд, скеле, транспорт. Без скрити такси, без изненади на финала.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">3</span>
                    <div><strong class="text-slate-900 block mb-1">Разкриване и инспекция на конструкцията</strong><span class="text-slate-600 text-sm">Сваляме старите материали и преглеждаме всяка греда. Амортизираните елементи се заменят с импрегниран дървен материал клас C24.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">4</span>
                    <div><strong class="text-slate-900 block mb-1">Полагане на дифузна мембрана</strong><span class="text-slate-600 text-sm">Монтираме паропропусклива мембрана (минимум 140 г/кв.м), която защитава конструкцията от влага, но позволява на парите да излязат навън - покривът "диша".</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">5</span>
                    <div><strong class="text-slate-900 block mb-1">Двойна летвена скара (контралетви 5×3 см)</strong><span class="text-slate-600 text-sm">Осигурява вертикален въздушен канал под керемидите. Без тази вентилация конденятът остава в дървото и го унищожава за години.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">6</span>
                    <div><strong class="text-slate-900 block mb-1">Пренареждане и механично фиксиране на керемидите</strong><span class="text-slate-600 text-sm">Работим с Bramac, Tondach и Creaton. Всяка крайна керемида се закрепва с ветроупорна скоба - защита при бурни ветрове.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">7</span>
                    <div><strong class="text-slate-900 block mb-1">Тенекеджийски детайли и улуци</strong><span class="text-slate-600 text-sm">Обшиваме комините, капандурите и ребрата с пластифицирана ламарина 0.5 мм. Монтираме безшевни улуци (американски тип) за пълно отводняване.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">8</span>
                    <div><strong class="text-slate-900 block mb-1">Финален преглед и 15-годишна гаранция</strong><span class="text-slate-600 text-sm">Правим контролен оглед заедно с Вас. Подписваме договор и издаваме писмена гаранция. Вашата защита е документирана.</span></div>
                </li>
            </ol>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Материали за ремонт на покриви - само сертифицирани марки</h2>
            <p class="mb-6">Качеството на ремонта е толкова добро, колкото материалите, вложени в него. Ние не правим компромис - работим изключително с водещи производители:</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 not-prose">
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Bramac & Tondach - Керемиди</h3>
                    <p class="text-sm text-slate-600">Австрийско и чешко производство. Бетонови и керамични керемиди с 30+ годишна издръжливост, UV-стабилни покрития и ветроупорна геометрия. Предлагат 30 г. гаранция от производителя.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">General Membrane - Хидроизолация</h3>
                    <p class="text-sm text-slate-600">Италиански SBS-модифицирани битумни мембрани с минерална посипка. Устойчиви на температури от -20°C до +110°C - идеални за Bulgarian климат с екстремни амплитуди.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Divoroll & Tyvek - Дифузни мембрани</h3>
                    <p class="text-sm text-slate-600">Паропропусклива мембрана 140–160 г/кв.м. Позволява водните пари от интериора да излязат, докато не пропуска дъждовна вода. Ключова за предотвратяване на конденз в конструкцията.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Rheinzink & Vmzinc - Ламарина</h3>
                    <p class="text-sm text-slate-600">Пластифицирана поцинкована ламарина 0.5 мм за тенекеджийски детайли. Устойчива на киселинни валежи и градска атмосфера - без ръжда за 40+ години.</p>
                </div>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Ремонт на покриви в цяла България - обслужваме 60+ града</h2>
            <p class="mb-6">Разполагаме с мобилни екипи, базирани стратегически в четирите края на страната. Реагираме при аварии в рамките на 24 часа независимо от местоположението.</p>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 not-prose">
                <a href="/gradove/ремонт-на-покриви-софия" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">София</a>
                <a href="/gradove/ремонт-на-покриви-пловдив" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Пловдив</a>
                <a href="/gradove/ремонт-на-покриви-варна" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Варна</a>
                <a href="/gradove/ремонт-на-покриви-бургас" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Бургас</a>
                <a href="/gradove/ремонт-на-покриви-стара-загора" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Стара Загора</a>
                <a href="/gradove/ремонт-на-покриви-русе" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Русе</a>
                <a href="/gradove/ремонт-на-покриви-велико-търново" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Вел. Търново</a>
                <a href="/gradove/ремонт-на-покриви-благоевград" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Благоевград</a>
            </div>
            <p class="mb-6">Вашият град не е в списъка? <a href="/kontakti" class="text-[#efc802] font-black underline">Свържете се с нас</a> - обслужваме цялата страна. Транспортът е включен в офертата.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Цени за ремонт на покриви - прозрачност без изненади</h2>
            <p class="mb-6">Цената на <strong>ремонта на покрив</strong> зависи от три фактора: площта, вида на покрива и обема на необходимата намеса. Ето ориентировъчните диапазони:</p>
            <div class="overflow-x-auto mb-8 not-prose">
                <table class="w-full text-sm border-collapse">
                    <thead>
                        <tr class="bg-slate-900 text-white">
                            <th class="text-left p-4 font-black rounded-tl-xl">Вид ремонт</th>
                            <th class="text-left p-4 font-black">Ориентировъчна цена</th>
                            <th class="text-left p-4 font-black rounded-tr-xl">Срок</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="border-b border-slate-100 bg-white">
                            <td class="p-4 font-medium text-slate-900">Частична смяна на керемиди</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">1–2 дни</td>
                        </tr>
                        <tr class="border-b border-slate-100 bg-slate-50">
                            <td class="p-4 font-medium text-slate-900">Пренареждане с ново фолио</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">3–5 дни</td>
                        </tr>
                        <tr class="border-b border-slate-100 bg-white">
                            <td class="p-4 font-medium text-slate-900">Основен ремонт + конструкция</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">5–10 дни</td>
                        </tr>
                        <tr class="bg-[#efc802]/10">
                            <td class="p-4 font-black text-slate-900 rounded-bl-xl">Пълна реконструкция</td>
                            <td class="p-4 font-black text-slate-900">По оферта</td>
                            <td class="p-4 font-black text-slate-900 rounded-br-xl">По проект</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p class="mb-6">Всяка оферта е индивидуална. Вижте подробната страница с нашите <a href="/ceni" class="text-[#efc802] font-black underline">цени за ремонт на покриви</a> или се обадете за точна калкулация след оглед.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Защо да изберете ИРИС БИЛД за ремонт на покриви?</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8 not-prose">
                <div class="flex gap-4 items-start bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <span class="text-[#efc802] font-black text-2xl shrink-0">✓</span>
                    <div><strong class="text-slate-900 block text-sm uppercase mb-1">15 години писмена гаранция</strong><span class="text-slate-600 text-sm">Легитимен договор, не само устно обещание. Вашата инвестиция е защитена документално.</span></div>
                </div>
                <div class="flex gap-4 items-start bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <span class="text-[#efc802] font-black text-2xl shrink-0">✓</span>
                    <div><strong class="text-slate-900 block text-sm uppercase mb-1">Директни цени без посредници</strong><span class="text-slate-600 text-sm">Ние сме изпълнителят - не наемаме подизпълнители. Спестявате минимум 20–30% спрямо посредническите фирми.</span></div>
                </div>
                <div class="flex gap-4 items-start bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <span class="text-[#efc802] font-black text-2xl shrink-0">✓</span>
                    <div><strong class="text-slate-900 block text-sm uppercase mb-1">Собствено скеле и техника</strong><span class="text-slate-600 text-sm">Не губим дни в изчакване на наета техника. Нашето скеле е включено в цената - без скрити добавки.</span></div>
                </div>
                <div class="flex gap-4 items-start bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <span class="text-[#efc802] font-black text-2xl shrink-0">✓</span>
                    <div><strong class="text-slate-900 block text-sm uppercase mb-1">Термографска диагностика</strong><span class="text-slate-600 text-sm">Инфрачервена камера открива скритите течове, невидими за окото. Знаем точно откъде идва проблемът.</span></div>
                </div>
                <div class="flex gap-4 items-start bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <span class="text-[#efc802] font-black text-2xl shrink-0">✓</span>
                    <div><strong class="text-slate-900 block text-sm uppercase mb-1">24/7 реакция при аварии</strong><span class="text-slate-600 text-sm">Бурята не чака работно время. Нашият екип е на линия денонощно за спешни случаи.</span></div>
                </div>
                <div class="flex gap-4 items-start bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <span class="text-[#efc802] font-black text-2xl shrink-0">✓</span>
                    <div><strong class="text-slate-900 block text-sm uppercase mb-1">15+ години опит, 500+ обекта</strong><span class="text-slate-600 text-sm">Зад нас стоят стотици реализирани ремонта - от стари тухлени къщи до нови жилищни комплекси.</span></div>
                </div>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Свързани услуги към ремонта на покрив</h2>
            <p class="mb-6">Ремонтът на покриви рядко е изолирана дейност. Ето услугите, с които го допълваме за пълна защита:</p>
            <ul class="space-y-3 mb-8 list-none pl-0">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/hidroizolacia" class="text-[#efc802] font-black underline">Хидроизолация на покриви и тераси</a> - за плоски покриви и тераси, където керемидите не са решението.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/tenekedjiiski-uslugi" class="text-[#efc802] font-black underline">Тенекеджийски услуги</a> - обшиване на комини, безшевни улуци и водосточни системи.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/chastichen-remont-na-pokrivi" class="text-[#efc802] font-black underline">Частичен ремонт на покриви</a> - при локални щети, без нужда от пълно разкриване.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/avariini-remonti" class="text-[#efc802] font-black underline">Аварийни ремонти 24/7</a> - при внезапен теч след буря или градушка.</div></li>
            </ul>

            <div class="bg-slate-900 rounded-[2.5rem] p-10 text-white mt-12 not-prose">
                <h2 class="text-2xl font-black uppercase tracking-tighter mb-4 text-[#efc802]">Готови за ремонт на покриви? Обадете се сега.</h2>
                <p class="text-slate-300 mb-8 font-medium">Безплатен оглед в рамките на 24 часа. Писмена оферта без скрити такси. Работим в цяла България - включително в събота.</p>
                <div class="flex flex-col sm:flex-row gap-4">
                    <a href="tel:+359892041499" class="flex items-center justify-center gap-2 bg-[#efc802] text-black font-black px-8 py-4 rounded-xl hover:scale-105 transition-transform text-sm uppercase tracking-widest">
                        Обади се: 0892 041 499
                    </a>
                    <a href="/kontakti" class="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-black px-8 py-4 rounded-xl hover:bg-white/20 transition-colors text-sm uppercase tracking-widest">
                        Заяви безплатен оглед →
                    </a>
                </div>
            </div>
        `
    },
    'hidroizolacia': {
        title: 'Хидроизолация на Покриви и Тераси - Спрете Течовете Завинаги',
        icon: Droplets,
        category: 'Хидроизолация',
        image: 'https://i.ibb.co/Y4VpWJMY/Gemini-Generated-Image-v693hlv693hlv693.png',
        description: 'Професионална хидроизолация на покриви, тераси и плоски покриви в цяла България. SBS мембрани, течна гума и газопламъчно лепене с 15г. писмена гаранция. Безплатен оглед.',
        keywords: ['хидроизолация на покриви', 'хидроизолация на тераси', 'хидроизолация плосък покрив', 'хидроизолация воалит', 'течна гума хидроизолация', 'хидроизолация цени', 'хидроизолация София', 'хидроизолация Пловдив', 'хидроизолация Варна'],
        faqItems: [
            { q: 'Колко струва хидроизолация на покрив?', a: 'Цената зависи от метода, площта и състоянието на основата. Изготвяме индивидуална оферта след безплатен оглед с термографска диагностика - без скрити такси.' },
            { q: 'Каква е разликата между битумна хидроизолация и течна гума?', a: 'Битумната хидроизолация (воалит/мембрана) се полага с газова горелка и е подходяща за плоски покриви с чиста повърхност. Течната гума е полимерна система, нанасяна с четка или ролер - идеална за тераси, балкони, около комини и капандури, където геометрията е сложна и мембраната не може да прилепне перфектно.' },
            { q: 'Колко дълго трае хидроизолацията?', a: 'При правилно изпълнение - двупластова SBS мембрана върху грундирана основа - хидроизолацията трае 20–25 години. Ние предоставяме 15 години писмена гаранция. Одноплластовите или евтините системи рядко издържат повече от 8–10 години.' },
            { q: 'Трябва ли да се маха старата хидроизолация?', a: 'Зависи от състоянието й. Ако старата мембрана е стабилна и добре залепена - може да се постави нов слой върху нея. Ако е набъбнала, отлепена или с множество пукнатини - задължително се демонтира до бетона. Ние правим термографска диагностика, за да определим точно.' },
            { q: 'Работите ли с хидроизолация на жилищни блокове?', a: 'Да - работим активно с домсъвети и управители на етажна собственост. Изпълняваме хидроизолация на плоски покриви на жилищни блокове в цяла България. Организираме общото събрание с информационни материали и предлагаме поетапно финансиране.' },
            { q: 'Колко дни отнема хидроизолацията?', a: 'За стандартна тераса 30–50 кв.м - 1 ден. За плосък покрив на жилищен блок 200–400 кв.м - 3–5 дни. Работим дори в събота, за да не разтягаме срока.' },
        ],
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Влагата е невидим разрушител - тя не пита дали е удобен момент. Нашата <strong>хидроизолация на покриви и тераси</strong> в цяла България спира течовете завинаги, с инженерна прецизност и 15 години писмена гаранция.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Кога имате нужда от хидроизолация?</h2>
            <p class="mb-4">Не чакайте до мокрото петно по тавана - то означава, че водата вече е в конструкцията. Признаците идват по-рано:</p>
            <ul class="space-y-3 mb-8 list-none pl-0">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Набъбнала или отлепена мембрана</strong> - водата е проникнала под хидроизолацията и я е повдигнала с вътрешно налягане.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Плесен по таванските стени</strong> - дифузна влага, която разяжда мазилката и армировката от вътре.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Хидроизолацията е на повече от 12–15 години</strong> - битумните мембрани се оксидират и губят еластичност. Пукнатините са неизбежни.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Теч при дъжд в тераса или балкон</strong> - най-честата причина е пробита или некачествена хидроизолация в зоната около отвора за оттичане.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Обновяване след строеж</strong> - строителната хидроизолация рядко е с качеството, необходимо за дълготрайност. Препоръчваме преглед в 5-ата година.</div></li>
            </ul>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Видове хидроизолационни системи - кое е правилното за Вас?</h2>
            <p class="mb-6">Изборът на система зависи от типа на повърхността, достъпа и бюджета. Ние работим с три основни технологии:</p>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 not-prose">
                <div class="bg-slate-50 border border-slate-100 rounded-3xl p-6 shadow-sm">
                    <div class="w-10 h-10 bg-[#efc802]/15 rounded-xl flex items-center justify-center mb-4"><span class="text-[#efc802] font-black text-lg">1</span></div>
                    <h3 class="text-base font-black uppercase text-slate-900 mb-2">Битумна мембрана (SBS)</h3>
                    <p class="text-sm text-slate-600">Газопламъчно лепене на двупластова SBS мембрана. Идеална за плоски покриви на жилищни блокове, гаражи и индустриални халета. Трае 20–25 г. при правилен монтаж.</p>
                </div>
                <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
                    <div class="w-10 h-10 bg-[#efc802]/20 rounded-xl flex items-center justify-center mb-4"><span class="text-[#efc802] font-black text-lg">2</span></div>
                    <h3 class="text-base font-black uppercase text-white mb-2">Течна гума (полимерна)</h3>
                    <p class="text-sm text-slate-400">Безшевно покритие, нанасяно с четка. Прилепва към всяка геометрия - идеална за тераси, балкони и зони около комини, капандури и чешми. Не изисква открит огън.</p>
                </div>
                <div class="bg-slate-50 border border-slate-100 rounded-3xl p-6 shadow-sm">
                    <div class="w-10 h-10 bg-[#efc802]/15 rounded-xl flex items-center justify-center mb-4"><span class="text-[#efc802] font-black text-lg">3</span></div>
                    <h3 class="text-base font-black uppercase text-slate-900 mb-2">Полимер-битумна комбинация</h3>
                    <p class="text-sm text-slate-600">Хибридна система - мембрана за основната площ и течна гума за детайлите. Оптималното решение за комплексни проекти с нестандартна геометрия и много преходни зони.</p>
                </div>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Нашият процес - стъпка по стъпка</h2>
            <ol class="space-y-6 mb-8 list-none pl-0">
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">1</span>
                    <div><strong class="text-slate-900 block mb-1">Термографска диагностика</strong><span class="text-slate-600 text-sm">Инфрачервена камера засича влажните зони под мембраната. Знаем точно кое трябва да се смени - не разкриваме здрави зони излишно.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">2</span>
                    <div><strong class="text-slate-900 block mb-1">Демонтаж и подготовка на основата</strong><span class="text-slate-600 text-sm">Старата мембрана се премахва до бетона. Основата се почиства от прах и мазнини. Всички пукнатини и дупки се запълват с хидрофобен разтвор.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">3</span>
                    <div><strong class="text-slate-900 block mb-1">Грундиране с битумен праймер</strong><span class="text-slate-600 text-sm">Праймерът прониква в порите на бетона и създава молекулярна връзка с новата мембрана. Пропускането на тази стъпка е най-честата причина за ранно отлепяне.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">4</span>
                    <div><strong class="text-slate-900 block mb-1">Полагане на хидроизолацията</strong><span class="text-slate-600 text-sm">За SBS мембрана - газопламъчно лепене с 10 см преплитане на шевовете. За течна гума - два слоя с армировъчна мрежа в средата. Температурата на горелката се контролира прецизно.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">5</span>
                    <div><strong class="text-slate-900 block mb-1">Детайли - пароотводи, ъгли, оттоци</strong><span class="text-slate-600 text-sm">Критичните зони около тръбите, оттоците и парапетите се обработват допълнително с течна гума. Тук се концентрират 80% от всички течове.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">6</span>
                    <div><strong class="text-slate-900 block mb-1">Тест за водонепропускливост и гаранция</strong><span class="text-slate-600 text-sm">Задържаме вода на покрива 24–48 часа и проверяваме за теч. Само след успешен тест подписваме договора с 15-годишна писмена гаранция.</span></div>
                </li>
            </ol>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Материали - само сертифицирани марки</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 not-prose">
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">General Membrane - SBS мембрани</h3>
                    <p class="text-sm text-slate-600">Италиански SBS-модифицирани битумни мембрани с минерална посипка. Устойчиви на температури от −20°C до +110°C - критично важно за българския климат с амплитуди над 100°C на покривната повърхност.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Mapei & Sika - Течна гума</h3>
                    <p class="text-sm text-slate-600">Полимерни хидроизолационни системи с удължение при скъсване над 400%. Остават еластични при -30°C и не се разтичат при +80°C. Устойчиви на UV и химическо въздействие.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Битумен праймер BituPrimer</h3>
                    <p class="text-sm text-slate-600">Бърза проникваща способност - прониква до 5 мм в бетона. Гарантира адхезия над 1.5 МПа на мембраната към основата. Без праймер мембраната е бомба с таймер.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Армировъчна полиестерна мрежа</h3>
                    <p class="text-sm text-slate-600">При течна гума армировъчната мрежа поема опъните при температурни деформации. Предотвратява напукването на покритието при слягане на основата - стандарт на ЕС EN 14695.</p>
                </div>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Цени за хидроизолация - ориентировъчни диапазони</h2>
            <div class="overflow-x-auto mb-8 not-prose">
                <table class="w-full text-sm border-collapse">
                    <thead>
                        <tr class="bg-slate-900 text-white">
                            <th class="text-left p-4 font-black rounded-tl-xl">Вид хидроизолация</th>
                            <th class="text-left p-4 font-black">Ориентировъчна цена</th>
                            <th class="text-left p-4 font-black rounded-tr-xl">Срок</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="border-b border-slate-100 bg-white">
                            <td class="p-4 font-medium text-slate-900">Течна гума (тераса/балкон)</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">1 ден</td>
                        </tr>
                        <tr class="border-b border-slate-100 bg-slate-50">
                            <td class="p-4 font-medium text-slate-900">Еднопластова SBS мембрана</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">1–2 дни</td>
                        </tr>
                        <tr class="border-b border-slate-100 bg-white">
                            <td class="p-4 font-medium text-slate-900">Двупластова SBS система</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">2–4 дни</td>
                        </tr>
                        <tr class="bg-[#efc802]/10">
                            <td class="p-4 font-black text-slate-900 rounded-bl-xl">Пълна система с демонтаж</td>
                            <td class="p-4 font-black text-slate-900">По оферта</td>
                            <td class="p-4 font-black text-slate-900 rounded-br-xl">По проект</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p class="mb-6">Вижте подробната страница с нашите <a href="/ceni" class="text-[#efc802] font-black underline">цени за хидроизолация</a> или заявете безплатен оглед за точна калкулация.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Хидроизолация в цяла България - 60+ града</h2>
            <p class="mb-6">Мобилните ни екипи са базирани в София, Пловдив, Варна и Бургас. Обслужваме цялата страна без допълнителна такса за транспорт.</p>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 not-prose">
                <a href="/gradove/ремонт-на-покриви-софия" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">София</a>
                <a href="/gradove/ремонт-на-покриви-пловдив" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Пловдив</a>
                <a href="/gradove/ремонт-на-покриви-варна" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Варна</a>
                <a href="/gradove/ремонт-на-покриви-бургас" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Бургас</a>
                <a href="/gradove/ремонт-на-покриви-стара-загора" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Стара Загора</a>
                <a href="/gradove/ремонт-на-покриви-русе" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Русе</a>
                <a href="/gradove/ремонт-на-покриви-велико-търново" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Вел. Търново</a>
                <a href="/gradove/ремонт-на-покриви-благоевград" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Благоевград</a>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Свързани услуги</h2>
            <ul class="space-y-3 mb-8 list-none pl-0">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/remont-na-pokrivi" class="text-[#efc802] font-black underline">Ремонт на покриви</a> - пълен или частичен ремонт на скатни покриви с керемиди.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/chastichen-remont-na-pokrivi" class="text-[#efc802] font-black underline">Частичен ремонт</a> - при локална хидроизолационна повреда без нужда от пълен демонтаж.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/tenekedjiiski-uslugi" class="text-[#efc802] font-black underline">Тенекеджийски услуги</a> - обшиване на парапети, оттоци и преходни зони около хидроизолацията.</div></li>
            </ul>

            <div class="bg-slate-900 rounded-[2.5rem] p-10 text-white mt-12 not-prose">
                <h2 class="text-2xl font-black uppercase tracking-tighter mb-4 text-[#efc802]">Спрете течовете завинаги. Обадете се сега.</h2>
                <p class="text-slate-300 mb-8 font-medium">Безплатен оглед с термографска диагностика. Писмена оферта до 24 часа. 15г. гаранция на всяка хидроизолация.</p>
                <div class="flex flex-col sm:flex-row gap-4">
                    <a href="tel:+359892041499" class="flex items-center justify-center gap-2 bg-[#efc802] text-black font-black px-8 py-4 rounded-xl hover:scale-105 transition-transform text-sm uppercase tracking-widest">Обади се: 0892 041 499</a>
                    <a href="/kontakti" class="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-black px-8 py-4 rounded-xl hover:bg-white/20 transition-colors text-sm uppercase tracking-widest">Заяви безплатен оглед →</a>
                </div>
            </div>
        `
    },
    'novi-pokrivi': {
        title: 'Изграждане на Нови Покриви - Дърво и Метал от А до Я',
        icon: Construction,
        category: 'Нови Покриви',
        image: 'https://i.ibb.co/35XdVJFX/Gemini-Generated-Image-k8g4yjk8g4yjk8g4.png',
        description: 'Изграждане на нови покриви с дървена или метална конструкция в цяла България. Проектиране, доставка и монтаж с 15г. гаранция. Bramac, Tondach, Creaton.',
        keywords: ['изграждане на нов покрив', 'нови покриви цени', 'покривна конструкция', 'дървена покривна конструкция', 'метален покрив', 'нов покрив София', 'нов покрив Пловдив', 'покрив от нулата', 'покривни конструкции България'],
        faqItems: [
            { q: 'Колко струва изграждането на нов покрив?', a: 'Цената зависи от конструкцията, площта и избраните материали. Изготвяме пълна калкулация след измерване на обекта и конструктивно проектиране - свържете се с нас за безплатна оферта.' },
            { q: 'Колко дни отнема изграждането на нов покрив?', a: 'За стандартна едносемейна къща с площ 100–150 кв.м - 10–15 работни дни. Включва монтаж на конструкцията, фолио, летви, керемиди и тенекеджийски детайли. По-сложните форми с много ребра и капандури отнемат повече.' },
            { q: 'Трябва ли разрешително за нов покрив?', a: 'При замяна на покрив без промяна на конфигурацията и котата на билото - обикновено не е необходимо разрешително. При повдигане на покрива, промяна на наклона или добавяне на мансарда е задължително разрешително за строеж. Консултираме безплатно по процедурата.' },
            { q: 'Какви материали препоръчвате за нов покрив?', a: 'За дълготрайност препоръчваме бетонови керемиди Bramac или керамични Tondach - и двете с 30+ г. гаранция от производителя. За конструкцията - сух импрегниран смърч клас C24. За хидроизолационното фолио - Divoroll или Tyvek с паропропускливост над 2000 g/m²/24h.' },
            { q: 'Изграждате ли покриви навсякъде в България?', a: 'Да - разполагаме с мобилни екипи в цялата страна. Транспортът е включен в офертата без допълнителна такса. Реагираме в рамките на 48 часа от запитването.' },
        ],
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Новият покрив е инвестиция за 30–50 години. В ИРИС БИЛД ИНЖЕНЕРИНГ поемаме обекта от гола плоча до последния капак - проектиране, конструкция, материали и монтаж с <strong>15 години писмена гаранция</strong>.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Видове покривни конструкции - кое е правилното?</h2>
            <p class="mb-6">Всяка сграда има различни изисквания. Ние работим с три основни типа конструкции:</p>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 not-prose">
                <div class="bg-slate-50 border border-slate-100 rounded-3xl p-6 shadow-sm">
                    <div class="w-10 h-10 bg-[#efc802]/15 rounded-xl flex items-center justify-center mb-4"><span class="text-[#efc802] font-black text-lg">1</span></div>
                    <h3 class="text-base font-black uppercase text-slate-900 mb-2">Дървена гредова конструкция</h3>
                    <p class="text-sm text-slate-600">Класическата система с главни греди, ребра и летви. Подходяща за всички наклони. Материал - сух импрегниран смърч C24. Лека, но изключително здрава при правилно оразмеряване.</p>
                </div>
                <div class="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
                    <div class="w-10 h-10 bg-[#efc802]/20 rounded-xl flex items-center justify-center mb-4"><span class="text-[#efc802] font-black text-lg">2</span></div>
                    <h3 class="text-base font-black uppercase text-white mb-2">Стоманена конструкция</h3>
                    <p class="text-sm text-slate-400">Профилирана стомана за покриви с голям отвор - производствени халета, търговски сгради. Не се поддава на биологично разграждане. Комбинира се с трапецовидна ламарина или сандвич панели.</p>
                </div>
                <div class="bg-slate-50 border border-slate-100 rounded-3xl p-6 shadow-sm">
                    <div class="w-10 h-10 bg-[#efc802]/15 rounded-xl flex items-center justify-center mb-4"><span class="text-[#efc802] font-black text-lg">3</span></div>
                    <h3 class="text-base font-black uppercase text-slate-900 mb-2">Комбинирана система</h3>
                    <p class="text-sm text-slate-600">Стоманени главни носачи с дървени ребра. Оптималното решение за мансарди и надстройки на съществуващи сгради - минимално тегло при максимална носимоспособност.</p>
                </div>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Видове покривни материали - правилният избор</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 not-prose">
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Bramac & Tondach - Бетонови и Керамични</h3>
                    <p class="text-sm text-slate-600">Австрийско и чешко производство. 30+ г. гаранция от производителя. UV-стабилни покрития, ветроупорна геометрия. Избор за трайност и естетика - най-популярните в България.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Creaton - Премиум керамика</h3>
                    <p class="text-sm text-slate-600">Немско производство. Естествена глина, изпечена при 1000°C. Нулева водопоглъщаемост, устойчивост на киселини и смог. Идеален за исторически сгради и вили.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Metrotile - Метални керемиди</h3>
                    <p class="text-sm text-slate-600">Поцинкована стомана с полиестерно покритие. Тегло само 4–5 кг/кв.м - идеална при ограничена носимоспособност на конструкцията. Монтаж 2× по-бърз от класическите керемиди.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Divoroll & Tyvek - Дифузни фолия</h3>
                    <p class="text-sm text-slate-600">Паропропусклива мембрана с Sd < 0.02 m. Пропуска водните пари от интериора навън, но блокира дъждовната вода. Задължителен компонент при всяка нова конструкция.</p>
                </div>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Нашият процес - от проект до гаранция</h2>
            <ol class="space-y-6 mb-8 list-none pl-0">
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">1</span>
                    <div><strong class="text-slate-900 block mb-1">Измерване и проектиране</strong><span class="text-slate-600 text-sm">Заснемаме обекта, изчисляваме натоварванията (сняг, вятър, тегло на керемидите) и изготвяме конструктивен проект. Изборът на сечение на ребрата не е по усет - по формула.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">2</span>
                    <div><strong class="text-slate-900 block mb-1">Монтаж на конструкцията</strong><span class="text-slate-600 text-sm">Импрегниран дървен материал или стомана - монтираме с прецизни метални съединители. Всяко кръстовище се осигурява с двустранен нокт или болт.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">3</span>
                    <div><strong class="text-slate-900 block mb-1">Паропропусклива мембрана и летви</strong><span class="text-slate-600 text-sm">Мембраната се полага с 15 см преплитане. Контралетвите (5×3 см) осигуряват въздушния канал. Летвите за керемидите се монтират по точното стъпало на избрания модел.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">4</span>
                    <div><strong class="text-slate-900 block mb-1">Полагане на керемидите</strong><span class="text-slate-600 text-sm">Работим методично от стреха нагоре. Периферните и билните керемиди се закрепват с ветроупорни скоби. При скат над 45° - фиксираме всяка керемида.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">5</span>
                    <div><strong class="text-slate-900 block mb-1">Тенекеджийски детайли и улуци</strong><span class="text-slate-600 text-sm">Обшиване на всички преходни зони - комини, ребра, стрехи. Монтаж на безшевни американски улуци. Пластифицирана ламарина 0.5 мм - без ръжда за 40+ г.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">6</span>
                    <div><strong class="text-slate-900 block mb-1">Финален контрол и 15-годишна гаранция</strong><span class="text-slate-600 text-sm">Проверка на всяка керемида, всеки шев и детайл. Подписваме договор с 15-годишна писмена гаранция и предаваме обекта.</span></div>
                </li>
            </ol>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Цени за нови покриви - ориентировъчни диапазони</h2>
            <div class="overflow-x-auto mb-8 not-prose">
                <table class="w-full text-sm border-collapse">
                    <thead>
                        <tr class="bg-slate-900 text-white">
                            <th class="text-left p-4 font-black rounded-tl-xl">Вид покрив</th>
                            <th class="text-left p-4 font-black">Ориентировъчна цена</th>
                            <th class="text-left p-4 font-black rounded-tr-xl">Срок</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="border-b border-slate-100 bg-white">
                            <td class="p-4 font-medium text-slate-900">Метални керемиди + конструкция</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">7–10 дни</td>
                        </tr>
                        <tr class="border-b border-slate-100 bg-slate-50">
                            <td class="p-4 font-medium text-slate-900">Бетонови керемиди Bramac + конструкция</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">10–14 дни</td>
                        </tr>
                        <tr class="border-b border-slate-100 bg-white">
                            <td class="p-4 font-medium text-slate-900">Керамика Tondach/Creaton + конструкция</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">12–18 дни</td>
                        </tr>
                        <tr class="bg-[#efc802]/10">
                            <td class="p-4 font-black text-slate-900 rounded-bl-xl">Мансарда / сложна форма</td>
                            <td class="p-4 font-black text-slate-900">По оферта</td>
                            <td class="p-4 font-black text-slate-900 rounded-br-xl">По проект</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <p class="mb-6">Вижте <a href="/ceni" class="text-[#efc802] font-black underline">пълната ценова страница</a> или заявете безплатен оглед и получете точна оферта за Вашия обект.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Изграждаме нови покриви в цяла България</h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 not-prose">
                <a href="/gradove/ремонт-на-покриви-софия" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">София</a>
                <a href="/gradove/ремонт-на-покриви-пловдив" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Пловдив</a>
                <a href="/gradove/ремонт-на-покриви-варна" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Варна</a>
                <a href="/gradove/ремонт-на-покриви-бургас" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Бургас</a>
                <a href="/gradove/ремонт-на-покриви-стара-загора" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Стара Загора</a>
                <a href="/gradove/ремонт-на-покриви-велико-търново" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Вел. Търново</a>
                <a href="/gradove/ремонт-на-покриви-русе" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Русе</a>
                <a href="/gradove/ремонт-на-покриви-благоевград" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Благоевград</a>
            </div>

            <div class="bg-slate-900 rounded-[2.5rem] p-10 text-white mt-12 not-prose">
                <h2 class="text-2xl font-black uppercase tracking-tighter mb-4 text-[#efc802]">Готови за нов покрив? Започнете с безплатен оглед.</h2>
                <p class="text-slate-300 mb-8 font-medium">Измерване, конструктивен съвет и писмена оферта - без задължение. Работим в цяла България с включен транспорт.</p>
                <div class="flex flex-col sm:flex-row gap-4">
                    <a href="tel:+359892041499" class="flex items-center justify-center gap-2 bg-[#efc802] text-black font-black px-8 py-4 rounded-xl hover:scale-105 transition-transform text-sm uppercase tracking-widest">Обади се: 0892 041 499</a>
                    <a href="/kontakti" class="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-black px-8 py-4 rounded-xl hover:bg-white/20 transition-colors text-sm uppercase tracking-widest">Заяви безплатен оглед →</a>
                </div>
            </div>
        `
    },
    'tenekedjiiski-uslugi': {
        title: 'Тенекеджийски Услуги и Водосточни Системи - Прецизност в Детайлите',
        icon: Wind,
        category: 'Тенекеджийски Услуги',
        image: 'https://i.ibb.co/ksTQ26zq/image.png',
        description: 'Тенекеджийски услуги: обшиване на комини, безшевни улуци, водосточни системи, поли и бордове. Пластифицирана ламарина с 15г. гаранция. Цяла България.',
        keywords: ['тенекеджийски услуги', 'безшевни улуци', 'обшиване на комин', 'водосточна система', 'тенекеджия София', 'улуци монтаж', 'поли на покрив', 'тенекеджийски работи', 'водостоци цени'],
        faqItems: [
            { q: 'Колко струват тенекеджийски услуги?', a: 'Цените зависят от вида работа, площта и избраните материали. Предлагаме безплатен оглед и точна оферта в рамките на 24 часа без скрити такси.' },
            { q: 'Какви материали използвате за тенекеджийски работи?', a: 'Работим с пластифицирана поцинкована ламарина 0.5 мм с полиестерно покритие - устойчива на киселинни дъждове и UV без ръжда за 40+ години. За по-висок клас - алуминиева или Rheinzink цинкова ламарина. Никога не използваме стандартна нетретирана поцинковка.' },
            { q: 'Кога трябва да се смени улукът?', a: 'При ръжда по дъното, деформации или пукнатини - незабавно. При теч в съединенията и снадките - рискът е постепенно унищожаване на челната дъска и стрехата. Препоръчваме преглед на всеки 5 години. Безшевните улуци нямат снадки и трайността им е 3× по-висока.' },
            { q: 'Какво е безшевен улук и защо е по-добър?', a: 'Безшевният (американски тип) улук се изработва на място с машина, която огъва ламарината в точния размер на стрехата - без снадки. Традиционните улуци имат снадки на всеки 2–3 м, където водата протича при запушване или заледяване. Без снадки - без течове.' },
            { q: 'Обшивате ли комини на стари сгради?', a: 'Да - специализираме се в обшиване на комини на сгради от всички епохи. При стари тухлени комини с напукана мазилка първо изпълняваме циментово кърпене, след което монтираме пластифицирана ламаринена обшивка с уплътнение. Проблемните зони около комина са отговорни за 35% от всички покривни течове.' },
        ],
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Металните детайли са последната линия на защита на покрива. Лошо изпълнена тенекеджийска работа около комин или с разпаднат улук може да унищожи новата хидроизолация за един сезон. В ИРИС БИЛД правим <strong>тенекеджийски услуги</strong> с пластифицирана ламарина и гарантираме всеки детайл с писмена гаранция.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Пълен обхват на тенекеджийски услуги</h2>
            <ul class="space-y-3 mb-8 list-none pl-0">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Безшевни улуци (американски тип)</strong> - изработват се на място с машина в точния размер на стрехата. Без снадки = без течове. Диаметри ∅100, ∅125, ∅150 мм.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Обшиване на комини</strong> - четиристранна ламаринена обшивка с правилно стъпало (ендова). Критичната зона, отговорна за 35% от всички покривни течове.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Подулучни и надулучни поли</strong> - защита на челните дъски и стрехите от задръстване и гниене. Пластифицирана ламарина с капилярен прекъсвач.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Ендови и ребра</strong> - вътрешни и външни ъгли на покрива. Правилно изпълнената ендова е невидима, но критична за отводняването при интензивен дъжд.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Обшивки около капандури</strong> - прецизна работа с уплътняващ силикон и разширителен елемент за компенсиране на температурните деформации.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Снегозадържащи системи</strong> - монтаж на снегозадържатели по стрехата за предотвратяване на лавинно падане на сняг върху хора и автомобили.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Водосточни тръби и колена</strong> - вертикалните водостоци с правилно наклонени колена извеждат водата далеч от фундамента на сградата.</div></li>
            </ul>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Защо пластифицираната ламарина е задължителна?</h2>
            <p class="mb-6">Стандартната поцинкована ламарина губи защитния си слой за 5–8 години в градска среда - киселинните дъждове от азотни оксиди ускоряват корозията. В ИРИС БИЛД работим изключително с:</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 not-prose">
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Пластифицирана ламарина 0.5 мм</h3>
                    <p class="text-sm text-slate-600">Поцинкована стомана с полиестерно покритие 25 μm. Устойчива на UV, киселини и механични удари. Гаранция 40+ г. без ръжда. Налична в 20+ цвята по RAL.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Rheinzink & VMzinc - цинк</h3>
                    <p class="text-sm text-slate-600">Естествена патина, която самозащитава повърхността. Без никакво допълнително покритие. Използваме за архитектурни детайли и исторически сгради, където се изисква автентичен вид.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Алуминий 0.7 мм</h3>
                    <p class="text-sm text-slate-600">Нулева корозия, 1/3 от теглото на стоманата. Идеален за морски климат (Варна, Бургас, Поморие), където солената влага е агресивна за всеки метал освен алуминий.</p>
                </div>
                <div class="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h3 class="font-black text-slate-900 uppercase text-sm mb-3">Неутрален силикон Sika</h3>
                    <p class="text-sm text-slate-600">При всички тенекеджийски детайли уплътняваме с неутрален силикон (не оцетен!). Оцетният силикон реагира с цинка и ускорява корозията. Sika SiliconeN остава еластичен 25+ г.</p>
                </div>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Цени за тенекеджийски услуги</h2>
            <div class="overflow-x-auto mb-8 not-prose">
                <table class="w-full text-sm border-collapse">
                    <thead>
                        <tr class="bg-slate-900 text-white">
                            <th class="text-left p-4 font-black rounded-tl-xl">Услуга</th>
                            <th class="text-left p-4 font-black">Ориентировъчна цена</th>
                            <th class="text-left p-4 font-black rounded-tr-xl">Срок</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="border-b border-slate-100 bg-white">
                            <td class="p-4 font-medium text-slate-900">Безшевен улук ∅125</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">1 ден</td>
                        </tr>
                        <tr class="border-b border-slate-100 bg-slate-50">
                            <td class="p-4 font-medium text-slate-900">Обшиване на комин</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">2–4 часа</td>
                        </tr>
                        <tr class="border-b border-slate-100 bg-white">
                            <td class="p-4 font-medium text-slate-900">Подулучни и надулучни поли</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">1 ден</td>
                        </tr>
                        <tr class="bg-[#efc802]/10">
                            <td class="p-4 font-black text-slate-900 rounded-bl-xl">Пълен тенекеджийски пакет</td>
                            <td class="p-4 font-black text-slate-900">По оферта</td>
                            <td class="p-4 font-black text-slate-900 rounded-br-xl">1–3 дни</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Тенекеджийски услуги в цяла България</h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 not-prose">
                <a href="/gradove/ремонт-на-покриви-софия" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">София</a>
                <a href="/gradove/ремонт-на-покриви-пловдив" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Пловдив</a>
                <a href="/gradove/ремонт-на-покриви-варна" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Варна</a>
                <a href="/gradove/ремонт-на-покриви-бургас" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Бургас</a>
                <a href="/gradove/ремонт-на-покриви-стара-загора" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Стара Загора</a>
                <a href="/gradove/ремонт-на-покриви-русе" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Русе</a>
                <a href="/gradove/ремонт-на-покриви-велико-търново" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Вел. Търново</a>
                <a href="/gradove/ремонт-на-покриви-благоевград" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Благоевград</a>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Свързани услуги</h2>
            <ul class="space-y-3 mb-8 list-none pl-0">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/remont-na-pokrivi" class="text-[#efc802] font-black underline">Ремонт на покриви</a> - тенекеджийството е финалният етап на всеки качествен ремонт.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/hidroizolacia" class="text-[#efc802] font-black underline">Хидроизолация</a> - правилните тенекеджийски детайли удвояват живота на хидроизолацията.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/avariini-remonti" class="text-[#efc802] font-black underline">Аварийни ремонти</a> - разпаднат улук или съборен комин след буря изисква спешна намеса.</div></li>
            </ul>

            <div class="bg-slate-900 rounded-[2.5rem] p-10 text-white mt-12 not-prose">
                <h2 class="text-2xl font-black uppercase tracking-tighter mb-4 text-[#efc802]">Детайлите правят разликата. Обадете се сега.</h2>
                <p class="text-slate-300 mb-8 font-medium">Безплатен оглед и оферта до 24 часа. Пластифицирана ламарина с 15г. гаранция. Работим в цяла България.</p>
                <div class="flex flex-col sm:flex-row gap-4">
                    <a href="tel:+359892041499" class="flex items-center justify-center gap-2 bg-[#efc802] text-black font-black px-8 py-4 rounded-xl hover:scale-105 transition-transform text-sm uppercase tracking-widest">Обади се: 0892 041 499</a>
                    <a href="/kontakti" class="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-black px-8 py-4 rounded-xl hover:bg-white/20 transition-colors text-sm uppercase tracking-widest">Заяви безплатен оглед →</a>
                </div>
            </div>
        `
    },
    'nadstroika-na-tavani': {
        title: 'Надстройка на Тавани и Мансарди - Ново Жилищно Пространство',
        icon: Home,
        category: 'Надстройка на Тавани',
        image: 'https://i.ibb.co/XxDmhzrB/Gemini-Generated-Image-9gh9989gh9989gh9.png',
        description: 'Надстройка и преустройство на тавани в мансарди. Повдигане на покрив, топлоизолация, хидроизолация и пълни довършителни работи. 15г. гаранция в цяла България.',
        keywords: ['надстройка на таван', 'преустройство на таван в мансарда', 'повдигане на покрив', 'мансарда изграждане', 'таван жилище', 'надстройка цени', 'мансарда София', 'мансарда Пловдив', 'обитаемо подпокривно пространство'],
        faqItems: [
            { q: 'Колко струва надстройка на таван?', a: 'Цената зависи от обема на строителните работи, площта и избраните материали. Всеки проект е индивидуален - изготвяме безплатна оферта след оглед и конструктивна оценка.' },
            { q: 'Трябва ли разрешително за надстройка на таван?', a: 'Да - надстройката на таван и преустройството му в жилищно помещение задължително изисква разрешително за строеж. Необходим е одобрен архитектурен проект и конструктивно становище. Ние консултираме безплатно за процедурата и работим с лицензирани архитекти.' },
            { q: 'Колко дни отнема надстройката на таван?', a: 'За стандартен таван 60–100 кв.м с цялостна мансарда - 3–6 седмици. Разбива се на фази: конструктивни работи (1–2 седм.), покривни работи (1 седм.), изолация и гипсокартон (1–2 седм.), довършителни работи. Работим по фиксиран график.' },
            { q: 'Какъв вид топлоизолация препоръчвате за мансарда?', a: 'За скатните покривни плоскости препоръчваме минерална вата 15–20 см (λ=0.035–0.040 W/mK) между и под ребрата. За пода - XPS или PIR плочи 8–10 см. Правилната изолация намалява сметките за отопление с 30–40% и е изисквана по наредбата за енергийна ефективност.' },
            { q: 'Поставяте ли капандури при надстройката?', a: 'Да - монтираме покривни прозорци Velux или Fakro, вкл. с дистанционно управление и дъждов сензор. Капандурите осигуряват необходимата светлина и вентилация в мансардата. Правилният им размер и позиция се планира в проекта.' },
        ],
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Неизползваният таван е скрито квадратно пространство, което чака да стане спалня, кабинет или игрална стая. ИРИС БИЛД трансформира тавани в пълноценни <strong>мансардни жилища</strong> - от разрешителното до последния слой боя.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Какво включва надстройката на таван?</h2>
            <ul class="space-y-3 mb-8 list-none pl-0">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Архитектурен и конструктивен проект</strong> - задължителен за разрешителното. Работим с лицензирани архитекти и конструктори.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Повдигане на покривната конструкция</strong> - увеличаване на полезната светла височина до 2.5–3.0 м. Стоманени или дървени носачи.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Нова покривна система с хидроизолация</strong> - мембрана, летви, керемиди или метални покривни материали.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Топлоизолация на скатовете и пода</strong> - минерална вата 15–20 см + паробариерно фолио за енергийна ефективност.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Монтаж на покривни прозорци (Velux/Fakro)</strong> - естествена светлина и вентилация. Електрически с дъждов сензор по заявка.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Гипсокартонни конструкции</strong> - стени, тавани и ниши. Двоен слой гипсокартон за шумоизолация от покрива.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Електро, ВиК и ОВК инсталации</strong> - по заявка. Работим с лицензирани подизпълнители за всяка специалност.</div></li>
            </ul>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Процесът стъпка по стъпка</h2>
            <ol class="space-y-6 mb-8 list-none pl-0">
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">1</span>
                    <div><strong class="text-slate-900 block mb-1">Оглед и консултация</strong><span class="text-slate-600 text-sm">Измерваме тавана, проверяваме носимоспособността на плочата и консултираме за разрешителното. Безплатно и без задължение.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">2</span>
                    <div><strong class="text-slate-900 block mb-1">Проектиране и разрешително</strong><span class="text-slate-600 text-sm">Архитектурен проект, конструктивно становище, одобрение в общината. Ние координираме целия процес - Вие само подписвате документите.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">3</span>
                    <div><strong class="text-slate-900 block mb-1">Конструктивни работи</strong><span class="text-slate-600 text-sm">Демонтаж на съществуващата конструкция, монтаж на нови носачи и повдигане на покривния ръб до желаната кота.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">4</span>
                    <div><strong class="text-slate-900 block mb-1">Покривна система и хидроизолация</strong><span class="text-slate-600 text-sm">Мембрана, летви, керемиди, тенекеджийски детайли. Покривът трябва да е водонепропусклив преди всяка вътрешна работа.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">5</span>
                    <div><strong class="text-slate-900 block mb-1">Изолация, гипсокартон, прозорци</strong><span class="text-slate-600 text-sm">Минерална вата между ребрата, паробариерно фолио, гипсокартон. Монтаж на покривните прозорци Velux/Fakro.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">6</span>
                    <div><strong class="text-slate-900 block mb-1">Предаване с документи</strong><span class="text-slate-600 text-sm">Акт 15/16 (въвеждане в експлоатация), договор с 15-годишна гаранция за покривната система и инструкция за поддръжка.</span></div>
                </li>
            </ol>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Ориентировъчни цени за надстройка</h2>
            <div class="overflow-x-auto mb-8 not-prose">
                <table class="w-full text-sm border-collapse">
                    <thead>
                        <tr class="bg-slate-900 text-white">
                            <th class="text-left p-4 font-black rounded-tl-xl">Вид работа</th>
                            <th class="text-left p-4 font-black">Ориентировъчна цена</th>
                            <th class="text-left p-4 font-black rounded-tr-xl">Срок</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="border-b border-slate-100 bg-white">
                            <td class="p-4 font-medium text-slate-900">Само покривна конструкция</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">1–2 седм.</td>
                        </tr>
                        <tr class="border-b border-slate-100 bg-slate-50">
                            <td class="p-4 font-medium text-slate-900">Конструкция + изолация + гипсокартон</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">3–5 седм.</td>
                        </tr>
                        <tr class="border-b border-slate-100 bg-white">
                            <td class="p-4 font-medium text-slate-900">Пълна мансарда до ключ</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">6–10 седм.</td>
                        </tr>
                        <tr class="bg-[#efc802]/10">
                            <td class="p-4 font-black text-slate-900 rounded-bl-xl">Проект + разрешително</td>
                            <td class="p-4 font-black text-slate-900">По договаряне</td>
                            <td class="p-4 font-black text-slate-900 rounded-br-xl">4–8 седм.</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Свързани услуги</h2>
            <ul class="space-y-3 mb-8 list-none pl-0">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/novi-pokrivi" class="text-[#efc802] font-black underline">Нови покриви</a> - всяка надстройка изисква изграждане на нова покривна система.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/hidroizolacia" class="text-[#efc802] font-black underline">Хидроизолация</a> - задължителна стъпка преди всяка вътрешна работа на мансардата.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/tenekedjiiski-uslugi" class="text-[#efc802] font-black underline">Тенекеджийски услуги</a> - прецизни ламаринени детайли около прозорците и стрехите.</div></li>
            </ul>

            <div class="bg-slate-900 rounded-[2.5rem] p-10 text-white mt-12 not-prose">
                <h2 class="text-2xl font-black uppercase tracking-tighter mb-4 text-[#efc802]">Превърнете тавана в мансарда. Безплатен оглед днес.</h2>
                <p class="text-slate-300 mb-8 font-medium">Консултация за разрешителното, конструктивен съвет и писмена оферта - без задължение. 15г. гаранция на покривната система.</p>
                <div class="flex flex-col sm:flex-row gap-4">
                    <a href="tel:+359892041499" class="flex items-center justify-center gap-2 bg-[#efc802] text-black font-black px-8 py-4 rounded-xl hover:scale-105 transition-transform text-sm uppercase tracking-widest">Обади се: 0892 041 499</a>
                    <a href="/kontakti" class="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-black px-8 py-4 rounded-xl hover:bg-white/20 transition-colors text-sm uppercase tracking-widest">Заяви безплатен оглед →</a>
                </div>
            </div>
        `
    },
    'avariini-remonti': {
        title: 'Аварийни Ремонти на Покриви - 24/7 Реакция в Цяла България',
        icon: ShieldCheck,
        category: 'Аварийни Ремонти',
        image: 'https://i.ibb.co/VphR6hPd/Gemini-Generated-Image-hhvprehhvprehhvp.png',
        description: 'Аварийни ремонти на покриви 24/7 в цяла България. Реакция до 4 часа при теч, буря и градушка. Временно покритие и постоянна поправка с 15г. гаранция.',
        keywords: ['аварийни ремонти покриви', 'спешен ремонт покрив', 'теч от покрив 24 часа', 'ремонт покрив след буря', 'аварийни покривни услуги', 'спешен теч покрив София', 'ремонт покрив след градушка', 'покрив авария', 'авариен майстор покриви'],
        faqItems: [
            { q: 'Колко бързо реагирате при авария?', a: 'При аварийно обаждане реагираме в рамките на 4 часа в София, Пловдив, Варна и Бургас. За останалите градове - до 8 часа. Работим 24/7, включително в събота, неделя и празнични дни. Нямаме извънредни такси за извънработно време.' },
            { q: 'Какво правите при авариен теч от покрив?', a: 'Стъпките са: 1) Диагностика с термокамера за точно локализиране на пробива. 2) Монтаж на временно полиетиленово платнище ако условията не позволяват постоянен ремонт. 3) Постоянен ремонт - смяна на счупени керемиди, запечатване на пробити мембрани или поправка на улук. 4) Тест за водонепропускливост.' },
            { q: 'Колко струва авариен ремонт на покрив?', a: 'Цената зависи от мащаба на повредата. При обаждане оценяваме ситуацията и даваме ориентировъчна информация. Точна оферта след оглед на обекта - нямаме скрити или извънредни такси за нощно обслужване.' },
            { q: 'Покрива ли застраховката аварийните ремонти?', a: 'При щети от природни бедствия (буря, градушка, мълния) повечето имуществени застраховки покриват ремонта. Ние издаваме официален документ с описание на щетите - приет от всички застрахователи. Консултираме и при казус с вашия застрахователен брокер.' },
            { q: 'Работите ли навсякъде в България при авария?', a: 'Да - разполагаме с авариен екип, базиран в четирите краища на страната. При обаждане определяме най-близкия свободен екип. Транспортът е включен в ремонтната цена - без допълнителни такси.' },
        ],
        content: `
            <p class="text-xl font-bold text-slate-900 mb-8 leading-relaxed">Бурята не чака работно время. При внезапен теч, съборена керемида или покрив повреден от градушка - всяка минута означава повече влага в конструкцията. ИРИС БИЛД ИНЖЕНЕРИНГ е на линия <strong>24 часа, 7 дни в седмицата</strong> с авариен екип в цяла България.</p>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Кога се налага авариен ремонт?</h2>
            <ul class="space-y-3 mb-8 list-none pl-0">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Теч при или след дъжд</strong> - водата вече е в конструкцията. Всеки час без намеса увеличава площта на влажното петно и риска от гниене.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Щети от буря</strong> - съборени или изместени керемиди, счупени улуци, повредени ламаринени детайли около комина.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Градушка</strong> - пробити или напукани керемиди и метални покривни панели. Не винаги е видимо отдолу - необходим е оглед отгоре.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Мълния</strong> - може да разруши комин или конструктивни елементи. Изисква незабавна оценка на безопасността.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">✓</span><div><strong class="text-slate-900">Паднало дърво или клон</strong> - механична повреда на покривната повърхност. Отворената дупка трябва да се покрие в рамките на часове.</div></li>
            </ul>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Как протича аварийната намеса?</h2>
            <ol class="space-y-6 mb-8 list-none pl-0">
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">1</span>
                    <div><strong class="text-slate-900 block mb-1">Обаждане и мобилизация - до 30 мин.</strong><span class="text-slate-600 text-sm">Приемате обаждането, описвате ситуацията. Ние изпращаме най-близкия наличен авариен екип с пълно оборудване. Никакво чакане до следващия работен ден.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">2</span>
                    <div><strong class="text-slate-900 block mb-1">Диагностика на покрива</strong><span class="text-slate-600 text-sm">Екипът се качва на покрива и локализира всички повреди. При нужда - термографска камера за скрита влага. Оценяваме дали е нужно временно или постоянно решение.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">3</span>
                    <div><strong class="text-slate-900 block mb-1">Временно покритие (при нужда)</strong><span class="text-slate-600 text-sm">Ако условията не позволяват постоянен ремонт (силен вятър, нощ, ниска температура), монтираме армирано полиетиленово платнище - спира водата незабавно.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">4</span>
                    <div><strong class="text-slate-900 block mb-1">Постоянен аварийен ремонт</strong><span class="text-slate-600 text-sm">Смяна на счупените керемиди, запечатване на мембраната, поправка на улука или обшивката. Работим с материали от склад - без чакане за доставка.</span></div>
                </li>
                <li class="flex gap-4 items-start">
                    <span class="w-8 h-8 bg-[#efc802] text-black font-black rounded-full flex items-center justify-center shrink-0 text-sm">5</span>
                    <div><strong class="text-slate-900 block mb-1">Документация за застраховател</strong><span class="text-slate-600 text-sm">Издаваме официален документ с описание на щетите, снимков материал и ремонтна стойност - приет от всички застрахователни компании в България.</span></div>
                </li>
            </ol>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Ориентировъчни цени за аварийни ремонти</h2>
            <div class="overflow-x-auto mb-8 not-prose">
                <table class="w-full text-sm border-collapse">
                    <thead>
                        <tr class="bg-slate-900 text-white">
                            <th class="text-left p-4 font-black rounded-tl-xl">Вид авария</th>
                            <th class="text-left p-4 font-black">Ориентировъчна цена</th>
                            <th class="text-left p-4 font-black rounded-tr-xl">Реакция</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="border-b border-slate-100 bg-white">
                            <td class="p-4 font-medium text-slate-900">Локален теч (1–5 керемиди)</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">до 4 часа</td>
                        </tr>
                        <tr class="border-b border-slate-100 bg-slate-50">
                            <td class="p-4 font-medium text-slate-900">Временно платнище (до ремонт)</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">до 4 часа</td>
                        </tr>
                        <tr class="border-b border-slate-100 bg-white">
                            <td class="p-4 font-medium text-slate-900">Щети от буря (повреден улук)</td>
                            <td class="p-4 text-slate-600">По запитване</td>
                            <td class="p-4 text-slate-600">до 8 часа</td>
                        </tr>
                        <tr class="bg-[#efc802]/10">
                            <td class="p-4 font-black text-slate-900 rounded-bl-xl">Обширни щети след буря/градушка</td>
                            <td class="p-4 font-black text-slate-900">По оферта</td>
                            <td class="p-4 font-black text-slate-900 rounded-br-xl">до 24 часа</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Авариен екип в цяла България</h2>
            <p class="mb-6">Авариен екип, базиран стратегически в 4 града. Реакция навсякъде в страната.</p>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8 not-prose">
                <a href="/gradove/ремонт-на-покриви-софия" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">София</a>
                <a href="/gradove/ремонт-на-покриви-пловдив" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Пловдив</a>
                <a href="/gradove/ремонт-на-покриви-варна" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Варна</a>
                <a href="/gradove/ремонт-на-покриви-бургас" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Бургас</a>
                <a href="/gradove/ремонт-на-покриви-стара-загора" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Стара Загора</a>
                <a href="/gradove/ремонт-на-покриви-русе" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Русе</a>
                <a href="/gradove/ремонт-на-покриви-велико-търново" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Вел. Търново</a>
                <a href="/gradove/ремонт-на-покриви-благоевград" class="bg-[#efc802]/10 hover:bg-[#efc802]/20 rounded-xl p-3 text-center text-sm font-black text-slate-900 transition-colors">Благоевград</a>
            </div>

            <h2 class="text-3xl font-black text-slate-900 uppercase tracking-tighter mt-12 mb-6 border-l-8 border-[#efc802] pl-6">Свързани услуги</h2>
            <ul class="space-y-3 mb-8 list-none pl-0">
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/chastichen-remont-na-pokrivi" class="text-[#efc802] font-black underline">Частичен ремонт</a> - след спиране на аварията, планов частичен ремонт за постоянно решение.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/hidroizolacia" class="text-[#efc802] font-black underline">Хидроизолация</a> - ако аварията е на плосък покрив или тераса, следва пълна хидроизолационна система.</div></li>
                <li class="flex gap-3 items-start"><span class="text-[#efc802] font-black mt-1">→</span><div><a href="/services/remont-na-pokrivi" class="text-[#efc802] font-black underline">Основен ремонт</a> - след серия от аварии, може би е дошло времето за цялостен ремонт.</div></li>
            </ul>

            <div class="bg-red-950 rounded-[2.5rem] p-10 text-white mt-12 not-prose">
                <h2 class="text-2xl font-black uppercase tracking-tighter mb-4 text-[#efc802]">Авария? Обадете се СЕГА - 24/7.</h2>
                <p class="text-slate-300 mb-8 font-medium">Авариен екип на линия денонощно. Реакция до 4 часа в цяла България. Без извънредни такси за нощно или уикенд обслужване.</p>
                <div class="flex flex-col sm:flex-row gap-4">
                    <a href="tel:+359892041499" class="flex items-center justify-center gap-2 bg-[#efc802] text-black font-black px-8 py-4 rounded-xl hover:scale-105 transition-transform text-sm uppercase tracking-widest">Авариен: 0892 041 499</a>
                    <a href="/kontakti" class="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-black px-8 py-4 rounded-xl hover:bg-white/20 transition-colors text-sm uppercase tracking-widest">Опиши аварията →</a>
                </div>
            </div>
        `
    }
};

export async function generateStaticParams() {
    return Object.keys(SERVICE_DATA).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: any }): Promise<Metadata> {
    const slug = (await params).slug;
    const service = SERVICE_DATA[slug];
    if (!service) return { title: 'Service Not Found' };

    return {
        title: `${service.title} | ИРИС БИЛД`,
        description: service.description,
        keywords: service.keywords ?? [],
        alternates: {
            canonical: `https://pokrivniteremonti.com/services/${slug}`,
        },
        openGraph: {
            title: `${service.title} | ИРИС БИЛД`,
            description: service.description,
            url: `https://pokrivniteremonti.com/services/${slug}`,
            siteName: 'ИРИС БИЛД ИНЖЕНЕРИНГ',
            locale: 'bg_BG',
            type: 'website',
            images: [{ url: service.image || 'https://pokrivniteremonti.com/og-image.jpg', width: 1200, height: 630, alt: service.title }],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${service.title} | ИРИС БИЛД`,
            description: service.description,
            images: [service.image || 'https://pokrivniteremonti.com/og-image.jpg'],
        },
    };
}

export default async function ServicePage({ params }: { params: any }) {
    const slug = (await params).slug;
    const service = SERVICE_DATA[slug];

    if (!service) {
        notFound();
    }

    const serviceSchema = {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": service.title,
        "description": service.description,
        "url": `https://pokrivniteremonti.com/services/${slug}`,
        "provider": {
            "@type": "LocalBusiness",
            "name": "ИРИС БИЛД ИНЖЕНЕРИНГ",
            "url": "https://pokrivniteremonti.com",
            "telephone": "+359892041499",
            "address": { "@type": "PostalAddress", "addressCountry": "BG" }
        },
        "areaServed": { "@type": "Country", "name": "Bulgaria" },
        "image": service.image,
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Начало", "item": "https://pokrivniteremonti.com" },
            { "@type": "ListItem", "position": 2, "name": "Услуги", "item": "https://pokrivniteremonti.com/services" },
            { "@type": "ListItem", "position": 3, "name": service.category, "item": `https://pokrivniteremonti.com/services/${slug}` },
        ]
    };

    const faqSchema = service.faqItems ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": service.faqItems.map((item: { q: string; a: string }) => ({
            "@type": "Question",
            "name": item.q,
            "acceptedAnswer": { "@type": "Answer", "text": item.a }
        }))
    } : null;

    return (
        <div className="min-h-screen bg-slate-50">
            <Script id={`service-schema-${slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
            <Script id={`breadcrumb-schema-${slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            {faqSchema && <Script id={`faq-schema-${slug}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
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

                            <div className="rounded-[3rem] overflow-hidden mb-12 shadow-2xl border-8 border-slate-50 group relative aspect-video">
                                <Image 
                                    src={service.image} 
                                    alt={service.title} 
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                                />
                            </div>

                            <div
                                className="text-slate-600 font-medium leading-relaxed text-lg
                                    prose-strong:text-slate-900 prose-strong:font-black
                                    prose-a:text-[#efc802] prose-a:font-black prose-a:no-underline hover:prose-a:underline
                                "
                                dangerouslySetInnerHTML={{ __html: service.content }}
                            />

                            {service.faqItems && (
                                <div className="mt-16">
                                    <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-8 border-l-8 border-[#efc802] pl-6">
                                        Често задавани въпроси за ремонт на покриви
                                    </h2>
                                    <div className="space-y-4">
                                        {service.faqItems.map((item: { q: string; a: string }, i: number) => (
                                            <details key={i} className="group bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden">
                                                <summary className="flex items-center justify-between p-6 cursor-pointer font-black text-slate-900 text-sm uppercase tracking-tight list-none gap-4">
                                                    <span>{item.q}</span>
                                                    <span className="text-[#efc802] font-black text-xl shrink-0 group-open:rotate-45 transition-transform">+</span>
                                                </summary>
                                                <div className="px-6 pb-6 text-slate-600 text-sm font-medium leading-relaxed border-t border-slate-100 pt-4">
                                                    {item.a}
                                                </div>
                                            </details>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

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
                                            className="flex items-center justify-center gap-3 bg-[#efc802] text-black w-full py-6 rounded-2xl font-black text-xl hover:scale-[1.02] transition-all shadow-xl active:scale-95 whitespace-nowrap"
                                        >
                                            <Phone className="w-6 h-6" />
                                            0892 041 499
                                        </a>
                                        <Link
                                            href="/kontakti"
                                            className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all whitespace-nowrap"
                                        >
                                            Заяви безплатен оглед <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>

                                    <div className="mt-10 pt-8 border-t border-white/10">
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Свързани услуги</p>
                                        <div className="space-y-2">
                                            {[
                                                { href: '/services/hidroizolacia', label: 'Хидроизолация' },
                                                { href: '/services/chastichen-remont-na-pokrivi', label: 'Частичен ремонт' },
                                                { href: '/services/tenekedjiiski-uslugi', label: 'Тенекеджийски услуги' },
                                                { href: '/services/avariini-remonti', label: 'Аварийни ремонти' },
                                                { href: '/services/novi-pokrivi', label: 'Нови покриви' },
                                            ].filter(s => !s.href.includes(slug)).map(s => (
                                                <Link key={s.href} href={s.href} className="flex items-center justify-between p-3 bg-white/5 border border-white/10 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-[#efc802] hover:text-black transition-all group">
                                                    <span>{s.label}</span>
                                                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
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
