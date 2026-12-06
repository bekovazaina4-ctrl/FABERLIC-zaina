import { LanguageCode, ProductCategory } from '../types';

export const LANGUAGES: Array<{ code: LanguageCode; label: string; nativeName: string }> = [
  { code: 'ru', label: 'RU', nativeName: 'Русский' },
  { code: 'ky', label: 'KY', nativeName: 'Кыргызча' },
  { code: 'tr', label: 'TR', nativeName: 'Türkçe' },
  { code: 'kk', label: 'KK', nativeName: 'Қазақша' },
  { code: 'uz', label: 'UZ', nativeName: 'Oʻzbekcha' },
];

export interface TranslationBundle {
  brandSubtitle: string;
  nav: {
    home: string;
    catalog: string;
    about: string;
    business: string;
    reviews: string;
    faq: string;
    contacts: string;
    admin: string;
    cart: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trust1Title: string;
    trust1Desc: string;
    trust2Title: string;
    trust2Desc: string;
    trust3Title: string;
    trust3Desc: string;
    trust4Title: string;
    trust4Desc: string;
  };
  home: {
    featuredKicker: string;
    featuredTitle: string;
    featuredAll: string;
    storyKicker: string;
    storyTitle: string;
    storyText: string;
    storyCta: string;
    businessKicker: string;
    businessTitle: string;
    businessText: string;
    businessCta: string;
  };
  categories: Record<'all' | ProductCategory, string>;
  catalog: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    sortLabel: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    articlePrefix: string;
    currency: string;
    inStock: string;
    outOfStock: string;
    addToCart: string;
    added: string;
    orderWhatsapp: string;
    details: string;
    emptyTitle: string;
    emptyDesc: string;
    resetFilters: string;
    volumeLabel: string;
    seriesLabel: string;
    quantityLabel: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    timelineTitle: string;
    milestones: Array<{ year: string; title: string; desc: string }>;
    scaleTitle: string;
    scaleStats: Array<{ value: string; label: string }>;
    advantagesTitle: string;
    advantages: Array<{ title: string; desc: string }>;
  };
  business: {
    kicker: string;
    title: string;
    lead: string;
    benefitsTitle: string;
    benefits: Array<{ title: string; desc: string }>;
    stepsTitle: string;
    steps: Array<{ num: string; title: string; desc: string }>;
    formTitle: string;
    formSubtitle: string;
    fullName: string;
    phone: string;
    email: string;
    city: string;
    country: string;
    comment: string;
    submitBtn: string;
    submitting: string;
    successTitle: string;
    successDesc: string;
    whatsappConsult: string;
  };
  reviews: {
    kicker: string;
    title: string;
    lead: string;
    emptyTitle: string;
    emptyDesc: string;
    formTitle: string;
    authorName: string;
    city: string;
    productTitle: string;
    rating: string;
    text: string;
    submitBtn: string;
    successMsg: string;
  };
  faq: {
    kicker: string;
    title: string;
    lead: string;
    items: Array<{ q: string; a: string }>;
  };
  contacts: {
    kicker: string;
    title: string;
    lead: string;
    whatsappTitle: string;
    whatsappDesc: string;
    whatsappBtn: string;
    instagramTitle: string;
    instagramDesc: string;
    instagramBtn: string;
    telegramTitle: string;
    telegramDescConnected: string;
    telegramDescPending: string;
    telegramBtnConnected: string;
    telegramBtnSetup: string;
    formTitle: string;
    nameLabel: string;
    phoneLabel: string;
    topicLabel: string;
    messageLabel: string;
    sendBtn: string;
    sentSuccess: string;
    topics: string[];
    mapTitle: string;
    addressValue: string;
    openMapBtn: string;
  };
  cart: {
    title: string;
    empty: string;
    emptyHint: string;
    subtotal: string;
    checkoutTitle: string;
    customerName: string;
    phone: string;
    city: string;
    address: string;
    deliveryMethod: string;
    pickup: string;
    courier: string;
    comment: string;
    submitOrder: string;
    orderViaWhatsapp: string;
    orderSuccessTitle: string;
    orderSuccessNumber: string;
    remove: string;
  };
  consultModal: {
    title: string;
    subtitle: string;
    telegramNotReadyTitle: string;
    telegramNotReadyDesc: string;
    openAdminTelegram: string;
  };
  aiChat: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    welcome: string;
    placeholder: string;
    send: string;
    thinking: string;
    clear: string;
    whatsappHandoff: string;
    prompts: string[];
  };
  flipbook: {
    kicker: string;
    title: string;
    subtitle: string;
    prevPage: string;
    nextPage: string;
    pageLabel: string;
    coverStart: string;
    contentsTitle: string;
    openOfficial: string;
    allLangsHeading: string;
    editionLabel: string;
    backTitle: string;
    backSubtitle: string;
    productsCountLabel: string;
    quickJumpToGrid: string;
  };
  footer: {
    rights: string;
    navigation: string;
    connect: string;
    disclaimer: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  ru: {
    brandSubtitle: 'Красота, здоровье и возможности',
    nav: {
      home: 'Главная',
      catalog: 'Каталог',
      about: 'О компании',
      business: 'Бизнес',
      reviews: 'Отзывы',
      faq: 'FAQ',
      contacts: 'Контакты',
      admin: 'Админ-панель',
      cart: 'Корзина',
    },
    hero: {
      kicker: 'Международная кислородная косметика с 1997 года',
      title: 'FABERLIC — Красота, здоровье и возможности',
      subtitle:
        'Запатентованные кислородные формулы Novaftem-O2, французская парфюмерия, нутрицевтика Molecular Force и собственное онлайн-дело с поддержкой наставника.',
      primaryCta: 'Начать покупки',
      secondaryCta: 'Бизнес с FABERLIC',
      trust1Title: 'Комплекс Novaftem-O2',
      trust1Desc: 'Доставка кислорода в глубокие слои кожи для клеточного обновления',
      trust2Title: '40+ стран мира',
      trust2Desc: 'Международный бренд с собственным научным центром разработок',
      trust3Title: 'Скидка 20–26%',
      trust3Desc: 'Привилегии зарегистрированных покупателей и подарки по Стартовой программе',
      trust4Title: 'Личный наставник',
      trust4Desc: 'Онлайн-консультация и быстрый заказ в WhatsApp и Telegram',
    },
    home: {
      featuredKicker: 'Избранная коллекция',
      featuredTitle: 'Бестселлеры каталога',
      featuredAll: 'Смотреть весь каталог',
      storyKicker: 'Наука красоты',
      storyTitle: 'Кислородное дыхание вашей кожи и осознанный уход каждый день',
      storyText:
        'С 1997 года лаборатории FABERLIC объединяют научные открытия, французскую парфюмерную школу и строгий контроль качества на каждом этапе производства.',
      storyCta: 'История компании',
      businessKicker: 'Партнёрство онлайн',
      businessTitle: 'Развивайте доход с FABERLIC из любой точки мира',
      businessText:
        'Бесплатная регистрация открывает доступ к закрытой цене от 20%, готовой системе обучения и масштабированию дохода вместе с командой наставника.',
      businessCta: 'Узнать условия и зарегистрироваться',
    },
    categories: {
      all: 'Все категории',
      skincare: 'Уход за кожей',
      cosmetics: 'Косметика',
      perfumery: 'Парфюмерия',
      supplements: 'БАДы',
      clothing: 'Одежда',
      accessories: 'Аксессуары',
      home: 'Товары для дома',
    },
    catalog: {
      title: 'Каталог продукции FABERLIC',
      subtitle:
        'Актуальный ассортимент по каталогу Кыргызстана. Оформляйте заказ через корзину на сайте или в один клик через WhatsApp.',
      searchPlaceholder: 'Поиск по названию, серии или артикулу...',
      sortLabel: 'Сортировка',
      sortFeatured: 'Рекомендуемые',
      sortPriceAsc: 'Сначала доступные',
      sortPriceDesc: 'Сначала премиальные',
      articlePrefix: 'Арт.',
      currency: 'сом',
      inStock: 'В наличии',
      outOfStock: 'Нет в наличии',
      addToCart: 'В корзину',
      added: 'В корзине',
      orderWhatsapp: 'Заказать в WhatsApp',
      details: 'Подробнее',
      emptyTitle: 'По вашему запросу товары не найдены',
      emptyDesc: 'Попробуйте изменить поисковый запрос или сбросить выбранную категорию.',
      resetFilters: 'Сбросить фильтры',
      volumeLabel: 'Объём / формат',
      seriesLabel: 'Линейка',
      quantityLabel: 'Количество',
    },
    about: {
      kicker: 'О компании FABERLIC',
      title: 'Инновации кислородного ухода и международный масштаб',
      lead:
        'Основанная в 1997 году компания FABERLIC прошла путь от локальной лаборатории до одного из крупнейших мировых производителей кислородной косметики и товаров для жизни.',
      timelineTitle: 'Ключевые вехи развития',
      milestones: [
        {
          year: '1997',
          title: 'Основание компании',
          desc: 'Предприниматели Алексей Нечаев и Александр Даванков создали компанию «Русская линия», заложив фундамент для наукоёмкого косметического бренда.',
        },
        {
          year: '1998',
          title: 'Патент на комплекс Aquaftem®',
          desc: 'Получен патент на использование кислородной эмульсии, способной транспортировать молекулы кислорода в глубокие слои кожи.',
        },
        {
          year: '2001',
          title: 'Международный бренд FABERLIC',
          desc: 'Ребрендинг и выход на рынки стран СНГ, Европы и Азии. Запуск собственного Центра научных разработок.',
        },
        {
          year: 'Сегодня',
          title: 'Экосистема красоты и здоровья',
          desc: 'Формулы нового поколения Novaftem-O2, нутрицевтика Molecular Force, ароматы от мировых парфюмеров, коллекции одежды и экологичный уход за домом.',
        },
      ],
      scaleTitle: 'Масштаб и стандарты качества',
      scaleStats: [
        { value: '1997', label: 'Год основания и непрерывных исследований' },
        { value: '40+', label: 'Стран присутствия и доставки продукции' },
        { value: '30+', label: 'Патентов в области кислородной косметологии' },
        { value: '20–26%', label: 'Привилегия скидки для зарегистрированных клиентов' },
      ],
      advantagesTitle: 'Почему выбирают FABERLIC',
      advantages: [
        {
          title: 'Собственный научный центр',
          desc: 'Исследования микроциркуляции, синтеза коллагена и клеточного дыхания проводятся в сотрудничестве с ведущими биохимиками.',
        },
        {
          title: 'Французская парфюмерия',
          desc: 'Ароматы создаются признанными европейскими парфюмерами с использованием отборных натуральных эссенций.',
        },
        {
          title: 'Пункты выдачи по всему Кыргызстану',
          desc: 'Удобное получение заказов в Бишкеке, Оше, Джалал-Абаде, Караколе и других городах.',
        },
      ],
    },
    business: {
      kicker: 'Бизнес с FABERLIC',
      title: 'Ваш онлайн-бизнес в индустрии красоты и wellness',
      lead:
        'Станьте консультантом или партнёром FABERLIC: получайте выгодные условия на личные покупки, зарабатывайте на рекомендациях и стройте международную команду со смартфона.',
      benefitsTitle: 'Преимущества сотрудничества',
      benefits: [
        {
          title: 'Бесплатная регистрация без вложений',
          desc: 'Регистрация не требует стартового пакета — вы сразу получаете личный кабинет и базовую скидку от 20%.',
        },
        {
          title: 'Стартовая программа с подарками',
          desc: 'В первые каталоги после регистрации вы получаете наборы хитов FABERLIC по символической стоимости.',
        },
        {
          title: 'Прозрачный маркетинг-план',
          desc: 'Дополнительная скидка до 26%, объёмные вознаграждения, директорские бонусы и путешествия за достижения.',
        },
        {
          title: 'Персональное сопровождение',
          desc: 'Пошаговое обучение ведению соцсетей, подбору продукции и работе с клиентами через WhatsApp и Telegram.',
        },
      ],
      stepsTitle: 'Как начать зарабатывать онлайн',
      steps: [
        {
          num: '01',
          title: 'Оформите регистрацию',
          desc: 'Заполните форму ниже — мы закрепим вас в системе и откроем доступ к личному кабинету со скидкой 20%.',
        },
        {
          num: '02',
          title: 'Пройдите короткий вводный старт',
          desc: 'Получите готовые материалы по бестселлерам, уходу за кожей и алгоритму первых онлайн-продаж.',
        },
        {
          num: '03',
          title: 'Масштабируйте доход',
          desc: 'Рекомендуйте продукцию клиентам и приглашайте новых партнёров, получая растущий процент от товарооборота.',
        },
      ],
      formTitle: 'Регистрация нового консультанта',
      formSubtitle:
        'Оставьте ваши данные — наставник свяжется с вами для активации кабинета и получения приветственного подарка.',
      fullName: 'Фамилия и имя',
      phone: 'Номер телефона (WhatsApp / Telegram)',
      email: 'Электронная почта (необязательно)',
      city: 'Город',
      country: 'Страна',
      comment: 'Ваши цели или вопросы (необязательно)',
      submitBtn: 'Отправить заявку на регистрацию',
      submitting: 'Отправка...',
      successTitle: 'Заявка на регистрацию принята',
      successDesc:
        'Благодарим! Мы получили ваши данные. Наставник свяжется с вами в ближайшее время для активации кабинета FABERLIC.',
      whatsappConsult: 'Написать наставнику в WhatsApp',
    },
    reviews: {
      kicker: 'Честные впечатления покупателей',
      title: 'Отзывы клиентов',
      lead:
        'Мы публикуем только реальные отзывы покупателей и партнёров, отправленные через эту страницу. Поделитесь вашим личным опытом использования продукции FABERLIC.',
      emptyTitle: 'Пока нет опубликованных отзывов',
      emptyDesc:
        'Мы не размещаем вымышленные отзывы. Станьте первым реальным клиентом, который поделится впечатлением о заказе и сервисе.',
      formTitle: 'Оставить реальный отзыв',
      authorName: 'Ваше имя',
      city: 'Город',
      productTitle: 'Приобретённый товар или серия',
      rating: 'Оценка',
      text: 'Ваш отзыв',
      submitBtn: 'Опубликовать отзыв',
      successMsg: 'Спасибо! Ваш отзыв сохранён и опубликован.',
    },
    faq: {
      kicker: 'Ответы на вопросы',
      title: 'Часто задаваемые вопросы',
      lead: 'Всё, что важно знать о заказах, доставке по Кыргызстану, скидке 20–26% и сотрудничестве с FABERLIC.',
      items: [
        {
          q: 'Как оформить заказ продукции на сайте или через WhatsApp?',
          a: 'Добавьте нужные позиции в корзину и отправьте заказ через форму оформления на сайте либо нажмите кнопку «Заказать в WhatsApp» — сообщение с артикулами и суммой сформируется автоматически для номера +996 555 207 292.',
        },
        {
          q: 'Как получить скидку от 20% до 26% на весь каталог?',
          a: 'Скидка 20% предоставляется сразу после бесплатной регистрации в качестве покупателя или консультанта на странице «Бизнес». При регулярных заказах скидка увеличивается до 26%.',
        },
        {
          q: 'Как осуществляется доставка по Кыргызстану?',
          a: 'Заказы доставляются на официальные пункты выдачи FABERLIC в Бишкеке, Оше, Джалал-Абаде, Караколе и других городах, а также возможна адресная доставка по согласованию с консультантом.',
        },
        {
          q: 'Обязательно ли продавать косметику после регистрации?',
          a: 'Нет. После регистрации вы можете заказывать продукцию исключительно для себя и своей семьи со скидкой 20–26% без обязательных ежемесячных планов.',
        },
        {
          q: 'Как подключить Telegram-бота для уведомлений и консультаций?',
          a: 'В разделе «Админ-панель → Telegram Bot API» администратор указывает токен бота от @BotFather, имя бота и Chat ID. После проверки подключения кнопка Telegram на сайте сразу ведёт в вашего рабочего бота.',
        },
      ],
    },
    contacts: {
      kicker: 'Связь и консультация',
      title: 'Контакты и онлайн-консультация',
      lead: 'Подберём индивидуальную программу ухода, поможем оформить заказ и проконсультируем по старту бизнеса в FABERLIC.',
      whatsappTitle: 'WhatsApp-консультация',
      whatsappDesc: 'Быстрый подбор продукции, уточнение наличия и мгновенный заказ: +996 555 207 292.',
      whatsappBtn: 'Написать в WhatsApp',
      instagramTitle: 'Instagram',
      instagramDesc: 'Актуальные обзоры новинок, советы по уходу и новости команды.',
      instagramBtn: 'Перейти в @zaina_bekova',
      telegramTitle: 'Telegram-чат-бот',
      telegramDescConnected: 'Автоматический помощник для консультаций, подбора каталога и быстрой регистрации.',
      telegramDescPending:
        'Telegram-бот подключается через встроенную настройку Bot API в Админ-панели. Вы также можете оставить заявку в форме рядом.',
      telegramBtnConnected: 'Открыть Telegram-бот',
      telegramBtnSetup: 'Настроить Telegram Bot API',
      formTitle: 'Форма обратной связи и онлайн-консультации',
      nameLabel: 'Ваше имя',
      phoneLabel: 'Телефон или мессенджер',
      topicLabel: 'Тема обращения',
      messageLabel: 'Ваш вопрос',
      sendBtn: 'Отправить запрос',
      sentSuccess: 'Ваше обращение отправлено! Консультант свяжется с вами в ближайшее время.',
      topics: ['Подбор ухода за кожей', 'Заказ по каталогу', 'Регистрация и скидка 20%', 'Бизнес-партнёрство'],
      mapTitle: 'Наш адрес на карте',
      addressValue: 'г. Бишкек, 7 мкр, дом 53 Б',
      openMapBtn: 'Открыть в Google Картах',
    },
    cart: {
      title: 'Ваша корзина',
      empty: 'Корзина пока пуста',
      emptyHint: 'Перейдите в каталог, чтобы выбрать кислородный уход, парфюмерию или товары для дома.',
      subtotal: 'Итого по каталогу',
      checkoutTitle: 'Оформление заказа',
      customerName: 'Ваше имя',
      phone: 'Телефон (WhatsApp)',
      city: 'Город',
      address: 'Адрес или пункт выдачи',
      deliveryMethod: 'Способ получения',
      pickup: 'Пункт выдачи FABERLIC',
      courier: 'Курьерская доставка',
      comment: 'Комментарий к заказу',
      submitOrder: 'Подтвердить заказ на сайте',
      orderViaWhatsapp: 'Оформить через WhatsApp',
      orderSuccessTitle: 'Заказ успешно оформлен',
      orderSuccessNumber: 'Номер заказа:',
      remove: 'Удалить',
    },
    consultModal: {
      title: 'Онлайн-консультация FABERLIC',
      subtitle: 'Выберите удобный способ связи с персональным консультантом.',
      telegramNotReadyTitle: 'Telegram-бот ещё не подключён',
      telegramNotReadyDesc:
        'Администратор может указать токен Telegram Bot API и имя бота в разделе «Админ-панель → Telegram Bot API». Пока вы можете связаться через WhatsApp или форму консультации.',
      openAdminTelegram: 'Перейти к настройке Bot API',
    },
    aiChat: {
      buttonLabel: 'AI-консультант',
      title: 'AI-консультант FABERLIC',
      subtitle: 'Подбор ухода, ароматов, БАДов и условия сотрудничества',
      welcome:
        'Здравствуйте! Я виртуальный консультант FABERLIC. Помогу подобрать кислородный уход, парфюмерию, БАДы по нашему каталогу или расскажу о скидке 20–26% и бизнесе.',
      placeholder: 'Задайте вопрос о товарах, ценах или доставке...',
      send: 'Отправить',
      thinking: 'Печатает ответ...',
      clear: 'Очистить',
      whatsappHandoff: 'Перейти в WhatsApp',
      prompts: [
        'Подбери уход для лица Global Oxygen',
        'Какие ароматы есть в каталоге и цены?',
        'Как получить скидку 20–26%?',
        'Где вы находитесь в Бишкеке?',
      ],
    },
    flipbook: {
      kicker: 'Цифровой журнал FABERLIC',
      title: 'Листайте каталог и открывайте официальные издания на 5 языках',
      subtitle:
        'Перелистывайте разделы как печатный журнал, добавляйте товары в корзину прямо со страниц и открывайте официальный онлайн-каталог нужной страны.',
      prevPage: 'Назад',
      nextPage: 'Листать вперёд',
      pageLabel: 'Разворот',
      coverStart: 'Начать листать каталог',
      contentsTitle: 'Содержание выпуска',
      openOfficial: 'Открыть официальный каталог',
      allLangsHeading: 'Официальные каталоги по языкам:',
      editionLabel: 'Региональная версия каталога',
      backTitle: 'Скидка 20–26% и все языковые версии',
      backSubtitle:
        'Закажите товары прямо из журнала или перейдите в официальный онлайн-каталог FABERLIC выбранного региона.',
      productsCountLabel: 'позиций',
      quickJumpToGrid: 'К поиску и всем товарам',
    },
    footer: {
      rights: 'Независимое представительство FABERLIC. Все права защищены.',
      navigation: 'Разделы сайта',
      connect: 'Прямые каналы связи',
      disclaimer: 'Цены указаны в киргизских сомах (сом) по действующему каталогу и управляются через Админ-панель.',
    },
  },
  ky: {
    brandSubtitle: 'Сулуулук, ден соолук жана мүмкүнчүлүктөр',
    nav: {
      home: 'Башкы бет',
      catalog: 'Каталог',
      about: 'Компания жөнүндө',
      business: 'Бизнес',
      reviews: 'Пикирлер',
      faq: 'Суроо-жооп',
      contacts: 'Байланыш',
      admin: 'Админ-панель',
      cart: 'Себет',
    },
    hero: {
      kicker: '1997-жылдан бери эл аралык кычкылтек косметикасы',
      title: 'FABERLIC — Сулуулук, ден соолук жана мүмкүнчүлүктөр',
      subtitle:
        'Патенттелген Novaftem-O2 кычкылтек формулалары, француз парфюмериясы, Molecular Force БАДдары жана насаатчынын колдоосу менен онлайн-бизнес.',
      primaryCta: 'Сатып алууну баштоо',
      secondaryCta: 'FABERLIC менен бизнес',
      trust1Title: 'Novaftem-O2 комплекси',
      trust1Desc: 'Теринин терең катмарына кычкылтекти жеткирип, жаңыланууну камсыздайт',
      trust2Title: '40+ өлкөдө',
      trust2Desc: 'Өзүнүн илимий борбору бар эл аралык бренд',
      trust3Title: '20–26% арзандатуу',
      trust3Desc: 'Катталган кардарларга арзандатуу жана Старттык программанын белектери',
      trust4Title: 'Жеке насаатчы',
      trust4Desc: 'WhatsApp жана Telegram аркылуу ыкчам консультация жана заказ',
    },
    home: {
      featuredKicker: 'Тандалган коллекция',
      featuredTitle: 'Каталогдун хит товарлары',
      featuredAll: 'Бардык каталогду көрүү',
      storyKicker: 'Сулуулук илими',
      storyTitle: 'Териңиздин кычкылтек дем алуусу жана күнүмдүк сапаттуу кам көрүү',
      storyText:
        '1997-жылдан бери FABERLIC лабораториялары илимий ачылыштарды, француз парфюмердик мектебин жана сапатты катуу көзөмөлдөөнү айкалыштырат.',
      storyCta: 'Компаниянын тарыхы',
      businessKicker: 'Онлайн өнөктөштүк',
      businessTitle: 'Дүйнөнүн каалаган жеринен FABERLIC менен киреше табыңыз',
      businessText:
        'Акысыз катталуу 20% баштапкы арзандатууга, даяр окутуу системасына жана команда менен өсүүгө жол ачат.',
      businessCta: 'Шарттарды көрүү жана катталуу',
    },
    categories: {
      all: 'Баардык категориялар',
      skincare: 'Териге кам көрүү',
      cosmetics: 'Косметика',
      perfumery: 'Парфюмерия',
      supplements: 'БАДдар',
      clothing: 'Кийим-кече',
      accessories: 'Аксессуарлар',
      home: 'Үй буюмдары',
    },
    catalog: {
      title: 'FABERLIC продукциясынын каталогу',
      subtitle:
        'Кыргызстан каталогу боюнча актуалдуу ассортимент. Сайттагы себет же WhatsApp аркылуу бир басуу менен заказ бериңиз.',
      searchPlaceholder: 'Аталышы, сериясы же артикулу боюнча издөө...',
      sortLabel: 'Иреттөө',
      sortFeatured: 'Сунушталгандар',
      sortPriceAsc: 'Арзандан кымбатка',
      sortPriceDesc: 'Кымбаттан арзанга',
      articlePrefix: 'Арт.',
      currency: 'сом',
      inStock: 'Бар',
      outOfStock: 'Убактылуу жок',
      addToCart: 'Себетке',
      added: 'Себетте',
      orderWhatsapp: 'WhatsApp аркылуу заказ',
      details: 'Толугураак',
      emptyTitle: 'Сурооңуз боюнча товар табылган жок',
      emptyDesc: 'Издөө сөзүн өзгөртүп же тандалган категорияны тазалап көрүңүз.',
      resetFilters: 'Чыпканы тазалоо',
      volumeLabel: 'Көлөмү / форматы',
      seriesLabel: 'Серия',
      quantityLabel: 'Саны',
    },
    about: {
      kicker: 'FABERLIC компаниясы жөнүндө',
      title: 'Кычкылтек косметикасынын инновациясы жана эл аралык масштаб',
      lead:
        '1997-жылы негизделген FABERLIC чакан лабораториядан дүйнөлүк деңгээлдеги кычкылтек косметика өндүрүүчүсүнө айланды.',
      timelineTitle: 'Өнүгүү тарыхы',
      milestones: [
        {
          year: '1997',
          title: 'Компаниянын негизделиши',
          desc: 'Алексей Нечаев жана Александр Даванков илимге негизделген косметикалык компанияны негиздешкен.',
        },
        {
          year: '1998',
          title: 'Aquaftem® патенти',
          desc: 'Кычкылтекти теринин терең катмарларына жеткирүүчү уникалдуу эмульсияга патент алынган.',
        },
        {
          year: '2001',
          title: 'FABERLIC эл аралык бренди',
          desc: 'Эл аралык рынокко чыгуу жана өздүк Илимий-изилдөө борборун ачуу.',
        },
        {
          year: 'Бүгүн',
          title: 'Сулуулук жана ден соолук экосистемасы',
          desc: 'Novaftem-O2 формулалары, Molecular Force БАДдары, дүйнөлүк парфюмерлердин жыпар жыттары жана үйгө кам көрүү.',
        },
      ],
      scaleTitle: 'Масштаб жана сапат стандарттары',
      scaleStats: [
        { value: '1997', label: 'Негизделген жылы' },
        { value: '40+', label: 'Иштеген өлкөлөр' },
        { value: '30+', label: 'Кычкылтек косметологиясындагы патенттер' },
        { value: '20–26%', label: 'Катталган кардарлар үчүн арзандатуу' },
      ],
      advantagesTitle: 'Эмне үчүн FABERLIC тандашат',
      advantages: [
        {
          title: 'Өздүк илимий борбор',
          desc: 'Ар бир формула алдыңкы биохимиктердин катышуусунда текшерилет.',
        },
        {
          title: 'Француз парфюмериясы',
          desc: 'Жыпар жыттар белгилүү европалык парфюмерлер тарабынан жаратылат.',
        },
        {
          title: 'Кыргызстан боюнча жеткирүү пунктары',
          desc: 'Бишкек, Ош, Жалал-Абад, Каракол жана башка шаарларда ыңгайлуу алуу.',
        },
      ],
    },
    business: {
      kicker: 'FABERLIC менен бизнес',
      title: 'Сулуулук жана ден соолук тармагындагы онлайн-бизнес',
      lead:
        'Консультант болуп катталыңыз: жеке сатып алууларда үнөмдөңүз, сунуштоо аркылуу киреше табыңыз жана смартфонуңуз аркылуу команда куруңуз.',
      benefitsTitle: 'Кызматташуунун артыкчылыктары',
      benefits: [
        {
          title: 'Акысыз катталуу',
          desc: 'Баштапкы төлөмсүз дароо 20% арзандатуу жана жеке кабинет ачылат.',
        },
        {
          title: 'Белектүү Старттык программа',
          desc: 'Алгачкы каталогдордо хит товарлардын топтомдорун өзгөчө баада аласыз.',
        },
        {
          title: 'Тунук маркетинг-план',
          desc: '26% чейин арзандатуу, көлөмдүк сый акылар жана лидердик бонустар.',
        },
        {
          title: 'Жеке колдоо',
          desc: 'Соцтармактарды жүргүзүү жана WhatsApp/Telegram аркылуу сатуу боюнча окутуу.',
        },
      ],
      stepsTitle: 'Кантип онлайн иштеп баштоо керек',
      steps: [
        {
          num: '01',
          title: 'Катталуу өтүнмөсүн толтуруңуз',
          desc: 'Төмөнкү форманы жөнөтүңүз — жеке кабинетиңизди ачып беребиз.',
        },
        {
          num: '02',
          title: 'Кыска окуудан өтүңүз',
          desc: 'Негизги товарлар жана биринчи онлайн-заказдар боюнча материалдарды алыңыз.',
        },
        {
          num: '03',
          title: 'Кирешеңизди өстүрүңүз',
          desc: 'Товарларды сунуштап, өнөктөштөрдү чакырып туруктуу кирешеге чыгыңыз.',
        },
      ],
      formTitle: 'Жаңы консультантты каттоо',
      formSubtitle: 'Маалыматыңызды калтырыңыз — насаатчы сиз менен жакын арада байланышат.',
      fullName: 'Аты-жөнүңүз',
      phone: 'Телефон номери (WhatsApp / Telegram)',
      email: 'Электрондук почта (милдеттүү эмес)',
      city: 'Шаар',
      country: 'Өлкө',
      comment: 'Максатыңыз же сурооңуз',
      submitBtn: 'Катталууга өтүнмө жөнөтүү',
      submitting: 'Жөнөтүлүүдө...',
      successTitle: 'Катталуу өтүнмөсү кабыл алынды',
      successDesc: 'Рахмат! Насаатчы жакын арада сиз менен байланышып, кабинетти активдештирет.',
      whatsappConsult: 'Насаатчыга WhatsAppтан жазуу',
    },
    reviews: {
      kicker: 'Кардарлардын реалдуу тажрыйбасы',
      title: 'Кардарлардын пикирлери',
      lead: 'Бул баракчада кардарлар өзү калтырган чыныгы пикирлер гана жарыяланат.',
      emptyTitle: 'Азырынча жарыяланган пикирлер жок',
      emptyDesc: 'Биз жасалма пикирлерди жазбайбыз. Биринчи болуп өз тажрыйбаңыз менен бөлүшүңүз.',
      formTitle: 'Чыныгы пикир калтыруу',
      authorName: 'Сиздин атыңыз',
      city: 'Шаар',
      productTitle: 'Сатып алган товарыңыз',
      rating: 'Баалоо',
      text: 'Пикириңиз',
      submitBtn: 'Пикирди жарыялоо',
      successMsg: 'Рахмат! Пикириңиз сакталды.',
    },
    faq: {
      kicker: 'Суроолорго жооптор',
      title: 'Көп берилүүчү суроолор',
      lead: 'Заказ берүү, Кыргызстан боюнча жеткирүү жана 20–26% арзандатуу жөнүндө маалымат.',
      items: [
        {
          q: 'Сайт же WhatsApp аркылуу кантип заказ кылсам болот?',
          a: 'Товарды себетке салып заказ толтуруңуз же «WhatsApp аркылуу заказ» баскычын басып +996 555 207 292 номерине даяр билдирүү жөнөтүңүз.',
        },
        {
          q: '20–26% арзандатууну кантип алса болот?',
          a: '«Бизнес» бөлүмүнөн акысыз катталгандан кийин дароо 20% арзандатуу берилет.',
        },
        {
          q: 'Кыргызстан боюнча жеткирүү кандай иштейт?',
          a: 'Бишкек, Ош, Жалал-Абад, Каракол жана башка шаарлардагы расмий берүү пункттарына жеткирилет.',
        },
        {
          q: 'Катталгандан кийин сөзсүз сатуу керекпи?',
          a: 'Жок, өзүңүз жана үй-бүлөңүз үчүн гана арзандатуу менен заказ кылсаңыз да болот.',
        },
      ],
    },
    contacts: {
      kicker: 'Байланыш жана кеңеш',
      title: 'Байланыштар жана онлайн-консультация',
      lead: 'Териңизге туура келген кам көрүүнү тандап беребиз жана бизнес тууралуу кеңеш беребиз.',
      whatsappTitle: 'WhatsApp консультация',
      whatsappDesc: 'Ыкчам кеңеш алуу жана заказ берүү: +996 555 207 292.',
      whatsappBtn: 'WhatsAppка жазуу',
      instagramTitle: 'Instagram',
      instagramDesc: 'Жаңы продукцияларга серептер жана команда жаңылыктары.',
      instagramBtn: '@zaina_bekova баракчасына өтүү',
      telegramTitle: 'Telegram чат-бот',
      telegramDescConnected: 'Консультация, каталог жана катталуу үчүн автоматтык жардамчы.',
      telegramDescPending: 'Telegram-бот Админ-панелдеги Bot API бөлүмү аркылуу туташтырылат.',
      telegramBtnConnected: 'Telegram-ботту ачуу',
      telegramBtnSetup: 'Telegram Bot API жөндөө',
      formTitle: 'Кайтарым байланыш формасы',
      nameLabel: 'Атыңыз',
      phoneLabel: 'Телефонуңуз',
      topicLabel: 'Кайрылуу темасы',
      messageLabel: 'Сурооңуз',
      sendBtn: 'Жөнөтүү',
      sentSuccess: 'Билдирүүңүз жөнөтүлдү! Жакын арада байланышабыз.',
      topics: ['Продукция тандоо', 'Каталог боюнча заказ', '20% арзандатууга катталуу', 'Бизнес өнөктөштүк'],
      mapTitle: 'Биздин дарек картада',
      addressValue: 'г. Бишкек, 7 мкр, дом 53 Б',
      openMapBtn: 'Google Картадан ачуу',
    },
    cart: {
      title: 'Сиздин себет',
      empty: 'Себет азырынча бош',
      emptyHint: 'Керектүү продукцияны тандоо үчүн каталогго өтүңүз.',
      subtotal: 'Жалпы сумма',
      checkoutTitle: 'Заказды тариздөө',
      customerName: 'Атыңыз',
      phone: 'Телефон (WhatsApp)',
      city: 'Шаар',
      address: 'Дарек же берүү пункту',
      deliveryMethod: 'Алуу ыкмасы',
      pickup: 'FABERLIC берүү пункту',
      courier: 'Курьердик жеткирүү',
      comment: 'Комментарий',
      submitOrder: 'Сайттан заказ берүү',
      orderViaWhatsapp: 'WhatsApp аркылуу тариздөө',
      orderSuccessTitle: 'Заказ ийгиликтүү кабыл алынды',
      orderSuccessNumber: 'Заказ номери:',
      remove: 'Өчүрүү',
    },
    consultModal: {
      title: 'FABERLIC онлайн-консультация',
      subtitle: 'Ыңгайлуу байланыш ыкмасын тандаңыз.',
      telegramNotReadyTitle: 'Telegram-бот туташтырыла элек',
      telegramNotReadyDesc:
        'Администратор Админ-панелден Telegram Bot API токенин киргизгенден кийин бот иштеп баштайт.',
      openAdminTelegram: 'Bot API жөндөөсүнө өтүү',
    },
    aiChat: {
      buttonLabel: 'AI-кеңешчи',
      title: 'FABERLIC AI-кеңешчиси',
      subtitle: 'Продукция тандоо, баалар жана бизнес боюнча жардамчы',
      welcome:
        'Саламатсызбы! Мен FABERLIC виртуалдык кеңешчисимин. Каталог боюнча бетке кам көрүү, парфюмерия, БАДдарды тандоого же 20–26% арзандатуу тууралуу айтып берүүгө даярмын.',
      placeholder: 'Товарлар, баалар же дарек боюнча суроо жазыңыз...',
      send: 'Жөнөтүү',
      thinking: 'Жооп даярдалууда...',
      clear: 'Тазалоо',
      whatsappHandoff: 'WhatsAppка өтүү',
      prompts: [
        'Global Oxygen бетке кам көрүү топтомун айтып бер',
        'Каталогдо кандай атырлар бар?',
        '20–26% арзандатуу кантип алам?',
        'Бишкектеги дарегиңиз кандай?',
      ],
    },
    flipbook: {
      kicker: 'FABERLIC интерактивдүү журналы',
      title: 'Каталогду барактап көрүңүз жана 5 тилдеги шилтемелерди ачыңыз',
      subtitle:
        'Беттерди кадимки журналдай барактап, товарларды түз себетке кошуңуз же каалаган тилдеги расмий онлайн-каталогго өтүңүз.',
      prevPage: 'Артка',
      nextPage: 'Кийинки бет',
      pageLabel: 'Барак',
      coverStart: 'Каталогду барактап баштоо',
      contentsTitle: 'Каталогдун мазмуну',
      openOfficial: 'Расмий каталогду ачуу',
      allLangsHeading: 'Баардык тилдеги расмий каталогдор:',
      editionLabel: 'Тандалган тилдеги нуска',
      backTitle: '20–26% арзандатуу жана тил шилтемелери',
      backSubtitle:
        'Түз ушул барактан заказ бериңиз же каалаган өлкөнүн расмий FABERLIC онлайн-каталогун ачыңыз.',
      productsCountLabel: 'товар',
      quickJumpToGrid: 'Бардык товарларга түшүү',
    },
    footer: {
      rights: 'FABERLIC көз карандысыз өкүлчүлүгү. Бардык укуктар корголгон.',
      navigation: 'Бөлүмдөр',
      connect: 'Байланыш каналдары',
      disclaimer: 'Баалар кыргыз сому (сом) менен көрсөтүлгөн.',
    },
  },
  tr: {
    brandSubtitle: 'Güzellik, sağlık ve fırsatlar',
    nav: {
      home: 'Ana Sayfa',
      catalog: 'Katalog',
      about: 'Hakkımızda',
      business: 'İş Fırsatı',
      reviews: 'Yorumlar',
      faq: 'SSS',
      contacts: 'İletişim',
      admin: 'Yönetici',
      cart: 'Sepet',
    },
    hero: {
      kicker: '1997’den beri uluslararası oksijenli kozmetik',
      title: 'FABERLIC — Güzellik, sağlık ve fırsatlar',
      subtitle:
        'Patentli Novaftem-O2 oksijen formülleri, Fransız parfümerisi, Molecular Force takviyeleri ve mentor desteğiyle kendi çevrimiçi işiniz.',
      primaryCta: 'Alışverişe Başla',
      secondaryCta: 'FABERLIC ile İş',
      trust1Title: 'Novaftem-O2 Kompleksi',
      trust1Desc: 'Hücresel yenilenme için cildin derin katmanlarına oksijen taşır',
      trust2Title: '40+ Ülke',
      trust2Desc: 'Kendi Ar-Ge merkezine sahip küresel güzellik markası',
      trust3Title: '%20–26 İndirim',
      trust3Desc: 'Kayıtlı danışmanlara özel fiyatlar ve Başlangıç Programı hediyeleri',
      trust4Title: 'Kişisel Mentorluk',
      trust4Desc: 'WhatsApp ve Telegram üzerinden hızlı danışmanlık ve sipariş',
    },
    home: {
      featuredKicker: 'Seçkin Koleksiyon',
      featuredTitle: 'Kataloğun Öne Çıkanları',
      featuredAll: 'Tüm Kataloğu Gör',
      storyKicker: 'Güzellik Bilimi',
      storyTitle: 'Cildinizin oksijen nefesi ve günlük bilinçli bakım',
      storyText:
        '1997’den bu yana FABERLIC laboratuvarları bilimsel buluşları, Fransız parfüm sanatını ve yüksek kalite standartlarını bir araya getiriyor.',
      storyCta: 'Şirket Hikayesi',
      businessKicker: 'Çevrimiçi Ortaklık',
      businessTitle: 'Dünyanın her yerinden FABERLIC ile gelir elde edin',
      businessText:
        'Ücretsiz kayıt ile %20’den başlayan ayrıcalıklı fiyatlara, eğitim sistemine ve ekip desteğine erişin.',
      businessCta: 'Koşulları İncele ve Kayıt Ol',
    },
    categories: {
      all: 'Tüm Kategoriler',
      skincare: 'Cilt Bakımı',
      cosmetics: 'Kozmetik',
      perfumery: 'Parfümeri',
      supplements: 'Takviyeler',
      clothing: 'Giyim',
      accessories: 'Aksesuar',
      home: 'Ev Ürünleri',
    },
    catalog: {
      title: 'FABERLIC Ürün Kataloğu',
      subtitle:
        'Güncel katalog ürünleri. Sepet üzerinden sipariş verin veya WhatsApp ile tek tıkla sipariş oluşturun.',
      searchPlaceholder: 'Ürün adı, seri veya ürün kodu ile ara...',
      sortLabel: 'Sıralama',
      sortFeatured: 'Önerilenler',
      sortPriceAsc: 'Fiyata göre artan',
      sortPriceDesc: 'Fiyata göre azalan',
      articlePrefix: 'Kod',
      currency: 'som',
      inStock: 'Stokta',
      outOfStock: 'Tükendi',
      addToCart: 'Sepete Ekle',
      added: 'Sepette',
      orderWhatsapp: 'WhatsApp ile Sipariş',
      details: 'Detaylar',
      emptyTitle: 'Aramanıza uygun ürün bulunamadı',
      emptyDesc: 'Farklı bir arama terimi deneyin veya kategori filtresini sıfırlayın.',
      resetFilters: 'Filtreleri Sıfırla',
      volumeLabel: 'Hacim / Format',
      seriesLabel: 'Seri',
      quantityLabel: 'Adet',
    },
    about: {
      kicker: 'FABERLIC Hakkında',
      title: 'Oksijenli cilt bakımında inovasyon ve küresel ölçek',
      lead:
        '1997 yılında kurulan FABERLIC, dünyanın önde gelen oksijenli kozmetik ve yaşam tarzı markalarından biridir.',
      timelineTitle: 'Dönüm Noktaları',
      milestones: [
        { year: '1997', title: 'Kuruluş', desc: 'Bilim temelli kozmetik vizyonuyla şirketin temelleri atıldı.' },
        { year: '1998', title: 'Aquaftem® Patenti', desc: 'Cilde oksijen taşıyan patentli kompleks geliştirildi.' },
        { year: '2001', title: 'Küresel FABERLIC', desc: 'Uluslararası pazarlara açılım ve kendi Ar-Ge merkezi.' },
        { year: 'Bugün', title: 'Bütünsel Ekosistem', desc: 'Novaftem-O2, Molecular Force, parfümler ve ev bakımı.' },
      ],
      scaleTitle: 'Ölçek ve Kalite',
      scaleStats: [
        { value: '1997', label: 'Kuruluş yılı' },
        { value: '40+', label: 'Aktif ülke' },
        { value: '30+', label: 'Oksijen kozmetiği patenti' },
        { value: '%20–26', label: 'Kayıtlı üye indirimi' },
      ],
      advantagesTitle: 'Neden FABERLIC',
      advantages: [
        { title: 'Kendi Ar-Ge Merkezi', desc: 'Tüm formüller bilimsel testlerden geçirilir.' },
        { title: 'Fransız Parfümerisi', desc: 'Dünyaca ünlü parfümörlerle geliştirilen özgün kokular.' },
        { title: 'Yaygın Teslimat Ağı', desc: 'Kırgızistan ve çevre ülkelerde kolay teslimat noktaları.' },
      ],
    },
    business: {
      kicker: 'FABERLIC ile İş',
      title: 'Güzellik ve sağlık sektöründe kendi online işiniz',
      lead: 'Ücretsiz kaydolun, kişisel alışverişlerinizde tasarruf edin ve ekibinizi kurun.',
      benefitsTitle: 'İş Ortaklığı Avantajları',
      benefits: [
        { title: 'Ücretsiz Kayıt', desc: 'Yatırım gerektirmeden anında %20 indirimle başlayın.' },
        { title: 'Başlangıç Programı', desc: 'İlk katalog dönemlerinde özel hediye setleri kazanın.' },
        { title: 'Şeffaf Kazanç Planı', desc: '%26’ya varan indirim ve ekip primleri.' },
        { title: 'Mentor Desteği', desc: 'WhatsApp ve Telegram üzerinden birebir rehberlik.' },
      ],
      stepsTitle: 'Nasıl Başlanır',
      steps: [
        { num: '01', title: 'Formu Doldurun', desc: 'Başvurunuzu gönderin, hesabınızı hemen oluşturalım.' },
        { num: '02', title: 'Eğitime Katılın', desc: 'Ürün bilgisi ve online satış rehberlerini alın.' },
        { num: '03', title: 'Gelirinizi Büyütün', desc: 'Tavsiyelerle satış ve ekip geliri elde edin.' },
      ],
      formTitle: 'Yeni Danışman Kaydı',
      formSubtitle: 'Bilgilerinizi bırakın, mentorunuz sizinle iletişime geçsin.',
      fullName: 'Ad Soyad',
      phone: 'Telefon (WhatsApp / Telegram)',
      email: 'E-posta (isteğe bağlı)',
      city: 'Şehir',
      country: 'Ülke',
      comment: 'Notunuz veya sorunuz',
      submitBtn: 'Kayıt Başvurusu Gönder',
      submitting: 'Gönderiliyor...',
      successTitle: 'Başvurunuz Alındı',
      successDesc: 'Teşekkürler! Mentorunuz kısa süre içinde sizinle iletişime geçecektir.',
      whatsappConsult: 'Mentorla WhatsApp’ta Yazış',
    },
    reviews: {
      kicker: 'Gerçek Müşteri Deneyimleri',
      title: 'Müşteri Yorumları',
      lead: 'Burada yalnızca gerçek kullanıcıların gönderdiği yorumlar yayınlanır.',
      emptyTitle: 'Henüz yayınlanmış yorum yok',
      emptyDesc: 'Sahte yorum kullanmıyoruz. İlk gerçek değerlendirmeyi siz paylaşın.',
      formTitle: 'Yorum Yaz',
      authorName: 'Adınız',
      city: 'Şehir',
      productTitle: 'Ürün adı',
      rating: 'Puan',
      text: 'Yorumunuz',
      submitBtn: 'Yorumu Yayınla',
      successMsg: 'Teşekkürler! Yorumunuz kaydedildi.',
    },
    faq: {
      kicker: 'Sorular ve Cevaplar',
      title: 'Sıkça Sorulan Sorular',
      lead: 'Sipariş, teslimat ve danışmanlık hakkında bilmeniz gerekenler.',
      items: [
        {
          q: 'Nasıl sipariş verebilirim?',
          a: 'Ürünleri sepete ekleyip formu doldurabilir veya doğrudan WhatsApp butonunu kullanabilirsiniz.',
        },
        {
          q: '%20–26 indirimi nasıl alırım?',
          a: 'İş Fırsatı sayfasından ücretsiz kayıt formunu doldurmanız yeterlidir.',
        },
        {
          q: 'Kayıt olduktan sonra satış yapmak zorunlu mu?',
          a: 'Hayır, sadece kendi ihtiyaçlarınız için indirimli alışveriş yapabilirsiniz.',
        },
      ],
    },
    contacts: {
      kicker: 'İletişim',
      title: 'İletişim ve Online Danışmanlık',
      lead: 'Cilt bakımı seçimi, sipariş ve iş ortaklığı için bize ulaşın.',
      whatsappTitle: 'WhatsApp Danışmanlık',
      whatsappDesc: 'Hızlı sipariş ve ürün bilgisi: +996 555 207 292.',
      whatsappBtn: 'WhatsApp’tan Yaz',
      instagramTitle: 'Instagram',
      instagramDesc: 'Güncel ürün incelemeleri ve duyurular.',
      instagramBtn: '@zaina_bekova Profiline Git',
      telegramTitle: 'Telegram Botu',
      telegramDescConnected: 'Danışmanlık ve hızlı bilgi için Telegram botumuz aktif.',
      telegramDescPending: 'Telegram Bot API, Yönetici Paneli üzerinden bağlanır.',
      telegramBtnConnected: 'Telegram Botunu Aç',
      telegramBtnSetup: 'Telegram Bot API Ayarla',
      formTitle: 'İletişim Formu',
      nameLabel: 'Adınız',
      phoneLabel: 'Telefon',
      topicLabel: 'Konu',
      messageLabel: 'Mesajınız',
      sendBtn: 'Gönder',
      sentSuccess: 'Mesajınız alındı! En kısa sürede dönüş yapılacaktır.',
      topics: ['Cilt Bakımı Danışmanlığı', 'Katalog Siparişi', '%20 İndirim Kaydı', 'İş Ortaklığı'],
      mapTitle: 'Haritada Adresimiz',
      addressValue: 'г. Бишкек, 7 мкр, дом 53 Б',
      openMapBtn: 'Google Haritalar’da Aç',
    },
    cart: {
      title: 'Sepetiniz',
      empty: 'Sepetiniz boş',
      emptyHint: 'Ürün seçmek için kataloğa göz atın.',
      subtotal: 'Toplam Tutar',
      checkoutTitle: 'Siparişi Tamamla',
      customerName: 'Ad Soyad',
      phone: 'Telefon (WhatsApp)',
      city: 'Şehir',
      address: 'Adres veya Teslimat Noktası',
      deliveryMethod: 'Teslimat Şekli',
      pickup: 'FABERLIC Teslimat Noktası',
      courier: 'Kurye Teslimatı',
      comment: 'Sipariş Notu',
      submitOrder: 'Siparişi Onayla',
      orderViaWhatsapp: 'WhatsApp ile Sipariş Ver',
      orderSuccessTitle: 'Siparişiniz Alındı',
      orderSuccessNumber: 'Sipariş Numarası:',
      remove: 'Kaldır',
    },
    consultModal: {
      title: 'FABERLIC Online Danışmanlık',
      subtitle: 'Tercih ettiğiniz iletişim kanalını seçin.',
      telegramNotReadyTitle: 'Telegram Botu Henüz Bağlı Değil',
      telegramNotReadyDesc: 'Yönetici Paneli → Telegram Bot API bölümünden bot token girilerek aktif edilebilir.',
      openAdminTelegram: 'Bot API Ayarlarına Git',
    },
    aiChat: {
      buttonLabel: 'AI Danışman',
      title: 'FABERLIC AI Danışmanı',
      subtitle: 'Cilt bakımı, parfüm ve iş ortaklığı asistanı',
      welcome:
        'Merhaba! Ben FABERLIC sanal danışmanınızım. Katalogdaki ürünler, fiyatlar, %20–26 indirim ve Bişkek teslimat noktası hakkında size yardımcı olabilirim.',
      placeholder: 'Ürünler, fiyatlar veya kayıt hakkında sorun...',
      send: 'Gönder',
      thinking: 'Yanıt yazılıyor...',
      clear: 'Temizle',
      whatsappHandoff: 'WhatsApp’a Geç',
      prompts: [
        'Global Oxygen cilt bakımı öner',
        'Katalogdaki parfümler ve fiyatları neler?',
        '%20–26 indirim nasıl alınır?',
        'Bişkek adresiniz nedir?',
      ],
    },
    flipbook: {
      kicker: 'FABERLIC Dijital Dergi',
      title: 'Kataloğu sayfa sayfa çevirin ve 5 dilde resmi kataloglara ulaşın',
      subtitle:
        'Bölümleri dergi gibi çevirin, sayfa üzerinden doğrudan sepete ekleyin veya seçtiğiniz dildeki resmi FABERLIC kataloğunu açın.',
      prevPage: 'Önceki',
      nextPage: 'Sonraki Sayfa',
      pageLabel: 'Sayfa',
      coverStart: 'Kataloğu Çevirmeye Başla',
      contentsTitle: 'İçindekiler',
      openOfficial: 'Resmi Kataloğu Aç',
      allLangsHeading: 'Tüm Dillerde Resmi Kataloglar:',
      editionLabel: 'Bölgesel Katalog Sürümü',
      backTitle: '%20–26 İndirim ve Tüm Dil Bağlantıları',
      backSubtitle:
        'Doğrudan buradan sipariş verin veya seçtiğiniz ülkenin resmi çevrimiçi kataloğuna gidin.',
      productsCountLabel: 'ürün',
      quickJumpToGrid: 'Ürün Listesine Geç',
    },
    footer: {
      rights: 'Bağımsız FABERLIC Temsilciliği. Tüm hakları saklıdır.',
      navigation: 'Sayfalar',
      connect: 'İletişim Kanalları',
      disclaimer: 'Fiyatlar Kırgızistan somu (сом) cinsindendir.',
    },
  },
  kk: {
    brandSubtitle: 'Сұлулық, денсаулық және мүмкіндіктер',
    nav: {
      home: 'Басты бет',
      catalog: 'Каталог',
      about: 'Компания туралы',
      business: 'Бизнес',
      reviews: 'Пікірлер',
      faq: 'Сұрақ-жауап',
      contacts: 'Байланыс',
      admin: 'Админ-панель',
      cart: 'Себет',
    },
    hero: {
      kicker: '1997 жылдан бері халықаралық оттегі косметикасы',
      title: 'FABERLIC — Сұлулық, денсаулық және мүмкіндіктер',
      subtitle:
        'Патенттелген Novaftem-O2 оттегі формулалары, француз парфюмериясы, Molecular Force ББҚ және тәлімгер қолдауымен онлайн-бизнес.',
      primaryCta: 'Сатып алуды бастау',
      secondaryCta: 'FABERLIC-пен бизнес',
      trust1Title: 'Novaftem-O2 кешені',
      trust1Desc: 'Терінің терең қабаттарына оттегі жеткізеді',
      trust2Title: '40+ ел',
      trust2Desc: 'Жеке ғылыми орталығы бар халықаралық бренд',
      trust3Title: '20–26% жеңілдік',
      trust3Desc: 'Тіркелген сатып алушыларға жеңілдік және Бастапқы бағдарлама сыйлықтары',
      trust4Title: 'Жеке тәлімгер',
      trust4Desc: 'WhatsApp және Telegram арқылы жылдам кеңес пен тапсырыс',
    },
    home: {
      featuredKicker: 'Таңдаулы топтама',
      featuredTitle: 'Каталог хиттері',
      featuredAll: 'Барлық каталогты көру',
      storyKicker: 'Сұлулық ғылымы',
      storyTitle: 'Теріңіздің оттегі тынысы және күнделікті сапалы күтім',
      storyText:
        '1997 жылдан бастап FABERLIC зертханалары ғылыми жаңалықтар мен француз парфюмерия мектебін біріктіреді.',
      storyCta: 'Компания тарихы',
      businessKicker: 'Онлайн серіктестік',
      businessTitle: 'Әлемнің кез келген жерінен FABERLIC-пен табыс табыңыз',
      businessText: 'Тегін тіркелу 20% жеңілдікке және оқыту жүйесіне жол ашады.',
      businessCta: 'Шарттарды көру және тіркелу',
    },
    categories: {
      all: 'Барлық санаттар',
      skincare: 'Тері күтімі',
      cosmetics: 'Косметика',
      perfumery: 'Парфюмерия',
      supplements: 'ББҚ',
      clothing: 'Киім',
      accessories: 'Аксессуарлар',
      home: 'Үйге арналған тауарлар',
    },
    catalog: {
      title: 'FABERLIC өнімдер каталогы',
      subtitle: 'Өнімдерді себет арқылы немесе WhatsApp көмегімен бір басуда тапсырыс беріңіз.',
      searchPlaceholder: 'Атауы, сериясы немесе артикулы бойынша іздеу...',
      sortLabel: 'Сұрыптау',
      sortFeatured: 'Ұсынылғандар',
      sortPriceAsc: 'Алдымен арзандары',
      sortPriceDesc: 'Алдымен қымбаттары',
      articlePrefix: 'Арт.',
      currency: 'сом',
      inStock: 'Қоймада бар',
      outOfStock: 'Қоймада жоқ',
      addToCart: 'Себетке',
      added: 'Себетте',
      orderWhatsapp: 'WhatsApp арқылы тапсырыс',
      details: 'Толығырақ',
      emptyTitle: 'Сұрау бойынша тауар табылмады',
      emptyDesc: 'Іздеу сөзін өзгертіңіз немесе санатты тазалаңыз.',
      resetFilters: 'Сүзгіні тазалау',
      volumeLabel: 'Көлемі / форматы',
      seriesLabel: 'Серия',
      quantityLabel: 'Саны',
    },
    about: {
      kicker: 'FABERLIC компаниясы туралы',
      title: 'Оттегі күтіміндегі инновациялар және халықаралық ауқым',
      lead: '1997 жылы құрылған FABERLIC — оттегі косметикасының жетекші өндірушісі.',
      timelineTitle: 'Негізгі кезеңдер',
      milestones: [
        { year: '1997', title: 'Құрылуы', desc: 'Ғылыми косметика компаниясының негізі қаланды.' },
        { year: '1998', title: 'Aquaftem® патенті', desc: 'Теріге оттегі жеткізетін формула патенттелді.' },
        { year: '2001', title: 'FABERLIC бренді', desc: 'Халықаралық нарыққа шығу және ҒЗО ашу.' },
        { year: 'Бүгін', title: 'Сұлулық экожүйесі', desc: 'Novaftem-O2, Molecular Force және үй тауарлары.' },
      ],
      scaleTitle: 'Ауқым және сапа',
      scaleStats: [
        { value: '1997', label: 'Құрылған жылы' },
        { value: '40+', label: 'Елдер саны' },
        { value: '30+', label: 'Ғылыми патенттер' },
        { value: '20–26%', label: 'Тіркелген клиенттерге жеңілдік' },
      ],
      advantagesTitle: 'Неліктен FABERLIC',
      advantages: [
        { title: 'Өз ғылыми орталығы', desc: 'Әрбір өнім зертханалық бақылаудан өтеді.' },
        { title: 'Француз парфюмериясы', desc: 'Әлемдік парфюмерлер жасаған хош иістер.' },
        { title: 'Қолжетімді жеткізу', desc: 'Ыңғайлы тапсырыс беру және алу пункттері.' },
      ],
    },
    business: {
      kicker: 'FABERLIC-пен бизнес',
      title: 'Сұлулық индустриясындағы онлайн-бизнес',
      lead: 'Тегін тіркеліп, 20–26% жеңілдік алыңыз және онлайн табыс табыңыз.',
      benefitsTitle: 'Артықшылықтар',
      benefits: [
        { title: 'Тегін тіркелу', desc: 'Бастапқы салымсыз 20% жеңілдік.' },
        { title: 'Бастапқы бағдарлама', desc: 'Алғашқы кезеңдерде сыйлық жинақтары.' },
        { title: 'Ашық маркетинг-жоспар', desc: '26%-ға дейін жеңілдік және бонустар.' },
        { title: 'Тәлімгер көмегі', desc: 'WhatsApp және Telegram арқылы қолдау.' },
      ],
      stepsTitle: 'Қалай бастау керек',
      steps: [
        { num: '01', title: 'Өтінім жіберіңіз', desc: 'Форманы толтырыңыз — кабинет ашылады.' },
        { num: '02', title: 'Оқудан өтіңіз', desc: 'Онлайн сату бойынша дайын нұсқаулық алыңыз.' },
        { num: '03', title: 'Табысты арттырыңыз', desc: 'Өнім ұсынып, команда құрыңыз.' },
      ],
      formTitle: 'Жаңа кеңесшіні тіркеу',
      formSubtitle: 'Деректеріңізді қалтырыңыз — тәлімгер хабарласады.',
      fullName: 'Аты-жөні',
      phone: 'Телефон (WhatsApp / Telegram)',
      email: 'Email (міндетті емес)',
      city: 'Қала',
      country: 'Ел',
      comment: 'Сұрағыңыз немесе мақсатыңыз',
      submitBtn: 'Тіркелуге өтінім жіберу',
      submitting: 'Жіберілуде...',
      successTitle: 'Өтінім қабылданды',
      successDesc: 'Рақмет! Тәлімгер жақын арада хабарласады.',
      whatsappConsult: 'WhatsApp-та жазу',
    },
    reviews: {
      kicker: 'Нақты пікірлер',
      title: 'Клиенттердің пікірлері',
      lead: 'Мұнда тек нақты сатып алушылар қалдырған пікірлер жарияланады.',
      emptyTitle: 'Әзірге пікірлер жоқ',
      emptyDesc: 'Біз жалған пікір жазбаймыз. Алғашқы нақты пікірді өзіңіз қалдырыңыз.',
      formTitle: 'Пікір қалдыру',
      authorName: 'Есіміңіз',
      city: 'Қала',
      productTitle: 'Тауар атауы',
      rating: 'Баға',
      text: 'Пікіріңіз',
      submitBtn: 'Жариялау',
      successMsg: 'Рақмет! Пікіріңіз сақталды.',
    },
    faq: {
      kicker: 'Сұрақтар мен жауаптар',
      title: 'Жиі қойылатын сұрақтар',
      lead: 'Тапсырыс, жеткізу және серіктестік туралы маңызды ақпарат.',
      items: [
        { q: 'Қалай тапсырыс беруге болады?', a: 'Себет немесе +996 555 207 292 WhatsApp нөмірі арқылы.' },
        { q: '20–26% жеңілдікті қалай алуға болады?', a: 'Бизнес бетінде тегін тіркеліңіз.' },
        { q: 'Сату міндетті ме?', a: 'Жоқ, тек өзіңізге тапсырыс беруге болады.' },
      ],
    },
    contacts: {
      kicker: 'Байланыс',
      title: 'Байланыс және онлайн-кеңес',
      lead: 'Өнім таңдауға және бизнес бастауға көмектесеміз.',
      whatsappTitle: 'WhatsApp кеңес',
      whatsappDesc: 'Жылдам тапсырыс және кеңес: +996 555 207 292.',
      whatsappBtn: 'WhatsApp-қа жазу',
      instagramTitle: 'Instagram',
      instagramDesc: 'Жаңалықтар мен өнім шолулары.',
      instagramBtn: '@zaina_bekova парақшасы',
      telegramTitle: 'Telegram чат-бот',
      telegramDescConnected: 'Кеңес пен каталогқа арналған Telegram-бот қосулы.',
      telegramDescPending: 'Telegram Bot API Админ-панельде бапталады.',
      telegramBtnConnected: 'Telegram-ботты ашу',
      telegramBtnSetup: 'Bot API баптау',
      formTitle: 'Кері байланыс формасы',
      nameLabel: 'Есіміңіз',
      phoneLabel: 'Телефон',
      topicLabel: 'Тақырып',
      messageLabel: 'Хабарлама',
      sendBtn: 'Жіберу',
      sentSuccess: 'Хабарламаңыз жіберілді!',
      topics: ['Өнім таңдау', 'Тапсырыс беру', '20% жеңілдікке тіркелу', 'Бизнес'],
      mapTitle: 'Картадағы мекенжайымыз',
      addressValue: 'г. Бишкек, 7 мкр, дом 53 Б',
      openMapBtn: 'Google Картадан ашу',
    },
    cart: {
      title: 'Себетіңіз',
      empty: 'Себет бос',
      emptyHint: 'Тауар таңдау үшін каталогқа өтіңіз.',
      subtotal: 'Жалпы сомасы',
      checkoutTitle: 'Тапсырысты рәсімдеу',
      customerName: 'Аты-жөні',
      phone: 'Телефон (WhatsApp)',
      city: 'Қала',
      address: 'Мекенжай немесе беру пункті',
      deliveryMethod: 'Алу тәсілі',
      pickup: 'FABERLIC беру пункті',
      courier: 'Курьерлік жеткізу',
      comment: 'Пікір',
      submitOrder: 'Тапсырысты растау',
      orderViaWhatsapp: 'WhatsApp арқылы рәсімдеу',
      orderSuccessTitle: 'Тапсырыс қабылданды',
      orderSuccessNumber: 'Тапсырыс нөмірі:',
      remove: 'Жою',
    },
    consultModal: {
      title: 'FABERLIC онлайн-кеңес',
      subtitle: 'Байланыс арнасын таңдаңыз.',
      telegramNotReadyTitle: 'Telegram-бот әлі қосылмаған',
      telegramNotReadyDesc: 'Админ-панельде Bot API токенын көрсетіңіз.',
      openAdminTelegram: 'Баптауға өту',
    },
    aiChat: {
      buttonLabel: 'AI-кеңесші',
      title: 'FABERLIC AI-кеңесшісі',
      subtitle: 'Өнім таңдау және серіктестік көмекшісі',
      welcome:
        'Сәлеметсіз бе! Мен FABERLIC виртуалды кеңесшісімін. Тері күтімі, парфюмерия, ББҚ немесе 20–26% жеңілдік туралы сұрақтарыңызға жауап беремін.',
      placeholder: 'Өнімдер, бағалар немесе жеткізу туралы сұраңыз...',
      send: 'Жіберу',
      thinking: 'Жауап дайындалуда...',
      clear: 'Тазалау',
      whatsappHandoff: 'WhatsApp-қа өту',
      prompts: [
        'Global Oxygen күтім өнімдерін таңда',
        'Қандай парфюмдер бар және бағасы қанша?',
        '20–26% жеңілдікті қалай алуға болады?',
        'Бішкектегі мекенжай қандай?',
      ],
    },
    flipbook: {
      kicker: 'FABERLIC цифрлық журналы',
      title: 'Каталогты парақтап көріңіз және 5 тілдегі ресми сілтемелерді ашыңыз',
      subtitle:
        'Беттерді журнал сияқты парақтап, өнімдерді бірден себетке қосыңыз немесе қажетті тілдегі ресми онлайн-каталогқа өтіңіз.',
      prevPage: 'Артқа',
      nextPage: 'Келесі бет',
      pageLabel: 'Айқарма бет',
      coverStart: 'Каталогты парақтауды бастау',
      contentsTitle: 'Мазмұны',
      openOfficial: 'Ресми каталогты ашу',
      allLangsHeading: 'Барлық тілдегі ресми каталогтар:',
      editionLabel: 'Аймақтық каталог нұсқасы',
      backTitle: '20–26% жеңілдік және барлық тіл нұсқалары',
      backSubtitle:
        'Осы беттен тапсырыс беріңіз немесе таңдалған елдің ресми FABERLIC онлайн-каталогын ашыңыз.',
      productsCountLabel: 'тауар',
      quickJumpToGrid: 'Барлық тауарларға өту',
    },
    footer: {
      rights: 'Тәуелсіз FABERLIC өкілдігі. Барлық құқықтар қорғалған.',
      navigation: 'Бөлімдер',
      connect: 'Байланыс арналары',
      disclaimer: 'Бағалар қырғыз сомымен (сом) көрсетілген.',
    },
  },
  uz: {
    brandSubtitle: 'Goʻzallik, salomatlik va imkoniyatlar',
    nav: {
      home: 'Bosh sahifa',
      catalog: 'Katalog',
      about: 'Kompaniya haqida',
      business: 'Biznes',
      reviews: 'Sharhlar',
      faq: 'Savol-javob',
      contacts: 'Aloqa',
      admin: 'Admin-panel',
      cart: 'Savat',
    },
    hero: {
      kicker: '1997-yildan beri xalqaro kislorodli kosmetika',
      title: 'FABERLIC — Goʻzallik, salomatlik va imkoniyatlar',
      subtitle:
        'Patentlangan Novaftem-O2 kislorod formulalari, fransuz parfyumeriyasi, Molecular Force qoʻshimchalari va ustoz koʻmagida onlayn biznes.',
      primaryCta: 'Xaridni boshlash',
      secondaryCta: 'FABERLIC bilan biznes',
      trust1Title: 'Novaftem-O2 majmuasi',
      trust1Desc: 'Terining chuqur qatlamlariga kislorod yetkazib beradi',
      trust2Title: '40+ mamlakat',
      trust2Desc: 'Oʻz ilmiy markaziga ega xalqaro brend',
      trust3Title: '20–26% chegirma',
      trust3Desc: 'Roʻyxatdan oʻtgan mijozlar uchun chegirma va sovgʻalar',
      trust4Title: 'Shaxsiy ustoz',
      trust4Desc: 'WhatsApp va Telegram orqali tezkor maslahat va buyurtma',
    },
    home: {
      featuredKicker: 'Tanlangan kolleksiya',
      featuredTitle: 'Katalog xitlari',
      featuredAll: 'Toʻliq katalogni koʻrish',
      storyKicker: 'Goʻzallik ilmi',
      storyTitle: 'Teringizning kislorodli nafasi va kundalik sifatli parvarish',
      storyText:
        '1997-yildan beri FABERLIC laboratoriyalari ilmiy kashfiyotlar va fransuz parfyumeriya maktabini birlashtiradi.',
      storyCta: 'Kompaniya tarixi',
      businessKicker: 'Onlayn hamkorlik',
      businessTitle: 'Dunyoning istalgan nuqtasidan FABERLIC bilan daromad oling',
      businessText: 'Bepul roʻyxatdan oʻtish 20% chegirma va tayyor oʻquv tizimini ochadi.',
      businessCta: 'Shartlarni koʻrish va roʻyxatdan oʻtish',
    },
    categories: {
      all: 'Barcha toifalar',
      skincare: 'Teri parvarishi',
      cosmetics: 'Kosmetika',
      perfumery: 'Parfyumeriya',
      supplements: 'BFQlar',
      clothing: 'Kiyimlar',
      accessories: 'Aksessuarlar',
      home: 'Uy mahsulotlari',
    },
    catalog: {
      title: 'FABERLIC mahsulotlar katalogi',
      subtitle: 'Savat orqali yoki WhatsApp tugmasi bilan bir zumda buyurtma bering.',
      searchPlaceholder: 'Nomi, seriyasi yoki artikuli boʻyicha qidirish...',
      sortLabel: 'Saralash',
      sortFeatured: 'Tavsiya etilgan',
      sortPriceAsc: 'Arzondan qimmatga',
      sortPriceDesc: 'Qimmatdan arzonga',
      articlePrefix: 'Art.',
      currency: 'som',
      inStock: 'Mavjud',
      outOfStock: 'Mavjud emas',
      addToCart: 'Savatga',
      added: 'Savatda',
      orderWhatsapp: 'WhatsApp orqali buyurtma',
      details: 'Batafsil',
      emptyTitle: 'Soʻrovingiz boʻyicha mahsulot topilmadi',
      emptyDesc: 'Qidiruv soʻzini oʻzgartiring yoki toifani tozalang.',
      resetFilters: 'Filtrlarni tozalash',
      volumeLabel: 'Hajm / format',
      seriesLabel: 'Seriya',
      quantityLabel: 'Miqdori',
    },
    about: {
      kicker: 'FABERLIC haqida',
      title: 'Kislorodli parvarish innovatsiyalari va xalqaro miqyos',
      lead: '1997-yilda tashkil etilgan FABERLIC — kislorodli kosmetika boʻyicha yetakchi brend.',
      timelineTitle: 'Rivojlanish bosqichlari',
      milestones: [
        { year: '1997', title: 'Tashkil etilishi', desc: 'Ilmiy kosmetika kompaniyasiga asos solindi.' },
        { year: '1998', title: 'Aquaftem® patenti', desc: 'Kislorod tashuvchi noyob emulsiya patentlandi.' },
        { year: '2001', title: 'Xalqaro FABERLIC', desc: 'Xalqaro bozorga chiqish va ilmiy markaz.' },
        { year: 'Bugun', title: 'Yagona ekotizim', desc: 'Novaftem-O2, Molecular Force va uy parvarishi.' },
      ],
      scaleTitle: 'Miqyos va sifat',
      scaleStats: [
        { value: '1997', label: 'Tashkil topgan yil' },
        { value: '40+', label: 'Mamlakatlar' },
        { value: '30+', label: 'Ilmiy patentlar' },
        { value: '20–26%', label: 'Mijozlar uchun chegirma' },
      ],
      advantagesTitle: 'Nega FABERLIC',
      advantages: [
        { title: 'Oʻz ilmiy markazi', desc: 'Har bir formula laboratoriyada sinovdan oʻtkaziladi.' },
        { title: 'Fransuz parfyumeriyasi', desc: 'Jahon parfyumerlari yaratgan iforlar.' },
        { title: 'Qulay yetkazib berish', desc: 'Barcha yirik shaharlarda topshirish punktlari.' },
      ],
    },
    business: {
      kicker: 'FABERLIC bilan biznes',
      title: 'Goʻzallik sohasidagi onlayn biznesingiz',
      lead: 'Bepul roʻyxatdan oʻting, 20–26% chegirma oling va daromad toping.',
      benefitsTitle: 'Afzalliklar',
      benefits: [
        { title: 'Bepul roʻyxatdan oʻtish', desc: 'Sarmoyasiz darhol 20% chegirma.' },
        { title: 'Boshlangʻich dastur', desc: 'Ilk kataloglarda sovgʻalar toʻplami.' },
        { title: 'Shaffof reja', desc: '26% gacha chegirma va bonuslar.' },
        { title: 'Ustoz koʻmagi', desc: 'WhatsApp va Telegram orqali oʻrgatish.' },
      ],
      stepsTitle: 'Qanday boshlash kerak',
      steps: [
        { num: '01', title: 'Ariza yuboring', desc: 'Shaklni toʻldiring — kabinet ochiladi.' },
        { num: '02', title: 'Oʻqishdan oʻting', desc: 'Onlayn savdo boʻyicha qoʻllanmalar oling.' },
        { num: '03', title: 'Daromadni oshiring', desc: 'Mahsulot tavsiya qilib, jamoa tuzing.' },
      ],
      formTitle: 'Yangi maslahatchini roʻyxatdan oʻtkazish',
      formSubtitle: 'Maʼlumotlaringizni qoldiring — ustoz siz bilan bogʻlanadi.',
      fullName: 'Ism va familiya',
      phone: 'Telefon (WhatsApp / Telegram)',
      email: 'Email (ixtiyoriy)',
      city: 'Shahar',
      country: 'Mamlakat',
      comment: 'Savol yoki maqsadingiz',
      submitBtn: 'Roʻyxatdan oʻtishga ariza yuborish',
      submitting: 'Yuborilmoqda...',
      successTitle: 'Ariza qabul qilindi',
      successDesc: 'Rahmat! Ustoz tez orada siz bilan bogʻlanadi.',
      whatsappConsult: 'WhatsAppda yozish',
    },
    reviews: {
      kicker: 'Haqiqiy taassurotlar',
      title: 'Mijozlar sharhlari',
      lead: 'Bu yerda faqat haqiqiy xaridorlar qoldirgan sharhlar chop etiladi.',
      emptyTitle: 'Hozircha sharhlar yoʻq',
      emptyDesc: 'Biz soxta sharhlar yozmaymiz. Birinchi boʻlib oʻz fikringizni qoldiring.',
      formTitle: 'Sharh qoldirish',
      authorName: 'Ismingiz',
      city: 'Shahar',
      productTitle: 'Mahsulot nomi',
      rating: 'Baho',
      text: 'Sharhingiz',
      submitBtn: 'Chop etish',
      successMsg: 'Rahmat! Sharhingiz saqlandi.',
    },
    faq: {
      kicker: 'Savollar va javoblar',
      title: 'Koʻp soʻraladigan savollar',
      lead: 'Buyurtma, yetkazib berish va hamkorlik haqida.',
      items: [
        { q: 'Qanday buyurtma berish mumkin?', a: 'Savat yoki +996 555 207 292 WhatsApp raqami orqali.' },
        { q: '20–26% chegirmani qanday olish mumkin?', a: 'Biznes sahifasida bepul roʻyxatdan oʻting.' },
        { q: 'Sotish majburiymi?', a: 'Yoʻq, faqat oʻzingiz uchun chegirma bilan xarid qilishingiz mumkin.' },
      ],
    },
    contacts: {
      kicker: 'Aloqa',
      title: 'Aloqa va onlayn maslahat',
      lead: 'Mahsulot tanlash va biznes boshlashda yordam beramiz.',
      whatsappTitle: 'WhatsApp maslahat',
      whatsappDesc: 'Tezkor buyurtma va maslahat: +996 555 207 292.',
      whatsappBtn: 'WhatsAppda yozish',
      instagramTitle: 'Instagram',
      instagramDesc: 'Yangiliklar va mahsulot sharhlari.',
      instagramBtn: '@zaina_bekova sahifasi',
      telegramTitle: 'Telegram chat-bot',
      telegramDescConnected: 'Maslahat va katalog uchun Telegram-bot ulangan.',
      telegramDescPending: 'Telegram Bot API Admin-panelda sozlanadi.',
      telegramBtnConnected: 'Telegram-botni ochish',
      telegramBtnSetup: 'Bot API sozlash',
      formTitle: 'Qayta aloqa shakli',
      nameLabel: 'Ismingiz',
      phoneLabel: 'Telefon',
      topicLabel: 'Mavzu',
      messageLabel: 'Xabaringiz',
      sendBtn: 'Yuborish',
      sentSuccess: 'Xabaringiz yuborildi!',
      topics: ['Mahsulot tanlash', 'Buyurtma berish', '20% chegirma', 'Biznes hamkorlik'],
      mapTitle: 'Xaritadagi manzilimiz',
      addressValue: 'г. Бишкек, 7 мкр, дом 53 Б',
      openMapBtn: 'Google Xaritalarda ochish',
    },
    cart: {
      title: 'Savatingiz',
      empty: 'Savat boʻsh',
      emptyHint: 'Mahsulot tanlash uchun katalogga oʻting.',
      subtotal: 'Jami summa',
      checkoutTitle: 'Buyurtmani rasmiylashtirish',
      customerName: 'Ism va familiya',
      phone: 'Telefon (WhatsApp)',
      city: 'Shahar',
      address: 'Manzil yoki topshirish punkti',
      deliveryMethod: 'Olish usuli',
      pickup: 'FABERLIC topshirish punkti',
      courier: 'Kuryer orqali',
      comment: 'Izoh',
      submitOrder: 'Buyurtmani tasdiqlash',
      orderViaWhatsapp: 'WhatsApp orqali rasmiylashtirish',
      orderSuccessTitle: 'Buyurtma qabul qilindi',
      orderSuccessNumber: 'Buyurtma raqami:',
      remove: 'Oʻchirish',
    },
    consultModal: {
      title: 'FABERLIC onlayn maslahat',
      subtitle: 'Qulay aloqa kanalini tanlang.',
      telegramNotReadyTitle: 'Telegram-bot hali ulanmagan',
      telegramNotReadyDesc: 'Admin-panelda Bot API tokenini kiriting.',
      openAdminTelegram: 'Sozlashga oʻtish',
    },
    aiChat: {
      buttonLabel: 'AI-maslahatchi',
      title: 'FABERLIC AI-maslahatchisi',
      subtitle: 'Mahsulot tanlash va hamkorlik yordamchisi',
      welcome:
        'Assalomu alaykum! Men FABERLIC virtual maslahatchisiman. Katalogdagi mahsulotlar, narxlar, 20–26% chegirma va yetkazib berish boʻyicha yordam beraman.',
      placeholder: 'Mahsulotlar, narxlar yoki manzil haqida soʻrang...',
      send: 'Yuborish',
      thinking: 'Javob yozilmoqda...',
      clear: 'Tozalash',
      whatsappHandoff: 'WhatsAppga oʻtish',
      prompts: [
        'Global Oxygen parvarishini tanlab ber',
        'Katalogda qanday atirlar bor?',
        '20–26% chegirmani qanday olish mumkin?',
        'Bishkekdagi manzilingiz qayerda?',
      ],
    },
    flipbook: {
      kicker: 'FABERLIC raqamli jurnali',
      title: 'Katalogni varaqlab koʻring va 5 tildagi rasmiy havolalarni oching',
      subtitle:
        'Sahifalarni jurnal kabi varaqlang, mahsulotlarni savatga qoʻshing yoki kerakli tildagi rasmiy onlayn-katalogga oʻting.',
      prevPage: 'Orqaga',
      nextPage: 'Keyingi sahifa',
      pageLabel: 'Sahifa',
      coverStart: 'Katalogni varaqlashni boshlash',
      contentsTitle: 'Katalog mundarijasi',
      openOfficial: 'Rasmiy katalogni ochish',
      allLangsHeading: 'Barcha tillardagi rasmiy kataloglar:',
      editionLabel: 'Hududiy katalog versiyasi',
      backTitle: '20–26% chegirma va barcha til havolalari',
      backSubtitle:
        'Shu yerdan buyurtma bering yoki tanlangan mamlakatning rasmiy FABERLIC onlayn-katalogini oching.',
      productsCountLabel: 'mahsulot',
      quickJumpToGrid: 'Barcha mahsulotlarga oʻtish',
    },
    footer: {
      rights: 'Mustaqil FABERLIC vakolatxonasi. Barcha huquqlar himoyalangan.',
      navigation: 'Boʻlimlar',
      connect: 'Aloqa kanallari',
      disclaimer: 'Narxlar qirgʻiz somida (сом) koʻrsatilgan.',
    },
  },
};
