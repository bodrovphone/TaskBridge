import { BlogArticle } from '../../types'

/**
 * Large home appliance repair pricing guide (2027, EUR)
 * Appliance repair is Trudify's #3 historical customer task category
 */
export const remontPeralnyaHladilnikCeniArticle: BlogArticle = {
  slug: 'remont-na-peralnya-i-hladilnik-ceni',
  locale: 'bg',
  title: 'Ремонт на пералня, хладилник и съдомиялна цени 2027 - по домовете',
  metaTitle: 'Ремонт на пералня и хладилник цени 2027 | Сервиз по домовете | Trudify',
  metaDescription:
    'Колко струва ремонт на пералня, съдомиялна, хладилник или фурна по домовете през 2027? Актуални цени в евро за диагностика, помпа, нагревател, лагери и компресор.',
  excerpt:
    'Реални цени за ремонт на бяла техника по домовете през 2027 г. — кога си струва ремонтът на пералня, хладилник или съдомиялна и кога е по-добре нов уред.',
  targetKeyword: 'ремонт на пералня цена',
  author: 'Trudify',
  publishedAt: '2026-12-29T10:00:00Z',
  updatedAt: '2026-12-29T10:00:00Z',
  category: 'pricing',
  tags: [
    'ремонт на пералня цена',
    'ремонт на хладилник по домовете',
    'ремонт на съдомиялна цена',
    'техник за бяла техника',
    'смяна на нагревател на пералня',
  ],
  readingTime: 6,
  coverImage: '/images/hero_image_1.webp',
  relatedLinks: [
    {
      text: 'Публикувай задача за ремонт на електроуред',
      href: '/bg/create-task?category=appliance-repair&subcategory=large-appliance-repair',
    },
    {
      text: 'Виж техници за битови уреди',
      href: '/bg/professionals?category=appliance-repair',
    },
  ],
  faqs: [
    {
      question: 'Колко струва посещение и диагностика на техник за пералня или хладилник?',
      answer:
        'Посещението и диагностиката на адрес струват между 15 и 25 € в зависимост от града. Ако приемете ремонта на място, повечето техници включват диагностиката в цената на труда.',
    },
    {
      question: 'Кога си струва да ремонтирам пералня и кога да купя нова?',
      answer:
        'Ремонтът е напълно оправдан при смяна на помпа, нагревател, маншон, четки на мотор или ключалка (общо 35–75 € с частта). Ако уредът е над 9–10 години и има едновременно разбити лагери на неразглобяем казан и изгоряла платка (над 140–170 €), по-разумно е нов уред.',
    },
    {
      question: 'Колко струва зареждане с фреон и ремонт на хладилник?',
      answer:
        'Откриване на пропуск, вакуумиране и зареждане с хладилен агент (R600a / R134a) струва средно 55–95 €. Смяна на термостат, датчик или стартово реле е между 35 и 65 € с труда.',
    },
    {
      question: 'Какво да напиша в обявата, за да дойде техникът с точната резервна част?',
      answer:
        'Напишете точната марка и модел от стикера (обикновено се намира на рамката зад вратата на пералнята/хладилника) и кода на грешката на дисплея (напр. E18, F05, OE).',
    },
  ],
  content: `
<article class="prose prose-lg max-w-none">
  <p class="lead">
    Спряла пълна с вода пералня или хладилник, който престава да охлажда в разгара на седмицата, не винаги означава разход от 400–600 € за нов уред. Над 70% от повредите при бялата техника се отстраняват за под 1 час на място в дома ви. Ето <strong>актуалните цени за ремонт на перални, съдомиялни, хладилници и печки през 2027 г. в евро (€)</strong>.
  </p>

  <h2>🧺 Цени за ремонт на пералня и съдомиялна (2027)</h2>

  <div class="overflow-x-auto -mx-4 px-4 my-6">
    <table class="min-w-full text-sm">
      <thead>
        <tr class="bg-gray-100">
          <th class="text-left p-3">Вид ремонт</th>
          <th class="text-left p-3">Труд + стандартна част (€)</th>
          <th class="text-left p-3">Чест симптом</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="p-3 border-b">Посещение и диагностика на адрес</td>
          <td class="p-3 border-b"><strong>15 – 25 €</strong></td>
          <td class="p-3 border-b">Приспада се при извършване на ремонта</td>
        </tr>
        <tr>
          <td class="p-3 border-b">Почистване на запушена дренажна система / филтър</td>
          <td class="p-3 border-b"><strong>25 – 40 €</strong></td>
          <td class="p-3 border-b">Пералнята не изпомпва водата (грешка E18/OE)</td>
        </tr>
        <tr>
          <td class="p-3 border-b">Смяна на дренажна помпа</td>
          <td class="p-3 border-b"><strong>45 – 75 €</strong></td>
          <td class="p-3 border-b">Бръмчи, но не изхвърля водата преди центрофуга</td>
        </tr>
        <tr>
          <td class="p-3 border-b">Смяна на нагревател (ТЕН)</td>
          <td class="p-3 border-b"><strong>40 – 70 €</strong></td>
          <td class="p-3 border-b">Пере със студена вода или пада дефектнотоковата защита</td>
        </tr>
        <tr>
          <td class="p-3 border-b">Смяна на ключалка (блокировка на люка)</td>
          <td class="p-3 border-b"><strong>35 – 60 €</strong></td>
          <td class="p-3 border-b">Вратата не се заключва или не се отваря след цикъл</td>
        </tr>
        <tr>
          <td class="p-3 border-b">Смяна на маншон (гумено уплътнение на люка)</td>
          <td class="p-3 border-b"><strong>45 – 85 €</strong></td>
          <td class="p-3 border-b">Теч отпред под вратата (зависи от марката)</td>
        </tr>
        <tr>
          <td class="p-3 border-b">Смяна на лагери и семеринг на барабан</td>
          <td class="p-3 border-b"><strong>110 – 180 €</strong></td>
          <td class="p-3 border-b">Силен грохот при центрофуга (изисква сервиз)</td>
        </tr>
        <tr>
          <td class="p-3 border-b">Ремонт на електронна платка / модул</td>
          <td class="p-3 border-b"><strong>60 – 120 €</strong></td>
          <td class="p-3 border-b">Уредът не светва или спира по средата на програма</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h2>❄️ Цени за ремонт на хладилник и фурна по домовете</h2>

  <ul>
    <li><strong>Смяна на термостат, температурен сензор или реле на хладилник:</strong> 35 – 65 €.</li>
    <li><strong>Ремонт на No-Frost система (вентилатор или нагревател за размразяване):</strong> 45 – 85 €.</li>
    <li><strong>Отстраняване на пропуск и зареждане с фреон:</strong> 55 – 95 €.</li>
    <li><strong>Смяна на компресор на хладилник (с включен компресор и труд):</strong> 130 – 210 €.</li>
    <li><strong>Смяна на горен/долен нагревател или ключ на фурна:</strong> 35 – 65 €.</li>
  </ul>

  <h2>💡 Как да спестите второ посещение на техника</h2>

  <p>Снимайте фабричния етикет с точния модел (напр. <em>Bosch WAN28262BY</em>) и опишете точно в кой момент спира уредът. Така майсторът взима съвместимата помпа или нагревател още при първото идване.</p>

  <div class="my-8 p-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-center text-white">
    <p class="text-2xl font-bold mb-3">Развали се пералнята, хладилникът или съдомиялната?</p>
    <p class="text-lg mb-6 opacity-90">
      Опишете марката и симптома безплатно за 60 секунди. Получете оферти от техници за ремонт на адрес.
    </p>
    <a href="/bg/create-task?category=appliance-repair&subcategory=large-appliance-repair" class="inline-block bg-white text-blue-700 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition-colors text-lg">
      Публикувай задача за ремонт на уред →
    </a>
  </div>

  <h3>Свързани ценоразписи за 2027</h3>
  <ul>
    <li><a href="/bg/klimatik-montazh-ceni-bulgaria">Монтаж и сервиз на климатик — цени 2027</a></li>
    <li><a href="/bg/vodoprovodchik-ceni">Водопроводчик цени 2027 — свързване на пералня и съдомиялна</a></li>
    <li><a href="/bg/elektrotehnik-ceni">Електротехник цени 2027 — свързване на готварска печка и плот</a></li>
  </ul>
</article>
`,
}
