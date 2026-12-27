import { BlogArticle } from '../../types'

/**
 * National moving/relocation prices guide targeting high-volume keywords
 * Target: преместване цена, хамали цени, колко струва преместване
 * Focus: Comprehensive pricing by city, apartment type, distance, and extras
 * Note: Prices in EUR (Bulgaria joined Eurozone)
 */
export const premestvaneCeniArticle: BlogArticle = {
  slug: 'premestvane-ceni-bulgaria',
  locale: 'bg',
  title: 'Колко струва преместване в България - пълен гайд за цени 2027',
  metaTitle: 'Преместване цена 2027 | Хамали цени по градове | Trudify',
  metaDescription:
    'Колко струва преместването в България през 2027? Реални цени в евро за хамали по градове, тип апартамент и разстояние. Сравнете оферти безплатно в Trudify.',
  excerpt:
    'Пълен ценоразпис за преместване в България - от едностаен до офис, от вътрешноградско до междуградско. Реални цени за 2027, съвети и ориентир.',
  targetKeyword: 'преместване цена',
  author: 'Trudify',
  publishedAt: '2026-02-11T10:00:00Z',
  updatedAt: '2026-12-27T12:00:00Z',
  category: 'pricing',
  tags: [
    'преместване цена',
    'хамали цени',
    'колко струва преместване',
    'хамали България',
    'преместване на апартамент',
    'междуградско преместване',
  ],
  readingTime: 9,
  coverImage: '/images/hero_image_1.webp',
  relatedLinks: [
    { text: 'Публикувай задача за преместване', href: '/bg/create-task?category=logistics' },
    { text: 'Разгледай специалисти за преместване', href: '/bg/professionals?category=logistics' },
  ],
  faqs: [
    {
      question: 'Колко струва преместване на двустаен апартамент в рамките на града?',
      answer:
        'Средната цена за преместване на двустаен апартамент в рамките на града е 75-120 € в София, 60-100 € в Пловдив и Варна, и 50-90 € в по-малките градове. Цената зависи от етажа, наличието на асансьор и обема на вещите.',
    },
    {
      question: 'Колко струва междуградско преместване?',
      answer:
        'Междуградското преместване се таксува на километър (0.50-0.80 €/км) плюс товарене/разтоварване. Например София-Пловдив (150 км) за двустаен апартамент струва 200-350 €, а София-Бургас (400 км) - 350-550 €.',
    },
    {
      question: 'Трябва ли да плащам за опаковане на мебели?',
      answer:
        'Повечето хамали не включват опаковане в базовата цена. Професионалното опаковане (стреч фолио, кашони, bubble wrap) струва допълнително 20-50 € в зависимост от обема. Ако опаковате сами, спестявате тази сума.',
    },
    {
      question: 'Кога е най-евтино да се преместя?',
      answer:
        'Най-ниски цени: вторник до четвъртък, средата на месеца, октомври-март. Избягвайте: края на месеца (изтичат наеми), уикенди (+15-25%), лятото (особено морски градове), и 1/15 септември (студентски премествания).',
    },
    {
      question: 'Какво включва цената за хамали?',
      answer:
        'Стандартната цена обикновено включва: товарене, транспорт и разтоварване. НЕ включва: демонтаж/монтаж на мебели, опаковане, изкачване без асансьор (допълнителна такса на етаж), и чакане над 15 минути.',
    },
  ],
  content: `
<article class="prose prose-lg max-w-none">
  <p class="lead">
    <strong>Преместването е стресиращо</strong> - но не трябва да е и скъпо. Проблемът е, че повечето хора нямат представа какво е "нормална цена" и разчитат на първата оферта, която получат. Този гайд ще ви даде пълна картина: реални цени по градове, типове апартаменти и разстояния, за да знаете точно какво да очаквате.
  </p>

  <h2>💰 Цени за вътрешноградско преместване (2027)</h2>

  <p>
    Преместване в рамките на един и същи град - най-честият случай. Цената зависи от <strong>3 основни фактора</strong>: обем на вещите, етаж/асансьор, и разстояние между адресите.
  </p>

  <div class="overflow-x-auto -mx-4 px-4 my-6">
    <table class="min-w-full text-sm">
      <thead>
        <tr class="bg-gray-100">
          <th class="text-left p-3">Тип жилище</th>
          <th class="text-left p-3">Партер / с асансьор</th>
          <th class="text-left p-3">3-4 етаж без асансьор</th>
          <th class="text-left p-3">5+ етаж без асансьор</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="p-3 border-b font-medium">Стая (студент/единични мебели)</td>
          <td class="p-3 border-b"><strong>25-40 €</strong></td>
          <td class="p-3 border-b"><strong>35-50 €</strong></td>
          <td class="p-3 border-b"><strong>45-65 €</strong></td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Едностаен апартамент</td>
          <td class="p-3 border-b"><strong>40-65 €</strong></td>
          <td class="p-3 border-b"><strong>55-80 €</strong></td>
          <td class="p-3 border-b"><strong>75-110 €</strong></td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Двустаен апартамент</td>
          <td class="p-3 border-b"><strong>65-100 €</strong></td>
          <td class="p-3 border-b"><strong>85-130 €</strong></td>
          <td class="p-3 border-b"><strong>110-170 €</strong></td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Тристаен апартамент</td>
          <td class="p-3 border-b"><strong>100-150 €</strong></td>
          <td class="p-3 border-b"><strong>130-190 €</strong></td>
          <td class="p-3 border-b"><strong>170-260 €</strong></td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Къща (до 120 м²)</td>
          <td class="p-3 border-b"><strong>150-250 €</strong></td>
          <td class="p-3 border-b">-</td>
          <td class="p-3 border-b">-</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Офис (до 50 м²)</td>
          <td class="p-3 border-b"><strong>100-160 €</strong></td>
          <td class="p-3 border-b"><strong>130-190 €</strong></td>
          <td class="p-3 border-b"><strong>170-230 €</strong></td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="text-xs text-gray-500">* Цените са средни за България за 2026 г. Могат да варират по градове (виж таблицата по-долу).</p>

  <div class="my-6 p-4 bg-amber-50 border-l-4 border-amber-400 rounded-r-xl">
    <p class="font-semibold text-amber-800 mb-2">💡 Защо етажът е толкова важен?</p>
    <p class="text-amber-700">
      Всеки етаж без асансьор добавя <strong>5-10 €</strong> към цената. За 8-ми етаж без асансьор разликата може да е 40-80 € повече спрямо партер. Хамалите качват и свалят всичко на ръце - буквално.
    </p>
  </div>

  <h2>🏙️ Цени по градове - сравнение</h2>

  <p>
    Една и съща услуга може да струва различно в различните градове. Ето сравнение за <strong>преместване на двустаен апартамент</strong> (партер или с асансьор):
  </p>

  <div class="overflow-x-auto -mx-4 px-4 my-6">
    <table class="min-w-full text-sm">
      <thead>
        <tr class="bg-gray-100">
          <th class="text-left p-3">Град</th>
          <th class="text-left p-3">Вътрешноградско</th>
          <th class="text-left p-3">Цена на час</th>
          <th class="text-left p-3">Бележка</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="p-3 border-b font-medium">София</td>
          <td class="p-3 border-b"><strong>80-130 €</strong></td>
          <td class="p-3 border-b">15-22 €/час</td>
          <td class="p-3 border-b text-red-600">Най-скъп град, трафик добавя време</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Пловдив</td>
          <td class="p-3 border-b"><strong>65-110 €</strong></td>
          <td class="p-3 border-b">13-18 €/час</td>
          <td class="p-3 border-b text-amber-600">Стар град по-труден за достъп</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Варна</td>
          <td class="p-3 border-b"><strong>65-110 €</strong></td>
          <td class="p-3 border-b">13-18 €/час</td>
          <td class="p-3 border-b text-amber-600">Лятото +15-20%</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Бургас</td>
          <td class="p-3 border-b"><strong>60-100 €</strong></td>
          <td class="p-3 border-b">12-17 €/час</td>
          <td class="p-3 border-b text-amber-600">Сезонно търсене</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Русе</td>
          <td class="p-3 border-b"><strong>55-90 €</strong></td>
          <td class="p-3 border-b">11-15 €/час</td>
          <td class="p-3 border-b text-green-600">Средно ниво</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Стара Загора</td>
          <td class="p-3 border-b"><strong>50-85 €</strong></td>
          <td class="p-3 border-b">10-14 €/час</td>
          <td class="p-3 border-b text-green-600">Под средното</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Плевен</td>
          <td class="p-3 border-b"><strong>45-80 €</strong></td>
          <td class="p-3 border-b">10-13 €/час</td>
          <td class="p-3 border-b text-green-600">Ниски цени</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Сливен</td>
          <td class="p-3 border-b"><strong>45-75 €</strong></td>
          <td class="p-3 border-b">9-13 €/час</td>
          <td class="p-3 border-b text-green-600">Най-ниски цени</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h2>🚛 Междуградско преместване - цени по маршрути</h2>

  <p>
    При междуградско преместване цената се формира от: <strong>разстояние (€/км)</strong> + <strong>товарене/разтоварване</strong> + <strong>допълнителни услуги</strong>. Стандартната ставка е <strong>0.50-0.80 €/км</strong>.
  </p>

  <div class="overflow-x-auto -mx-4 px-4 my-6">
    <table class="min-w-full text-sm">
      <thead>
        <tr class="bg-gray-100">
          <th class="text-left p-3">Маршрут</th>
          <th class="text-left p-3">Разстояние</th>
          <th class="text-left p-3">Едностаен</th>
          <th class="text-left p-3">Двустаен</th>
          <th class="text-left p-3">Тристаен</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="p-3 border-b font-medium">София - Пловдив</td>
          <td class="p-3 border-b">150 км</td>
          <td class="p-3 border-b">150-220 €</td>
          <td class="p-3 border-b"><strong>220-350 €</strong></td>
          <td class="p-3 border-b">350-500 €</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">София - Варна</td>
          <td class="p-3 border-b">440 км</td>
          <td class="p-3 border-b">250-350 €</td>
          <td class="p-3 border-b"><strong>350-520 €</strong></td>
          <td class="p-3 border-b">500-750 €</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">София - Бургас</td>
          <td class="p-3 border-b">400 км</td>
          <td class="p-3 border-b">230-330 €</td>
          <td class="p-3 border-b"><strong>330-500 €</strong></td>
          <td class="p-3 border-b">480-700 €</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Пловдив - Бургас</td>
          <td class="p-3 border-b">260 км</td>
          <td class="p-3 border-b">180-260 €</td>
          <td class="p-3 border-b"><strong>260-400 €</strong></td>
          <td class="p-3 border-b">380-550 €</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">Варна - Бургас</td>
          <td class="p-3 border-b">130 км</td>
          <td class="p-3 border-b">130-200 €</td>
          <td class="p-3 border-b"><strong>200-300 €</strong></td>
          <td class="p-3 border-b">300-430 €</td>
        </tr>
        <tr>
          <td class="p-3 border-b font-medium">София - Русе</td>
          <td class="p-3 border-b">310 км</td>
          <td class="p-3 border-b">200-290 €</td>
          <td class="p-3 border-b"><strong>290-430 €</strong></td>
          <td class="p-3 border-b">410-600 €</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="text-xs text-gray-500">* Цените включват товарене, транспорт и разтоварване. Не включват опаковане и демонтаж/монтаж.</p>

  <div class="my-6 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-xl">
    <p class="font-semibold text-blue-800 mb-2">🚚 Споделен транспорт = до 40% по-евтино</p>
    <p class="text-blue-700">
      Ако вещите ви не запълват цял камион, попитайте за <strong>"групаж"</strong> - споделен курс с друг клиент по същия маршрут. Цената може да падне с 30-40%, но датата е по-малко гъвкава.
    </p>
  </div>

  <h2>📦 Какво включва и какво НЕ включва цената</h2>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
    <div class="p-5 bg-green-50 rounded-xl">
      <h4 class="font-bold text-green-800 mb-3">Обикновено ВКЛЮЧВА:</h4>
      <ul class="space-y-2 text-sm">
        <li>Товарене на вещите в камион/бус</li>
        <li>Транспорт до новия адрес</li>
        <li>Разтоварване и внасяне в жилището</li>
        <li>Основно пренареждане по стаи</li>
      </ul>
    </div>
    <div class="p-5 bg-red-50 rounded-xl">
      <h4 class="font-bold text-red-800 mb-3">Обикновено НЕ включва:</h4>
      <ul class="space-y-2 text-sm">
        <li>Демонтаж/монтаж на мебели (+15-30 €)</li>
        <li>Опаковъчни материали (+15-40 €)</li>
        <li>Професионално опаковане (+20-50 €)</li>
        <li>Допълнителен курс (+20-35 €/курс)</li>
        <li>Пиано/сейф/тежки уреди (+25-80 €)</li>
        <li>Чакане над 15 мин (+5-8 €/15 мин)</li>
      </ul>
    </div>
  </div>

  <div class="my-6 p-4 bg-red-50 border-l-4 border-red-400 rounded-r-xl">
    <p class="font-semibold text-red-800 mb-2">⚠️ Най-честата изненада</p>
    <p class="text-red-700">
      <strong>"Вещите не се побраха в един курс."</strong> Вторият курс обикновено е 20-35 €. За да избегнете тази изненада: пратете снимки на всички вещи предварително и попитайте колко курса ще са нужни. Честните хамали ще ви кажат.
    </p>
  </div>

  <h2>⏰ Кога е най-евтино (и най-скъпо) да се местите</h2>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
    <div class="p-5 bg-red-50 rounded-xl">
      <h4 class="font-bold text-red-800 mb-3">Скъпо (избягвайте ако можете):</h4>
      <ul class="space-y-2 text-sm text-red-700">
        <li><strong>28-31 число:</strong> Наемите изтичат, всички се местят</li>
        <li><strong>Събота-Неделя:</strong> +15-25% надбавка</li>
        <li><strong>1 и 15 септември:</strong> Студентски бум</li>
        <li><strong>Юни-Август:</strong> Морски градове +20-30%</li>
        <li><strong>Празници:</strong> Двойна тарифа (ако изобщо работят)</li>
      </ul>
    </div>
    <div class="p-5 bg-green-50 rounded-xl">
      <h4 class="font-bold text-green-800 mb-3">Евтино (идеално време):</h4>
      <ul class="space-y-2 text-sm text-green-700">
        <li><strong>10-20 число:</strong> "Мъртвият период" на месеца</li>
        <li><strong>Вторник-Четвъртък:</strong> Минимално търсене</li>
        <li><strong>Октомври-Март:</strong> Извън сезон</li>
        <li><strong>Сутрин 7-8ч:</strong> Бонус - по-малко трафик</li>
        <li><strong>Януари-Февруари:</strong> Абсолютно най-евтино</li>
      </ul>
    </div>
  </div>

  <h2>✅ 7 стъпки за безпроблемно преместване</h2>

  <div class="space-y-4 my-6">
    <div class="p-4 bg-gray-50 rounded-lg border-l-4 border-green-400">
      <p class="font-semibold mb-1">1. Вземете поне 3 оферти</p>
      <p class="text-sm text-gray-600">
        Никога не приемайте първата цена. Разликата между най-евтината и най-скъпата оферта може да бъде 50-80%.
      </p>
    </div>
    <div class="p-4 bg-gray-50 rounded-lg border-l-4 border-green-400">
      <p class="font-semibold mb-1">2. Дайте точна информация</p>
      <p class="text-sm text-gray-600">
        Етаж, асансьор, брой стаи, тежки мебели, разстояние. Колкото повече информация - толкова по-точна оферта и по-малко изненади.
      </p>
    </div>
    <div class="p-4 bg-gray-50 rounded-lg border-l-4 border-green-400">
      <p class="font-semibold mb-1">3. Изпратете снимки</p>
      <p class="text-sm text-gray-600">
        Снимки на всяка стая + тежките вещи (гардероби, диван, перална). Професионалните хамали ще преценят точно колко курса и хора трябват.
      </p>
    </div>
    <div class="p-4 bg-gray-50 rounded-lg border-l-4 border-green-400">
      <p class="font-semibold mb-1">4. Договорете крайна цена</p>
      <p class="text-sm text-gray-600">
        "Около 80-100 €" не е цена, а диапазон. Поискайте конкретна сума, която включва всичко. Ако отказват - червен флаг.
      </p>
    </div>
    <div class="p-4 bg-gray-50 rounded-lg border-l-4 border-green-400">
      <p class="font-semibold mb-1">5. Снимайте ценните вещи преди преместване</p>
      <p class="text-sm text-gray-600">
        Телевизор, монитори, стъклени маси - снимайте ги от всички страни. Ако нещо се счупи, имате доказателство за предишното състояние.
      </p>
    </div>
    <div class="p-4 bg-gray-50 rounded-lg border-l-4 border-green-400">
      <p class="font-semibold mb-1">6. Платете аванс 10-20%, останалото след</p>
      <p class="text-sm text-gray-600">
        Никога не плащайте 100% предварително. Авансът показва сериозност, но финалното плащане е вашата гаранция за качествена работа.
      </p>
    </div>
    <div class="p-4 bg-gray-50 rounded-lg border-l-4 border-green-400">
      <p class="font-semibold mb-1">7. Проверете отзиви</p>
      <p class="text-sm text-gray-600">
        Обяви без отзиви = кот в чувал. Търсете хамали с реални отзиви от клиенти, не само "препоръчани от приятел".
      </p>
    </div>
  </div>

  <h2>🧮 Бърз калкулатор: колко ще ми струва?</h2>

  <p>
    Приблизителна формула за вътрешноградско преместване:
  </p>

  <div class="my-6 p-5 bg-blue-50 rounded-xl">
    <p class="text-center text-lg font-bold text-blue-800 mb-4">
      Базова цена + (Етаж без асансьор × 7 €) + Допълнителни услуги
    </p>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
      <div>
        <p class="font-semibold mb-2">Базова цена:</p>
        <ul class="space-y-1">
          <li>Едностаен: 45 €</li>
          <li>Двустаен: 75 €</li>
          <li>Тристаен: 120 €</li>
        </ul>
      </div>
      <div>
        <p class="font-semibold mb-2">Етаж без асансьор:</p>
        <ul class="space-y-1">
          <li>× 7 € на етаж (товарене)</li>
          <li>× 7 € на етаж (разтоварване)</li>
          <li>Пример: 5-ти етаж = +70 €</li>
        </ul>
      </div>
      <div>
        <p class="font-semibold mb-2">Допълнителни:</p>
        <ul class="space-y-1">
          <li>Демонтаж: +20 €</li>
          <li>Опаковане: +30 €</li>
          <li>Уикенд: +20%</li>
        </ul>
      </div>
    </div>
  </div>

  <p class="text-sm text-gray-600">
    <strong>Пример:</strong> Двустаен, 4-ти етаж без асансьор, с демонтаж, в делничен ден = 75 + (4×7 + 1×7) + 20 = <strong>~130 €</strong>
  </p>

  <h2>🔄 Как Trudify улеснява преместването</h2>

  <p>
    Традиционният начин: търсите "хамали [вашият град]", звъните на 8 номера, 3 не отговарят, получавате 5 различни цени и нямате идея кой е надежден.
  </p>

  <p>
    <strong>С Trudify:</strong>
  </p>

  <div class="my-8 grid grid-cols-1 md:grid-cols-3 gap-6">
    <div class="p-6 bg-blue-50 rounded-xl text-center">
      <div class="text-4xl mb-3">📝</div>
      <h4 class="font-bold text-lg mb-2">1. Опишете преместването</h4>
      <p class="text-sm text-gray-600">Откъде, накъде, етаж, какво имате. Добавете снимки. 3 минути.</p>
    </div>
    <div class="p-6 bg-green-50 rounded-xl text-center">
      <div class="text-4xl mb-3">📨</div>
      <h4 class="font-bold text-lg mb-2">2. Хамали ви пишат</h4>
      <p class="text-sm text-gray-600">С конкретни цени, налични дати, и колко курса ще трябват.</p>
    </div>
    <div class="p-6 bg-amber-50 rounded-xl text-center">
      <div class="text-4xl mb-3">⭐</div>
      <h4 class="font-bold text-lg mb-2">3. Сравнете и изберете</h4>
      <p class="text-sm text-gray-600">Цени, отзиви и рейтинг на едно място. Избирате информирано.</p>
    </div>
  </div>

  <div class="my-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl">
    <div class="flex items-start gap-4">
      <div class="text-4xl">💡</div>
      <div>
        <p class="font-semibold text-lg mb-2">Средна спестявания: 25-40%</p>
        <p class="text-gray-700">
          Когато хамалите се конкурират за вашата задача, цените автоматично падат. Клиентите на Trudify спестяват средно <strong>25-40%</strong> спрямо първата оферта, която биха получили по телефон - просто защото виждат и сравняват няколко оферти наведнъж.
        </p>
      </div>
    </div>
  </div>

  <h2>🚀 Готови за преместване?</h2>

  <p>
    Вече знаете реалните цени. Сега имате два варианта:
  </p>

  <ol>
    <li>Звъните на хамали един по един, договаряте на тъмно</li>
    <li>Публикувате в Trudify, сравнявате оферти, избирате най-добрата</li>
  </ol>

  <div class="my-8 p-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl text-center text-white">
    <p class="text-2xl font-bold mb-3">Намерете хамали за вашето преместване</p>
    <p class="text-lg mb-6 opacity-90">
      Публикувайте задачата си безплатно. Получете конкурентни оферти с цени и отзиви.
    </p>
    <a href="/bg/create-task?category=logistics" class="inline-block bg-white text-blue-600 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors text-lg">
      Публикувай задача за преместване →
    </a>
  </div>

  <h3>Полезни връзки</h3>

  <ul>
    <li><a href="/bg/hamali-burgas-ceni">Хамали Бургас - реални цени по квартали (2027)</a></li>
    <li><a href="/bg/sglobyavane-na-mebeli-ceni">Сглобяване на мебели - цени за 2027</a></li>
    <li><a href="/bg/pochistvane-apartament-ceni">Цени за почистване на апартамент 2027</a></li>
    <li><a href="/bg/create-task?category=logistics">Публикувайте задача за преместване</a></li>
  </ul>

  <div class="my-6 p-4 bg-gray-50 rounded-xl text-sm text-gray-600">
    <p>
      <strong>Източници:</strong> Цените са базирани на данни от <a href="https://www.alo.bg" target="_blank" rel="noopener">Alo.bg</a>, <a href="https://www.bg-hamali.com/prices.php" target="_blank" rel="noopener">BG-Hamali.com</a>, <a href="https://www.olx.bg" target="_blank" rel="noopener">OLX.bg</a>, и реални оферти от хамали в различни градове на България. Разстоянията са приблизителни по магистрала. Информацията е актуална за 2026 г.
    </p>
  </div>
</article>
`,
}
