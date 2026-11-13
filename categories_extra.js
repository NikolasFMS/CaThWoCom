// Extra 60 faces (+10 per die -> 30 faces per die, 180 total themes)
// Preserves all 120 classic themes and expands the 6 D20 dice with:
// - Home, seasonal clothing & shopping (home_life)
// - Emotions, traits, actions & associations (emotions_actions)
// - Modern trends, social media, memes & geek culture (trends_geek)
// - Family & kid-friendly simple topics (family_kids)

export const CLASSIC_CATEGORY_TAGS = {
  // Die 1
  cook_dishes: ['family_kids'],
  fruits_veggies: ['family_kids'],
  sweets_brands: ['family_kids'],
  drinks_brands: ['family_kids'],
  grocery_food: ['home_life'],
  restaurants_cafes: ['home_life'],
  fast_food: ['trends_geek', 'family_kids'],
  baking_bread: ['home_life', 'family_kids'],
  dairy_cheese: ['home_life'],
  breakfast_food: ['home_life', 'family_kids'],
  kitchen_utensils: ['home_life'],
  // Die 2
  auto_parts_brands: ['trends_geek'],
  electronics_brands: ['home_life'],
  tools_hardware: ['home_life'],
  gadgets_apps: ['trends_geek'],
  software_internet: ['trends_geek'],
  smart_home: ['home_life', 'trends_geek'],
  future_inventions: ['trends_geek'],
  // Die 3
  animals: ['family_kids'],
  plants: ['family_kids'],
  water_bodies: ['family_kids'],
  birds_world: ['family_kids'],
  insects_bugs: ['family_kids'],
  flowers_flora: ['home_life', 'family_kids'],
  weather_phenomena: ['family_kids'],
  fossils_prehistoric: ['family_kids'],
  pets_domestic: ['family_kids', 'home_life'],
  constellations_stars: ['emotions_actions'],
  // Die 4
  cities: ['family_kids'],
  countries: ['family_kids'],
  professions: ['family_kids'],
  city_places: ['home_life'],
  currencies_money: ['home_life'],
  social_roles: ['family_kids', 'emotions_actions'],
  // Die 5
  toys_games: ['family_kids'],
  sports: ['family_kids'],
  clothes_designers: ['home_life'],
  accessories_items: ['home_life'],
  music_instruments_artists: ['family_kids'],
  hobbies_crafts: ['home_life', 'emotions_actions'],
  board_card_games: ['family_kids', 'trends_geek'],
  footwear_shoes: ['home_life'],
  headwear_hats: ['home_life'],
  bag_luggage: ['home_life'],
  outdoor_activities: ['family_kids'],
  // Die 6
  movies_tv_actors: ['trends_geek', 'family_kids'],
  books_authors: ['family_kids'],
  fairytales_heroes: ['family_kids'],
  cartoons_series: ['family_kids'],
  video_games_heroes: ['trends_geek', 'family_kids'],
  celebrations_customs: ['family_kids', 'home_life'],
  superheroes_comics: ['trends_geek', 'family_kids'],
  sci_fi_fantasy: ['trends_geek'],
  comedy_humor: ['emotions_actions', 'family_kids']
};

export const EXTRA_CATEGORIES_RU = [
  // DIE 1 (+10 -> 30 faces)
  {
    id: 'fridge_contents',
    name: 'Что лежит в холодильнике',
    shortName: 'В холодильнике',
    iconType: 'snowflake',
    officialDieIndex: 1,
    isNew: true,
    tags: ['home_life', 'family_kids'],
    desc: 'Продукты, соусы, напитки, заготовки и готовая еда, которые обычно держат на полках холодильника.',
    acceptHint: 'Подойдёт всё съедобное, что обычно хранят в холодильнике или морозилке.',
    examples: ['Борщ', 'Брынза', 'Бекон', 'Брокколи', 'Бутерброд']
  },
  {
    id: 'furniture_interior',
    name: 'Мебель и интерьер комнаты',
    shortName: 'Мебель и интерьер',
    iconType: 'sofa',
    officialDieIndex: 1,
    isNew: true,
    tags: ['home_life'],
    desc: 'Предметы обстановки, шкафы, столы, светильники, ковры, шторы и уютный декор дома.',
    acceptHint: 'Любая мебель, светильники и элементы домашнего интерьера.',
    examples: ['Буфет', 'Бра', 'Банкетка', 'Барная стойка', 'Бюро']
  },
  {
    id: 'cleaning_chores',
    name: 'Уборка, стирка и бытовые мелочи',
    shortName: 'Уборка и порядок',
    iconType: 'sparkles',
    officialDieIndex: 1,
    isNew: true,
    tags: ['home_life'],
    desc: 'Швабры, губки, порошки, прищепки, корзины, ведра и всё для чистоты в доме.',
    acceptHint: 'Приспособления, бытовая химия и предметы для уборки или стирки.',
    examples: ['Бахилы', 'Белизна', 'Бумажные полотенца', 'Бак для белья', 'Бытовая химия']
  },
  {
    id: 'garden_dacha',
    name: 'Дача, сад и огород',
    shortName: 'Дача и огород',
    iconType: 'sprout',
    officialDieIndex: 1,
    isNew: true,
    tags: ['home_life', 'family_kids'],
    desc: 'Грядки, теплицы, лейки, рассада, садовый инвентарь, баня и беседка на участке.',
    acceptHint: 'Предметы дачного быта, садовые постройки, инструменты и урожай.',
    examples: ['Беседка', 'Бочка', 'Баня', 'Ботва', 'Борона']
  },
  {
    id: 'supermarket_aisles',
    name: 'Супермаркет, касса и покупки',
    shortName: 'Магазин и покупки',
    iconType: 'shopping-bag',
    officialDieIndex: 1,
    isNew: true,
    tags: ['home_life'],
    desc: 'Тележки, чеки, отделы магазина, скидки, ценники, пакеты и всё вокруг шопинга.',
    acceptHint: 'Термины, отделы и предметы, связанные с походами в магазин.',
    examples: ['Бутик', 'Бумажный пакет', 'Бонусная карта', 'Булочный отдел', 'Бейдж кассира']
  },
  {
    id: 'bathroom_care',
    name: 'Ванная комната и гигиена',
    shortName: 'Ванная и уход',
    iconType: 'bath',
    officialDieIndex: 1,
    isNew: true,
    tags: ['home_life'],
    desc: 'Мыло, шампуни, зубные щётки, полотенца, мочалки, кремы и предметы личной гигиены.',
    acceptHint: 'Средства ухода, сантехника и вещи, которые лежат в ванной.',
    examples: ['Бритва', 'Бальзам', 'Бомбочка для ванны', 'Бигуди', 'Банное полотенце']
  },
  {
    id: 'kitchen_pantry',
    name: 'Кладовая, банки и крупы',
    shortName: 'Кладовая и запасы',
    iconType: 'shopping-basket',
    officialDieIndex: 1,
    isNew: true,
    tags: ['home_life'],
    desc: 'Крупы, макароны, варенье, консервы, мёд, банки, мука и сухие запасы на кухне.',
    acceptHint: 'Долгохранящиеся продукты, консервация и сухие ингредиенты.',
    examples: ['Булгур', 'Бобы', 'Банка мёда', 'Бадьян', 'Брусничный джем']
  },
  {
    id: 'festive_table',
    name: 'Праздничный стол и угощения',
    shortName: 'Праздничный стол',
    iconType: 'cake',
    officialDieIndex: 1,
    isNew: true,
    tags: ['family_kids', 'home_life'],
    desc: 'Скатерть, свечи, бокалы, салфетки, красивые блюда и всё для приёма гостей.',
    acceptHint: 'Сервировка, праздничная еда и атрибуты домашнего застолья.',
    examples: ['Бокал', 'Блюдо', 'Бумажная салфетка', 'Банкет', 'Бенто-торт']
  },
  {
    id: 'pocket_everyday',
    name: 'Вещи в кармане и рюкзаке',
    shortName: 'В кармане и сумке',
    iconType: 'key',
    officialDieIndex: 1,
    isNew: true,
    tags: ['home_life', 'family_kids'],
    desc: 'Ключи, кошелёк, наушники, проездной, жвачка и мелочи, которые носят каждый день.',
    acceptHint: 'Небольшие предметы, которые легко помещаются в карман или повседневную сумку.',
    examples: ['Брелок', 'Бумажник', 'Билет', 'Блокнот', 'Бальзам для губ']
  },
  {
    id: 'morning_routine',
    name: 'Утро дома и сборы по делам',
    shortName: 'Утро и сборы',
    iconType: 'alarm-clock',
    officialDieIndex: 1,
    isNew: true,
    tags: ['home_life', 'family_kids'],
    desc: 'Будильник, тапочки, зарядка, завтрак, зеркало и первые дела после пробуждения.',
    acceptHint: 'Предметы и действия, с которых начинается утро человека.',
    examples: ['Будильник', 'Бодрость', 'Блинчики', 'Быстрый душ', 'Бодрящий кофе']
  },

  // DIE 2 (+10 -> 30 faces)
  {
    id: 'social_media_blogs',
    name: 'Соцсети, блоги и мессенджеры',
    shortName: 'Соцсети и чаты',
    iconType: 'message-circle',
    officialDieIndex: 2,
    isNew: true,
    tags: ['trends_geek'],
    desc: 'Сторис, лайки, каналы, стикеры, репосты, подписки и общение в интернете.',
    acceptHint: 'Соцсети, функции мессенджеров и термины онлайн-общения.',
    examples: ['Блогер', 'Бан', 'Бот', 'Бэкстейдж', 'Био профиля']
  },
  {
    id: 'memes_slang',
    name: 'Мемы, тренды и сленг сети',
    shortName: 'Мемы и сленг',
    iconType: 'laugh',
    officialDieIndex: 2,
    isNew: true,
    tags: ['trends_geek'],
    desc: 'Вирусные шутки, молодёжный сленг, популярные мемы, гифки и тренды.',
    acceptHint: 'Известные мемы, сетевой сленг и популярные вирусные выражения.',
    examples: ['База', 'Буст', 'Бро', 'Байт', 'Бумер']
  },
  {
    id: 'streaming_podcasts',
    name: 'Стриминг, YouTube и подкасты',
    shortName: 'Стримы и подкасты',
    iconType: 'radio',
    officialDieIndex: 2,
    isNew: true,
    tags: ['trends_geek'],
    desc: 'Прямые эфиры, донаты, микрофоны, видеоролики, подкасты и каналы.',
    acceptHint: 'Форматы видеоконтента, аудиошоу, площадки и термины стримеров.',
    examples: ['Бит', 'Баннер', 'Бэкграунд', 'Буферизация', 'Блог-шоу']
  },
  {
    id: 'ai_cyber_world',
    name: 'Нейросети и цифровой мир',
    shortName: 'Нейросети и IT',
    iconType: 'brain',
    officialDieIndex: 2,
    isNew: true,
    tags: ['trends_geek'],
    desc: 'Искусственный интеллект, промпты, генерация картинок, облако, алгоритмы и пароли.',
    acceptHint: 'Понятия из мира нейросетей, автоматизации и современных IT.',
    examples: ['Бот', 'База данных', 'Биометрия', 'Бэкап', 'Блокчейн']
  },
  {
    id: 'garage_workshop',
    name: 'Гараж, мастерская и автоуход',
    shortName: 'Гараж и мастерская',
    iconType: 'wrench',
    officialDieIndex: 2,
    isNew: true,
    tags: ['home_life'],
    desc: 'Домкрат, канистры, трос, тиски, гайки, антифриз и ремонт своими руками.',
    acceptHint: 'Всё, что лежит в гараже, багажнике или домашней мастерской.',
    examples: ['Балонник', 'Болгарка', 'Буксир', 'Брызговик', 'Бак']
  },
  {
    id: 'public_transport_city',
    name: 'Городской транспорт и дорога',
    shortName: 'Дороги и проезд',
    iconType: 'map-pin',
    officialDieIndex: 2,
    isNew: true,
    tags: ['home_life', 'family_kids'],
    desc: 'Остановки, светофоры, турникеты, тротуары, билеты, такси и дорожные знаки.',
    acceptHint: 'Объекты городской дороги, остановки, проездные и правила движения.',
    examples: ['Билет', 'Бордюр', 'Бензоколонка', 'Бульвар', 'Будка охраны']
  },
  {
    id: 'smart_watches_wearables',
    name: 'Умные часы, наушники и VR',
    shortName: 'Умные гаджеты',
    iconType: 'watch',
    officialDieIndex: 2,
    isNew: true,
    tags: ['trends_geek'],
    desc: 'Фитнес-браслеты, беспроводные наушники, шлемы виртуальной реальности и трекеры.',
    acceptHint: 'Носимые электронные устройства и аксессуары к ним.',
    examples: ['Браслет', 'Блютуз', 'Батарейка', 'Блок зарядки', 'Беспроводные наушники']
  },
  {
    id: 'delivery_online_shop',
    name: 'Маркетплейсы и доставка заказов',
    shortName: 'Онлайн-заказы',
    iconType: 'truck',
    officialDieIndex: 2,
    isNew: true,
    tags: ['home_life', 'trends_geek'],
    desc: 'Курьеры, пункты выдачи, посылки, отзывы, трек-номера, коробки и акции.',
    acceptHint: 'Всё связанное с заказами в сети, упаковкой и курьерской доставкой.',
    examples: ['Бланк заказа', 'Бирка', 'Бонусные баллы', 'Быстрая доставка', 'Бандероль']
  },
  {
    id: 'sound_acoustics',
    name: 'Звуки, голоса и шумы вокруг',
    shortName: 'Звуки и шумы',
    iconType: 'volume-2',
    officialDieIndex: 2,
    isNew: true,
    tags: ['emotions_actions'],
    desc: 'Звон, шёпот, гром, скрип, эхо, гул, лай и любые звуковые явления.',
    acceptHint: 'Названия звуков, шумов, голосов или звуковых эффектов.',
    examples: ['Бас', 'Бормотание', 'Бой часов', 'Бряцание', 'Бурление']
  },
  {
    id: 'school_tech_study',
    name: 'Школьная техника и онлайн-учёба',
    shortName: 'Учёба и гаджеты',
    iconType: 'graduation-cap',
    officialDieIndex: 2,
    isNew: true,
    tags: ['family_kids'],
    desc: 'Калькулятор, презентации, принтер, электронный дневник, флешка и проектор.',
    acceptHint: 'Приборы и программы, помогающие учиться в школе или дома.',
    examples: ['Браузер', 'Блокнот', 'Букварь онлайн', 'Бланк теста', 'Библиотека файлов']
  },

  // DIE 3 (+10 -> 30 faces)
  {
    id: 'farm_zoo_animals',
    name: 'Животные фермы и зоопарка',
    shortName: 'Ферма и зоопарк',
    iconType: 'paw-print',
    officialDieIndex: 3,
    isNew: true,
    tags: ['family_kids'],
    desc: 'Корова, лошадь, слон, жираф, панда, коза и знакомые с детства звери.',
    acceptHint: 'Сельскохозяйственные животные и популярные обитатели зоопарков.',
    examples: ['Баран', 'Бык', 'Буйвол', 'Бегемот', 'Бизон']
  },
  {
    id: 'seasons_weather_feel',
    name: 'Времена года и сезонные приметы',
    shortName: 'Времена года',
    iconType: 'sun',
    officialDieIndex: 3,
    isNew: true,
    tags: ['family_kids', 'home_life'],
    desc: 'Сугробы, листопад, капель, подснежники, жара, бабье лето и лужи.',
    acceptHint: 'Явления, приметы и ассоциации с весной, летом, осенью и зимой.',
    examples: ['Бабье лето', 'Бутон', 'Берёзовый сок', 'Буран зимой', 'Белые сугробы']
  },
  {
    id: 'park_walk_nature',
    name: 'Прогулка в парке и во дворе',
    shortName: 'Прогулка в парке',
    iconType: 'trees',
    officialDieIndex: 3,
    isNew: true,
    tags: ['family_kids'],
    desc: 'Скамейки, фонтаны, горки, утки у пруда, шишки, качели и аллеи.',
    acceptHint: 'Всё, что можно увидеть и встретить на прогулке по парку или двору.',
    examples: ['Беседка', 'Белочка', 'Батут', 'Бульвар', 'Бабочка']
  },
  {
    id: 'smells_scents_tastes',
    name: 'Запахи, ароматы и вкусы',
    shortName: 'Запахи и вкусы',
    iconType: 'wind',
    officialDieIndex: 3,
    isNew: true,
    tags: ['emotions_actions'],
    desc: 'Ваниль, хвоя, дым костра, свежесть после дождя, горчинка, сладость и специи.',
    acceptHint: 'Любые ароматы, оттенки вкуса и источники ярких запахов.',
    examples: ['Бергамот', 'Базилик', 'Благовония', 'Брусника', 'Букет роз']
  },
  {
    id: 'colors_shades',
    name: 'Цвета, краски и оттенки',
    shortName: 'Цвета и оттенки',
    iconType: 'palette',
    officialDieIndex: 3,
    isNew: true,
    tags: ['emotions_actions', 'family_kids'],
    desc: 'Основные цвета и красивые оттенки: бирюзовый, бордовый, бежевый, алый, индиго.',
    acceptHint: 'Названия цветов, оттенков и цветовых тонов.',
    examples: ['Белый', 'Бирюзовый', 'Бордовый', 'Бежевый', 'Бронзовый']
  },
  {
    id: 'baby_animals_cubs',
    name: 'Детёныши животных и малыши',
    shortName: 'Малыши-зверята',
    iconType: 'heart',
    officialDieIndex: 3,
    isNew: true,
    tags: ['family_kids'],
    desc: 'Котята, щенки, утята, бельчата, телята, птенцы и маленькие зверята.',
    acceptHint: 'Названия детёнышей любых зверей, птиц и морских животных.',
    examples: ['Бельчонок', 'Бобрёнок', 'Барашек', 'Бычок', 'Барсучонок']
  },
  {
    id: 'beach_seaside',
    name: 'Море, пляж и летние каникулы',
    shortName: 'Море и пляж',
    iconType: 'umbrella',
    officialDieIndex: 3,
    isNew: true,
    tags: ['family_kids', 'home_life'],
    desc: 'Ракушки, песочный замок, волны, панама, надувной круг, шезлонг и прибой.',
    acceptHint: 'Пляжные предметы, морские находки и отдых у воды.',
    examples: ['Буй', 'Брызги', 'Берег', 'Бунгало', 'Бинокль']
  },
  {
    id: 'night_sky_dreams',
    name: 'Ночь, луна и звёздный свет',
    shortName: 'Ночь и звёзды',
    iconType: 'moon',
    officialDieIndex: 3,
    isNew: true,
    tags: ['emotions_actions', 'family_kids'],
    desc: 'Месяц, светлячки, костёр, фонарик, тишина ночи, рассвет и Млечный Путь.',
    acceptHint: 'Всё, что ассоциируется с ночью, небом, темнотой или ночным светом.',
    examples: ['Большая Медведица', 'Болид', 'Белая ночь', 'Блик луны', 'Бездна']
  },
  {
    id: 'magic_forest_nature',
    name: 'Лесные тропинки и находки',
    shortName: 'Тайны леса',
    iconType: 'compass',
    officialDieIndex: 3,
    isNew: true,
    tags: ['family_kids'],
    desc: 'Жёлуди, шишки, мшистые пни, берлога, родник, тропа и голоса леса.',
    acceptHint: 'Лесные предметы, укрытия зверей, следы и природные находки.',
    examples: ['Берлога', 'Бобровая плотина', 'Береста', 'Бурелом', 'Боровик']
  },
  {
    id: 'textures_materials_touch',
    name: 'Что на ощупь: мягкое и твёрдое',
    shortName: 'На ощупь',
    iconType: 'layers',
    officialDieIndex: 3,
    isNew: true,
    tags: ['emotions_actions'],
    desc: 'Пушистое, гладкое, колючее, липкое, ледяное, шершавое — ощущения и фактуры.',
    acceptHint: 'Свойства поверхностей на ощупь и материалы с яркой фактурой.',
    examples: ['Бархатистый', 'Бугристый', 'Брусок', 'Бумажный', 'Блестящий']
  },

  // DIE 4 (+10 -> 30 faces)
  {
    id: 'emotions_feelings',
    name: 'Эмоции, чувства и настроение',
    shortName: 'Эмоции и чувства',
    iconType: 'smile',
    officialDieIndex: 4,
    isNew: true,
    tags: ['emotions_actions'],
    desc: 'Радость, восторг, грусть, удивление, азарт, нежность, смелость и тревога.',
    acceptHint: 'Любые человеческие чувства, эмоции и душевные состояния.',
    examples: ['Благодарность', 'Бодрость', 'Блаженство', 'Беспокойство', 'Безмятежность']
  },
  {
    id: 'traits_adjectives',
    name: 'Качества и свойства (прилагательные)',
    shortName: 'Качества и черты',
    iconType: 'sparkles',
    officialDieIndex: 4,
    isNew: true,
    tags: ['emotions_actions'],
    desc: 'Смелый, быстрый, добрый, яркий, хитрый, громкий, тёплый — любые характеристики.',
    acceptHint: 'Любые прилагательные, описывающие характер, вид или свойства.',
    examples: ['Быстрый', 'Благородный', 'Бесстрашный', 'Болтливый', 'Бережливый']
  },
  {
    id: 'actions_verbs',
    name: 'Действия и движения (глаголы)',
    shortName: 'Действия и глаголы',
    iconType: 'activity',
    officialDieIndex: 4,
    isNew: true,
    tags: ['emotions_actions'],
    desc: 'Бежать, прыгать, шептать, строить, спорить, смеяться — любые действия.',
    acceptHint: 'Глаголы и слова, обозначающие движение, занятие или поступок.',
    examples: ['Бегать', 'Бороться', 'Бросать', 'Болтать', 'Блестеть']
  },
  {
    id: 'school_backpack',
    name: 'Школа, уроки и пенал',
    shortName: 'Школа и пенал',
    iconType: 'book-marked',
    officialDieIndex: 4,
    isNew: true,
    tags: ['family_kids'],
    desc: 'Тетради, карандаши, ластик, перемена, школьная доска, портфель и оценки.',
    acceptHint: 'Канцелярия, учебники и всё, что связано со школьными буднями.',
    examples: ['Букварь', 'Блокнот', 'Бумага', 'Басня', 'Балл']
  },
  {
    id: 'family_home_cozy',
    name: 'Семейный уют и вечера дома',
    shortName: 'Семейный уют',
    iconType: 'home',
    officialDieIndex: 4,
    isNew: true,
    tags: ['home_life', 'family_kids'],
    desc: 'Плед, тёплый чай, семейный ужин, фотоальбом, настольные игры и разговоры.',
    acceptHint: 'Вещи и занятия, создающие ощущение уюта и семейного тепла.',
    examples: ['Беседа', 'Близкие', 'Благополучие', 'Бабушкины сказки', 'Братство']
  },
  {
    id: 'travel_vacation',
    name: 'Путешествия, отель и чемодан',
    shortName: 'Поездки и отпуск',
    iconType: 'compass',
    officialDieIndex: 4,
    isNew: true,
    tags: ['home_life', 'family_kids'],
    desc: 'Паспорт, карта, билеты, отель, экскурсии, магнитики и сборы в дорогу.',
    acceptHint: 'Документы, вещи в дорогу, сервисы и впечатления из поездок.',
    examples: ['Билет', 'Бронь отеля', 'Багаж', 'Бунгало', 'Бинокль']
  },
  {
    id: 'dreams_wishes_goals',
    name: 'Мечты, желания и большие цели',
    shortName: 'Мечты и цели',
    iconType: 'star',
    officialDieIndex: 4,
    isNew: true,
    tags: ['emotions_actions'],
    desc: 'Путешествие мечты, победа, вдохновение, открытие, удача и заветные желания.',
    acceptHint: 'То, о чём люди мечтают, к чему стремятся и что загадывают.',
    examples: ['Будущее', 'Баланс', 'Благополучие', 'Большая победа', 'Богатство']
  },
  {
    id: 'childhood_memories',
    name: 'Детство и дворовые воспоминания',
    shortName: 'Игры детства',
    iconType: 'smile-plus',
    officialDieIndex: 4,
    isNew: true,
    tags: ['family_kids', 'emotions_actions'],
    desc: 'Классики, шалаш из подушек, скакалка, санки, летние каникулы и мыльные пузыри.',
    acceptHint: 'Яркие символы, забавы и предметы из беззаботного детства.',
    examples: ['Батут', 'Бумажный самолётик', 'Бантик', 'Брызгалка', 'Босоногое лето']
  },
  {
    id: 'associations_opposites',
    name: 'Ассоциации, идеи и символы',
    shortName: 'Идеи и символы',
    iconType: 'zap',
    officialDieIndex: 4,
    isNew: true,
    tags: ['emotions_actions'],
    desc: 'Свобода, тайна, порядок, хаос, чудо, скорость, равновесие и абстрактные понятия.',
    acceptHint: 'Абстрактные слова, явления и любые яркие ассоциации с буквой.',
    examples: ['Бесконечность', 'Баланс', 'Блеск', 'Будни', 'Быстрота']
  },
  {
    id: 'party_celebration_vibe',
    name: 'Комплименты, тосты и похвала',
    shortName: 'Добрые слова',
    iconType: 'heart-handshake',
    officialDieIndex: 4,
    isNew: true,
    tags: ['emotions_actions', 'family_kids'],
    desc: 'Похвала, тёплые пожелания, признания, поздравления и слова поддержки.',
    acceptHint: 'Комплименты, добрые пожелания и восторженные слова.',
    examples: ['Браво', 'Безупречно', 'Благодарю', 'Блестяще', 'Богатырского здоровья']
  },

  // DIE 5 (+10 -> 30 faces)
  {
    id: 'winter_warm_clothes',
    name: 'Зимняя и тёплая одежда',
    shortName: 'Зимняя одежда',
    iconType: 'snowflake',
    officialDieIndex: 5,
    isNew: true,
    tags: ['home_life', 'family_kids'],
    desc: 'Пуховик, шарф, варежки, свитер, шапка-ушанка, термобельё и тёплые сапоги.',
    acceptHint: 'Любая одежда и обувь для холодной погоды и морозов.',
    examples: ['Балаклава', 'Ботинки', 'Ботфорты', 'Байковая рубашка', 'Болоньевая куртка']
  },
  {
    id: 'summer_beach_clothes',
    name: 'Летняя и пляжная одежда',
    shortName: 'Летняя одежда',
    iconType: 'sun',
    officialDieIndex: 5,
    isNew: true,
    tags: ['home_life', 'family_kids'],
    desc: 'Шорты, сарафан, панама, сланцы, футболка, купальник и очки от солнца.',
    acceptHint: 'Лёгкая одежда, летняя обувь и вещи для жары и пляжа.',
    examples: ['Бандана', 'Босоножки', 'Бейсболка', 'Блузка', 'Бриджи']
  },
  {
    id: 'homewear_pajamas',
    name: 'Домашняя одежда и пижамы',
    shortName: 'Для дома и сна',
    iconType: 'moon',
    officialDieIndex: 5,
    isNew: true,
    tags: ['home_life', 'family_kids'],
    desc: 'Халат, пижама, тапочки, мягкие носки, кигуруми и удобные худи.',
    acceptHint: 'Уютная одежда для сна, отдыха дома и выходных на диване.',
    examples: ['Байковая пижама', 'Банный халат', 'Боди', 'Брюки домашние', 'Балетки мягкие']
  },
  {
    id: 'gifts_surprises',
    name: 'Подарки, сюрпризы и упаковка',
    shortName: 'Подарки и сюрпризы',
    iconType: 'gift',
    officialDieIndex: 5,
    isNew: true,
    tags: ['family_kids', 'home_life'],
    desc: 'Ленты, коробки, открытки, букеты, сертификаты, шарики и приятные мелочи.',
    acceptHint: 'Идеи для подарков и всё, во что их красиво упаковывают.',
    examples: ['Бантик', 'Букет', 'Брелок', 'Блокнот', 'Бокс-сюрприз']
  },
  {
    id: 'kids_toys_plushies',
    name: 'Плюшевые игрушки и малышковое',
    shortName: 'Игрушки для малышей',
    iconType: 'baby',
    officialDieIndex: 5,
    isNew: true,
    tags: ['family_kids'],
    desc: 'Плюшевые мишки, кубики, погремушки, неваляшка, раскраски и мыльные пузыри.',
    acceptHint: 'Мягкие игрушки, простые детские игры и игрушки для малышей.',
    examples: ['Барби', 'Барабан', 'Буратино', 'Башенка из кубиков', 'Бегемотик плюшевый']
  },
  {
    id: 'creative_drawing',
    name: 'Рисование, лепка и поделки',
    shortName: 'Краски и поделки',
    iconType: 'brush',
    officialDieIndex: 5,
    isNew: true,
    tags: ['family_kids', 'emotions_actions'],
    desc: 'Краски, пластилин, фломастеры, цветная бумага, клей, наклейки и оригами.',
    acceptHint: 'Материалы и идеи для детского и взрослого творчества руками.',
    examples: ['Бумага', 'Блёстки', 'Батик', 'Бусины', 'Блокнот для рисования']
  },
  {
    id: 'cosmetics_perfume',
    name: 'Косметика, духи и бьюти',
    shortName: 'Косметика и духи',
    iconType: 'sparkles',
    officialDieIndex: 5,
    isNew: true,
    tags: ['home_life'],
    desc: 'Помада, тушь, парфюм, румяна, лак для ногтей, пудра и маски для лица.',
    acceptHint: 'Декоративная косметика, парфюмерия и бьюти-аксессуары.',
    examples: ['Блеск для губ', 'Бронзер', 'Бальзам', 'База под тени', 'Бьюти-блендер']
  },
  {
    id: 'party_games_fun',
    name: 'Игры для компании и вечеринок',
    shortName: 'Игры для компании',
    iconType: 'party-popper',
    officialDieIndex: 5,
    isNew: true,
    tags: ['family_kids', 'trends_geek'],
    desc: 'Крокодил, мафия, фанты, квизы, шарады, караоке и активные конкурсы.',
    acceptHint: 'Названия пати-игр, конкурсов и развлечений для шумной компании.',
    examples: ['Бункер', 'Блеф', 'Башня', 'Бинго', 'Битва умов']
  },
  {
    id: 'pet_care_accessories',
    name: 'Аксессуары и игрушки для питомцев',
    shortName: 'Для питомцев',
    iconType: 'bone',
    officialDieIndex: 5,
    isNew: true,
    tags: ['family_kids', 'home_life'],
    desc: 'Поводок, миска, когтеточка, мячик, ошейник, лакомства и переноска.',
    acceptHint: 'Вещи, корма и игрушки для собак, кошек и других домашних животных.',
    examples: ['Будка', 'Бирка на ошейник', 'Бокс-переноска', 'Бантик коту', 'Блошиный ошейник']
  },
  {
    id: 'morning_gym_active',
    name: 'Подвижные игры во дворе',
    shortName: 'Дворовые игры',
    iconType: 'target',
    officialDieIndex: 5,
    isNew: true,
    tags: ['family_kids', 'emotions_actions'],
    desc: 'Прятки, догонялки, скакалка, классики, вышибалы, мяч и эстафеты.',
    acceptHint: 'Активные уличные игры и спортивные забавы на свежем воздухе.',
    examples: ['Бадминтон', 'Бросок мяча', 'Бег наперегонки', 'Батут', 'Боулинг на траве']
  },

  // DIE 6 (+10 -> 30 faces)
  {
    id: 'anime_manga_cosplay',
    name: 'Аниме, манга и косплей',
    shortName: 'Аниме и косплей',
    iconType: 'wand-2',
    officialDieIndex: 6,
    isNew: true,
    tags: ['trends_geek'],
    desc: 'Культовые аниме-сериалы, манга, студии, герои, парики и фестивали косплея.',
    acceptHint: 'Названия аниме, манги, имена героев или термины аниме-культуры.',
    examples: ['Блич', 'Боруто', 'Берсерк', 'Бакуган', 'Бродячие псы']
  },
  {
    id: 'youtubers_creators',
    name: 'Блогеры, влоги и интернет-шоу',
    shortName: 'Блогеры и влоги',
    iconType: 'video',
    officialDieIndex: 6,
    isNew: true,
    tags: ['trends_geek'],
    desc: 'Популярные ведущие, влоги, обзоры, распаковки, челленджи и интервью.',
    acceptHint: 'Имена/ники блогеров, интернет-шоу и форматы роликов.',
    examples: ['Бустер', 'Братишкин', 'БэдКомедиан', 'Баттл', 'Бэкстейдж']
  },
  {
    id: 'kids_cartoons_magic',
    name: 'Любимые детские мультики',
    shortName: 'Детские мультики',
    iconType: 'film',
    officialDieIndex: 6,
    isNew: true,
    tags: ['family_kids'],
    desc: 'Смешарики, Фиксики, Три кота, Щенячий патруль, Тачки и добрые герои.',
    acceptHint: 'Детские мультфильмы и герои, которых знают и дети, и взрослые.',
    examples: ['Барбоскины', 'Буба', 'Бэмби', 'Базз Лайтер', 'Болек и Лёлек']
  },
  {
    id: 'fairy_forest_magic',
    name: 'Волшебство, чары и сказочные вещи',
    shortName: 'Магия и сказки',
    iconType: 'sparkles',
    officialDieIndex: 6,
    isNew: true,
    tags: ['family_kids'],
    desc: 'Волшебная палочка, зелья, сапоги-скороходы, драконы, феи и заклинания.',
    acceptHint: 'Волшебные предметы, чудеса, заклинания и сказочные атрибуты.',
    examples: ['Баба-Яга', 'Белоснежка', 'Блюдечко с яблочком', 'Белый единорог', 'Булат-меч']
  },
  {
    id: 'quotes_catchphrases',
    name: 'Крылатые фразы, пословицы и цитаты',
    shortName: 'Цитаты и фразы',
    iconType: 'scroll',
    officialDieIndex: 6,
    isNew: true,
    tags: ['trends_geek', 'emotions_actions'],
    desc: 'Поговорки, известные фразы из фильмов и мемов, афоризмы и точные цитаты.',
    acceptHint: 'Короткие известные цитаты, пословицы или фразы на заданную букву.',
    examples: ['Без труда', 'Береги руку', 'Будь готов', 'Быть добру', 'Белый шум']
  },
  {
    id: 'soundtracks_hits',
    name: 'Саундтреки, хиты и детские песенки',
    shortName: 'Хиты и саундтреки',
    iconType: 'music-2',
    officialDieIndex: 6,
    isNew: true,
    tags: ['trends_geek', 'family_kids'],
    desc: 'Мелодии из кино, песни из мультиков, заставки сериалов и вечные хиты.',
    acceptHint: 'Названия песен, саундтреков и известных детских песенок.',
    examples: ['Бременские музыканты', 'Белые розы', 'Батарейка', 'Барби гёрл', 'Бумер']
  },
  {
    id: 'mysteries_thrillers',
    name: 'Загадки, шифры и квест-комнаты',
    shortName: 'Загадки и квесты',
    iconType: 'search',
    officialDieIndex: 6,
    isNew: true,
    tags: ['trends_geek'],
    desc: 'Ребусы, тайники, кодовые замки, головоломки, лабиринты и поиски клада.',
    acceptHint: 'Всё для разгадывания тайн, головоломок и прохождения квестов.',
    examples: ['Блокнот сыщика', 'Брелок-ключ', 'Бункер-квест', 'Библиотека тайн', 'Бутылочное письмо']
  },
  {
    id: 'dreams_imagination',
    name: 'Сны, фантазии и воображение',
    shortName: 'Сны и фантазии',
    iconType: 'cloud',
    officialDieIndex: 6,
    isNew: true,
    tags: ['emotions_actions', 'family_kids'],
    desc: 'Полёты во сне, облачные замки, невероятные миры, чудеса и дневные грёзы.',
    acceptHint: 'Образы из снов, мечты и всё, что подсказывает воображение.',
    examples: ['Белые крылья', 'Башня в облаках', 'Безграничный мир', 'Блики сна', 'Блуждание по мирам']
  },
  {
    id: 'holiday_gifts_cards',
    name: 'День рождения и Новый год',
    shortName: 'Новый год и ДР',
    iconType: 'party-popper',
    officialDieIndex: 6,
    isNew: true,
    tags: ['family_kids', 'home_life'],
    desc: 'Торт со свечами, гирлянды, ёлка, хлопушки, подарки и загадывание желаний.',
    acceptHint: 'Атрибуты главных семейных праздников — Нового года и Дня рождения.',
    examples: ['Бенгальские огни', 'Бой курантов', 'Бумажная гирлянда', 'Бант на коробке', 'Букет']
  },
  {
    id: 'pop_icons_characters',
    name: 'Культовые герои, маскоты и образы',
    shortName: 'Культовые герои',
    iconType: 'crown',
    officialDieIndex: 6,
    isNew: true,
    tags: ['trends_geek'],
    desc: 'Узнаваемые персонажи кино, игр, брендов, комиксов и современной культуры.',
    acceptHint: 'Яркие персонажи и маскоты, которых легко угадать с первого слова.',
    examples: ['Бэтмен', 'Барби', 'Бэби Йода', 'Баузер', 'Базз Лайтер']
  },

  // EXTRA +12 BALANCED EXPANSION (2 per die -> 32 faces per die, 192 total)
  {
    id: 'picnic_outdoor_food',
    name: 'Пикник, мангал и еда на природе',
    shortName: 'Пикник и гриль',
    iconType: 'flame',
    officialDieIndex: 1,
    tags: ['home_life', 'family_kids'],
    desc: 'Шашлыки, сосиски на костре, бутерброды, термос, овощи на решётке и походная еда.',
    acceptHint: 'Блюда, напитки и закуски, которые удобно готовить или брать на пикник.',
    examples: ['Барбекю', 'Бутерброд', 'Брускетта', 'Берёзовый сок', 'Баклажаны на углях']
  },
  {
    id: 'crunchy_sour_spicy',
    name: 'Хрустящее, кислое и острое',
    shortName: 'По вкусу и хрусту',
    iconType: 'sparkles',
    officialDieIndex: 1,
    tags: ['family_kids', 'emotions_actions'],
    desc: 'Продукты и блюда с ярким вкусом или хрустом: сушки, ягоды, соленья, перец, тосты.',
    acceptHint: 'Любая еда, которая отчётливо хрустит, кислит или жжёт остротой.',
    examples: ['Баранка', 'Брусника', 'Барбарис', 'Багет', 'Брускетта']
  },
  {
    id: 'global_brands_logos',
    name: 'Мировые бренды и логотипы',
    shortName: 'Мировые бренды',
    iconType: 'star',
    officialDieIndex: 2,
    tags: ['trends_geek', 'home_life'],
    desc: 'Известные компании, торговые марки и логотипы из любой сферы жизни.',
    acceptHint: 'Названия любых популярных брендов, сетей, корпораций и марок.',
    examples: ['BMW', 'Bosch', 'Barbie', 'Burger King', 'Boeing']
  },
  {
    id: 'office_workplace',
    name: 'Офис, работа и деловая жизнь',
    shortName: 'Офис и работа',
    iconType: 'briefcase',
    officialDieIndex: 2,
    tags: ['home_life', 'trends_geek'],
    desc: 'Переговорки, бейджи, отчёты, кофе-брейки, принтер, дедлайны и рабочие будни.',
    acceptHint: 'Офисные предметы, документы, должности и рабочие процессы.',
    examples: ['Бейдж', 'Бланк', 'Блокнот', 'Брифинг', 'Бизнес-ланч']
  },
  {
    id: 'flying_glowing_things',
    name: 'То, что летает или светится',
    shortName: 'Летает и светится',
    iconType: 'sparkles',
    officialDieIndex: 3,
    tags: ['family_kids', 'emotions_actions'],
    desc: 'Птицы, ракеты, светлячки, маяки, фонари, кометы, воздушные шары и искры.',
    acceptHint: 'Любые живые существа, явления или предметы, способные летать или светиться.',
    examples: ['Бабочка', 'Бумеранг', 'Болид', 'Бенгальский огонь', 'Беспилотник']
  },
  {
    id: 'body_appearance',
    name: 'Части тела и внешность',
    shortName: 'Тело и внешность',
    iconType: 'smile',
    officialDieIndex: 3,
    tags: ['family_kids', 'emotions_actions'],
    desc: 'Руки, ноги, волосы, глаза, улыбка, родинка, осанка и детали внешности человека.',
    acceptHint: 'Части тела, черты лица и внешние особенности без сложной медицины.',
    examples: ['Бровь', 'Борода', 'Бицепс', 'Бок', 'Бакенбарды']
  },
  {
    id: 'human_first_names',
    name: 'Имена людей (мужские и женские)',
    shortName: 'Имена людей',
    iconType: 'users',
    officialDieIndex: 4,
    tags: ['family_kids', 'emotions_actions'],
    desc: 'Обычные и редкие мужские и женские личные имена разных стран и культур.',
    acceptHint: 'Любые личные имена людей (полные или общепринятые краткие формы).',
    examples: ['Борис', 'Богдан', 'Белла', 'Бронислав', 'Барбара']
  },
  {
    id: 'architecture_building_parts',
    name: 'Архитектура и элементы зданий',
    shortName: 'Детали зданий',
    iconType: 'landmark',
    officialDieIndex: 4,
    tags: ['home_life'],
    desc: 'Крыши, колонны, подъезды, балконы, арки, лифты, чердаки и детали постройки.',
    acceptHint: 'Конструкции, фасады, части домов и архитектурные элементы.',
    examples: ['Балкон', 'Башня', 'Балка', 'Брусчатка', 'Бельэтаж']
  },
  {
    id: 'things_easy_to_lose',
    name: 'То, что легко потерять или забыть',
    shortName: 'Легко потерять',
    iconType: 'key',
    officialDieIndex: 5,
    tags: ['home_life', 'emotions_actions'],
    desc: 'Ключи, зонтик, перчатка, проездной, пульт, зарядка, билет и мелкие вещи.',
    acceptHint: 'Небольшие предметы, которые люди чаще всего теряют или забывают дома.',
    examples: ['Билет', 'Брелок', 'Булавка', 'Бейдж', 'Браслет']
  },
  {
    id: 'round_geometric_shapes',
    name: 'Вещи по форме: круглые, острые, полосатые',
    shortName: 'Формы и узоры',
    iconType: 'target',
    officialDieIndex: 5,
    tags: ['family_kids', 'emotions_actions'],
    desc: 'Колесо, игла, зебра, арбуз, бублик, пирамида — предметы с яркой формой или узором.',
    acceptHint: 'Предметы и существа, которые явно круглые, острые или полосатые.',
    examples: ['Блин', 'Барабан', 'Бумеранг', 'Бублик', 'Бильярдный шар']
  },
  {
    id: 'mysticism_superstitions',
    name: 'Мистика, приметы и загадочное',
    shortName: 'Мистика и приметы',
    iconType: 'moon',
    officialDieIndex: 6,
    tags: ['trends_geek', 'emotions_actions'],
    desc: 'Гороскопы, талисманы, чёрный кот, гадания, призраки, приметы и мистические образы.',
    acceptHint: 'Народные приметы, обереги, сверхъестественные существа и загадки.',
    examples: ['Барабашка', 'Бубновая дама', 'Блуждающий огонёк', 'Бездна', 'Благовония']
  },
  {
    id: 'late_excuses_annoyances',
    name: 'Причины опоздать и мелкие раздражители',
    shortName: 'Отмазки и досады',
    iconType: 'alarm-clock',
    officialDieIndex: 6,
    tags: ['emotions_actions', 'trends_geek'],
    desc: 'Пробки, севшая батарея, сосед с дрелью, пролитый кофе, зависший сайт и отмазки.',
    acceptHint: 'Смешные и жизненные причины опоздания или бытовые раздражители.',
    examples: ['Будильник', 'Битый пиксель', 'Буря', 'Баг', 'Багаж задержали']
  }
];

export const EXTRA_CATEGORIES_EN = {
  // DIE 1
  fridge_contents: {
    name: 'Inside the Fridge',
    shortName: 'In the Fridge',
    desc: 'Foods, jars, leftovers, dairy, and drinks commonly stored in the refrigerator.',
    acceptHint: 'Anything edible typically kept chilled inside a fridge or freezer.',
    examples: ['Butter', 'Bacon', 'Broccoli', 'Blueberries', 'Bagel']
  },
  furniture_interior: {
    name: 'Furniture & Room Interior',
    shortName: 'Furniture & Decor',
    desc: 'Home furnishings, tables, cabinets, lamps, rugs, curtains, and cozy room decor.',
    acceptHint: 'Any furniture piece, lighting fixture, or interior room detail.',
    examples: ['Bed', 'Bookshelf', 'Bench', 'Beanbag', 'Blinds']
  },
  cleaning_chores: {
    name: 'Cleaning, Laundry & Household Chores',
    shortName: 'Cleaning & Chores',
    desc: 'Brooms, sponges, detergents, clothespins, hampers, and tidy-up essentials.',
    acceptHint: 'Household cleaning supplies, laundry tools, and tidy-home items.',
    examples: ['Broom', 'Bucket', 'Bleach', 'Brush', 'Bin']
  },
  garden_dacha: {
    name: 'Garden, Backyard & Orchard',
    shortName: 'Garden & Yard',
    desc: 'Flowerbeds, greenhouses, watering cans, garden tools, gazebos, and backyard life.',
    acceptHint: 'Gardening gear, backyard structures, and homegrown harvest.',
    examples: ['Birdhouse', 'Bench', 'Bushes', 'Bulb', 'Barrow']
  },
  supermarket_aisles: {
    name: 'Supermarket, Checkout & Shopping',
    shortName: 'Shopping & Store',
    desc: 'Shopping carts, checkout counters, receipts, discounts, aisles, and tote bags.',
    acceptHint: 'Store departments, shopping tools, and grocery run terms.',
    examples: ['Basket', 'Barcode', 'Bag', 'Bakery aisle', 'Bargain']
  },
  bathroom_care: {
    name: 'Bathroom & Personal Care',
    shortName: 'Bathroom & Care',
    desc: 'Soap, shampoo, toothbrushes, towels, sponges, creams, and bathroom essentials.',
    acceptHint: 'Toiletries, bath fixtures, and everyday personal care items.',
    examples: ['Bathrobe', 'Brush', 'Bubble bath', 'Balm', 'Body wash']
  },
  kitchen_pantry: {
    name: 'Kitchen Pantry, Jars & Grains',
    shortName: 'Pantry & Jars',
    desc: 'Dry grains, pasta, honey, jams, canned goods, flour, and shelf staples.',
    acceptHint: 'Shelf-stable pantry food, canned jars, and dry cooking ingredients.',
    examples: ['Beans', 'Barley', 'Bay leaves', 'Baking soda', 'Brown sugar']
  },
  festive_table: {
    name: 'Party Table & Hosting Guests',
    shortName: 'Party Table',
    desc: 'Tablecloths, candles, glasses, napkins, platters, and treats for guests.',
    acceptHint: 'Table settings, party platters, and hosting essentials.',
    examples: ['Buffet', 'Bowl', 'Breadbasket', 'Birthday cake', 'Beverage tray']
  },
  pocket_everyday: {
    name: 'Everyday Pocket & Bag Items',
    shortName: 'Pocket Items',
    desc: 'Keys, wallet, earbuds, transit pass, gum, and small things carried every day.',
    acceptHint: 'Small everyday items that fit in a pocket, purse, or daypack.',
    examples: ['Badge', 'Bank card', 'Ballpoint pen', 'Band-aid', 'Backpack']
  },
  morning_routine: {
    name: 'Morning Routine & Getting Ready',
    shortName: 'Morning Routine',
    desc: 'Alarm clocks, slippers, stretching, breakfast, mirror, and early morning habits.',
    acceptHint: 'Objects and habits tied to waking up and getting ready for the day.',
    examples: ['Breakfast', 'Bathrobe', 'Brush', 'Bedhead', 'Bus stop']
  },

  // DIE 2
  social_media_blogs: {
    name: 'Social Media, Blogs & Chats',
    shortName: 'Social Media',
    desc: 'Stories, likes, feeds, stickers, reposts, channels, and online messaging.',
    acceptHint: 'Social platforms, chat features, and online creator terms.',
    examples: ['Bio', 'Bookmark', 'Broadcast', 'Block', 'Blog']
  },
  memes_slang: {
    name: 'Memes, Trends & Internet Slang',
    shortName: 'Memes & Slang',
    desc: 'Viral jokes, online slang, reactions, GIFs, challenges, and internet buzzwords.',
    acceptHint: 'Popular memes, modern slang words, and viral internet trends.',
    examples: ['Based', 'Binge', 'Boomer', 'Brainrot', 'Bruh']
  },
  streaming_podcasts: {
    name: 'Streaming, YouTube & Podcasts',
    shortName: 'Streams & Podcasts',
    desc: 'Livestreams, microphones, donations, clips, podcast episodes, and channels.',
    acceptHint: 'Video/audio streaming formats, creator gear, and live broadcast terms.',
    examples: ['Broadcast', 'Bitrate', 'Backlog', 'Buffering', 'Boom mic']
  },
  ai_cyber_world: {
    name: 'AI, Neural Nets & Digital World',
    shortName: 'AI & Digital',
    desc: 'Artificial intelligence, prompts, image generation, cloud data, and passwords.',
    acceptHint: 'Modern AI terms, cloud computing, and smart digital concepts.',
    examples: ['Bot', 'Binary', 'Bandwidth', 'Backup', 'Beta test']
  },
  garage_workshop: {
    name: 'Garage, Workshop & Car Care',
    shortName: 'Garage & Repair',
    desc: 'Car jacks, toolboxes, vises, motor oil, bolts, and DIY repair gear.',
    acceptHint: 'Tools, parts, and fluids kept in a garage or home workshop.',
    examples: ['Battery charger', 'Bolts', 'Bumper', 'Blowtorch', 'Brake fluid']
  },
  public_transport_city: {
    name: 'City Transit & Street Traffic',
    shortName: 'City Transit',
    desc: 'Bus stops, traffic lights, turnstiles, bike lanes, tickets, and street signs.',
    acceptHint: 'Urban street features, public transit stops, and commuting items.',
    examples: ['Bus stop', 'Bike lane', 'Bridge', 'Booth', 'Blinker']
  },
  smart_watches_wearables: {
    name: 'Smartwatches, Earbuds & VR',
    shortName: 'Wearables & VR',
    desc: 'Fitness bands, wireless earbuds, VR headsets, smart rings, and e-readers.',
    acceptHint: 'Wearable tech gadgets and wireless personal electronics.',
    examples: ['Bluetooth', 'Bezel', 'Band', 'Biometric ring', 'Battery pack']
  },
  delivery_online_shop: {
    name: 'Marketplaces & Package Delivery',
    shortName: 'Online Delivery',
    desc: 'Couriers, parcel lockers, tracking codes, reviews, cardboard boxes, and deals.',
    acceptHint: 'Anything related to online shopping, parcels, and home delivery.',
    examples: ['Box', 'Barcode', 'Bulk order', 'Billing', 'Buyer review']
  },
  sound_acoustics: {
    name: 'Sounds, Voices & Everyday Noises',
    shortName: 'Sounds & Noises',
    desc: 'Chimes, whispers, thunder, squeaks, echoes, humming, and sound effects.',
    acceptHint: 'Names of sounds, voices, noises, or acoustic effects.',
    examples: ['Bang', 'Buzz', 'Bark', 'Boom', 'Babble']
  },
  school_tech_study: {
    name: 'Study Tech & Online Learning',
    shortName: 'Study & Tech',
    desc: 'Calculators, slides, printers, e-textbooks, flash drives, and study apps.',
    acceptHint: 'Devices, tools, and apps used for schoolwork and studying.',
    examples: ['Binder clip', 'Blackboard', 'Browser', 'Bookmark', 'Backpack']
  },

  // DIE 3
  farm_zoo_animals: {
    name: 'Farm & Zoo Animals',
    shortName: 'Farm & Zoo',
    desc: 'Cows, horses, elephants, giraffes, pandas, and favorite childhood animals.',
    acceptHint: 'Farm livestock and well-known zoo animals.',
    examples: ['Bear', 'Buffalo', 'Baboon', 'Bunny', 'Boar']
  },
  seasons_weather_feel: {
    name: 'Seasons & Seasonal Signs',
    shortName: 'Four Seasons',
    desc: 'Snowdrifts, falling leaves, spring buds, puddles, sunshine, and crisp autumn air.',
    acceptHint: 'Nature signs and seasonal associations across winter, spring, summer, fall.',
    examples: ['Blossom', 'Breeze', 'Blizzard', 'Beach day', 'Bonfire night']
  },
  park_walk_nature: {
    name: 'Walk in the Park & Yard',
    shortName: 'Park & Yard',
    desc: 'Park benches, fountains, slides, ducks at the pond, pinecones, and swings.',
    acceptHint: 'Anything you spot on a neighborhood walk or in a city park.',
    examples: ['Bench', 'Bird feeder', 'Bike path', 'Bubble wand', 'Blossom']
  },
  smells_scents_tastes: {
    name: 'Scents, Aromas & Flavors',
    shortName: 'Scents & Tastes',
    desc: 'Vanilla, pine, campfire smoke, fresh rain, sourness, sweetness, and spices.',
    acceptHint: 'Aromas, flavor notes, and things famous for a strong scent or taste.',
    examples: ['Bitter', 'Balsam', 'Basil', 'Berry scent', 'Burnt sugar']
  },
  colors_shades: {
    name: 'Colors, Paints & Shades',
    shortName: 'Colors & Shades',
    desc: 'Primary colors and distinct shades: turquoise, burgundy, beige, indigo, ivory.',
    acceptHint: 'Any color, hue, or shade name.',
    examples: ['Blue', 'Beige', 'Burgundy', 'Bronze', 'Black']
  },
  baby_animals_cubs: {
    name: 'Baby Animals & Cute Cubs',
    shortName: 'Baby Animals',
    desc: 'Puppies, kittens, ducklings, calves, fawns, chicks, and little cubs.',
    acceptHint: 'Names of young or baby animals, birds, and sea creatures.',
    examples: ['Bunny', 'Bear cub', 'Birdie', 'Baby seal', 'Baby duck']
  },
  beach_seaside: {
    name: 'Sea, Beach & Summer Break',
    shortName: 'Beach & Sea',
    desc: 'Seashells, sandcastles, waves, sunhats, floaties, lounge chairs, and tides.',
    acceptHint: 'Beach gear, coastal nature, and seaside holiday things.',
    examples: ['Beachball', 'Boardwalk', 'Bay', 'Bikini', 'Boogie board']
  },
  night_sky_dreams: {
    name: 'Night, Moon & Starlight',
    shortName: 'Night & Stars',
    desc: 'Crescent moon, fireflies, campfire, flashlight, quiet night, and the Milky Way.',
    acceptHint: 'Anything tied to nighttime, darkness, moonlight, or stargazing.',
    examples: ['Big Dipper', 'Bright star', 'Blackout', 'Bat', 'Bedtime']
  },
  magic_forest_nature: {
    name: 'Forest Trails & Nature Finds',
    shortName: 'Forest Finds',
    desc: 'Acorns, pinecones, mossy logs, animal dens, forest springs, and footpaths.',
    acceptHint: 'Woodland objects, animal burrows, and trail discoveries.',
    examples: ['Birch bark', 'Brook', 'Brambles', 'Bluebell', 'Burrow']
  },
  textures_materials_touch: {
    name: 'Textures & How Things Feel',
    shortName: 'Touch & Texture',
    desc: 'Fluffy, smooth, prickly, sticky, icy, rough — tactile surfaces and feels.',
    acceptHint: 'Tactile adjectives or materials with an unmistakable feel.',
    examples: ['Bumpy', 'Brittle', 'Brushed silk', 'Bubbly', 'Brick']
  },

  // DIE 4
  emotions_feelings: {
    name: 'Emotions, Feelings & Moods',
    shortName: 'Emotions & Mood',
    desc: 'Joy, excitement, sadness, surprise, tenderness, courage, calm, and worry.',
    acceptHint: 'Human emotions, moods, and inner feelings.',
    examples: ['Bliss', 'Boredom', 'Bravery', 'Bitterness', 'Bashfulness']
  },
  traits_adjectives: {
    name: 'Traits & Qualities (Adjectives)',
    shortName: 'Traits & Qualities',
    desc: 'Brave, fast, kind, bright, clever, loud, cozy — any descriptive adjective!',
    acceptHint: 'Any adjective describing personality, appearance, or quality.',
    examples: ['Brave', 'Bright', 'Bold', 'Busy', 'Brilliant']
  },
  actions_verbs: {
    name: 'Actions & Movements (Verbs)',
    shortName: 'Actions & Verbs',
    desc: 'Run, jump, whisper, build, argue, laugh — any action or movement word!',
    acceptHint: 'Verbs and words describing actions, motion, or activities.',
    examples: ['Bounce', 'Build', 'Bake', 'Blink', 'Borrow']
  },
  school_backpack: {
    name: 'School, Lessons & Pencil Case',
    shortName: 'School & Supplies',
    desc: 'Notebooks, pencils, erasers, recess, chalkboards, backpacks, and grades.',
    acceptHint: 'School supplies, subjects, and classroom life.',
    examples: ['Backpack', 'Binder', 'Bell', 'Blackboard', 'Bookmark']
  },
  family_home_cozy: {
    name: 'Family Cozy & Evening Comfort',
    shortName: 'Family Cozy',
    desc: 'Blankets, warm tea, family dinner, photo albums, board games, and long chats.',
    acceptHint: 'Things and moments that create warmth and family togetherness at home.',
    examples: ['Bedtime story', 'Blanket', 'Baking together', 'Bonding', 'Backyard BBQ']
  },
  travel_vacation: {
    name: 'Travel, Hotels & Suitcases',
    shortName: 'Travel & Trips',
    desc: 'Passports, maps, tickets, hotels, sightseeing, magnets, and packing bags.',
    acceptHint: 'Travel essentials, lodging, sightseeing, and trip memories.',
    examples: ['Boarding pass', 'Baggage', 'Booking', 'Beachfront', 'Backpacker']
  },
  dreams_wishes_goals: {
    name: 'Dreams, Wishes & Big Goals',
    shortName: 'Dreams & Goals',
    desc: 'Dream trips, victories, inspiration, discoveries, luck, and secret wishes.',
    acceptHint: 'Goals, wishes, and milestones people aspire to reach.',
    examples: ['Bucket list', 'Breakthrough', 'Balance', 'Brilliance', 'Bliss']
  },
  childhood_memories: {
    name: 'Childhood & Backyard Memories',
    shortName: 'Childhood Days',
    desc: 'Hopscotch, pillow forts, jump ropes, sleds, summer break, and soap bubbles.',
    acceptHint: 'Playful symbols, toys, and warm memories of growing up.',
    examples: ['Bicycle rides', 'Bubbles', 'Bunk bed', 'Birthday wish', 'Backyard fort']
  },
  associations_opposites: {
    name: 'Ideas, Contrasts & Associations',
    shortName: 'Ideas & Symbols',
    desc: 'Freedom, mystery, order, chaos, wonder, speed, balance, and big concepts.',
    acceptHint: 'Abstract nouns, symbols, and strong associative concepts.',
    examples: ['Balance', 'Beginning', 'Brightness', 'Boundless', 'Breakthrough']
  },
  party_celebration_vibe: {
    name: 'Compliments, Toasts & Praise',
    shortName: 'Kind Words',
    desc: 'Praise, warm wishes, cheers, congrats, and encouraging words.',
    acceptHint: 'Compliments, celebratory toasts, and uplifting phrases.',
    examples: ['Bravo', 'Brilliant', 'Beloved', 'Best wishes', 'Blessing']
  },

  // DIE 5
  winter_warm_clothes: {
    name: 'Winter & Warm Clothing',
    shortName: 'Winter Clothes',
    desc: 'Parkas, scarves, mittens, sweaters, beanies, thermal layers, and snow boots.',
    acceptHint: 'Warm garments and footwear worn in chilly or snowy weather.',
    examples: ['Beanie', 'Boots', 'Blanket scarf', 'Bomber jacket', 'Balaclava']
  },
  summer_beach_clothes: {
    name: 'Summer & Beachwear',
    shortName: 'Summer Clothes',
    desc: 'Shorts, sundresses, sun hats, sandals, tees, swimsuits, and sunglasses.',
    acceptHint: 'Light clothes, warm-weather shoes, and beach outfits.',
    examples: ['Bucket hat', 'Bermuda shorts', 'Bandana', 'Birkenstocks', 'Beach dress']
  },
  homewear_pajamas: {
    name: 'Loungewear & Cozy Pajamas',
    shortName: 'Homewear & PJs',
    desc: 'Bathrobes, pajamas, house slippers, fuzzy socks, onesies, and soft hoodies.',
    acceptHint: 'Comfortable clothes for sleeping, lounging, and relaxing indoors.',
    examples: ['Bathrobe', 'Bed socks', 'Boxer shorts', 'Blanket hoodie', 'Button-up pajamas']
  },
  gifts_surprises: {
    name: 'Gifts, Surprises & Wrapping',
    shortName: 'Gifts & Wrapping',
    desc: 'Ribbons, gift boxes, greeting cards, bouquets, balloons, and little surprises.',
    acceptHint: 'Present ideas and gift-wrapping accessories.',
    examples: ['Bow', 'Balloon', 'Bouquet', 'Box', 'Birthday card']
  },
  kids_toys_plushies: {
    name: 'Plushies & Little Kids’ Toys',
    shortName: 'Kids & Plush Toys',
    desc: 'Stuffed bears, building blocks, rattles, coloring books, and soap bubbles.',
    acceptHint: 'Stuffed animals, classic kids’ toys, and playful nursery favorites.',
    examples: ['Bear plush', 'Building blocks', 'Bubble blower', 'Board book', 'Bouncy ball']
  },
  creative_drawing: {
    name: 'Drawing, Paints & Paper Crafts',
    shortName: 'Drawing & Crafts',
    desc: 'Paints, clay, markers, colored paper, glue, stickers, and origami.',
    acceptHint: 'Art supplies and hands-on craft materials.',
    examples: ['Brush', 'Blue paint', 'Beads', 'Bristol board', 'Binder']
  },
  cosmetics_perfume: {
    name: 'Cosmetics, Perfume & Beauty',
    shortName: 'Beauty & Perfume',
    desc: 'Lipstick, mascara, perfume, blush, nail polish, powder, and face masks.',
    acceptHint: 'Makeup, fragrances, and beauty-bag essentials.',
    examples: ['Blush', 'Bronzer', 'Balm', 'Brow pencil', 'Beauty blender']
  },
  party_games_fun: {
    name: 'Party Games & Icebreakers',
    shortName: 'Party Games',
    desc: 'Charades, mafia, trivia quizzes, karaoke, truth-or-dare, and group games.',
    acceptHint: 'Group party games, challenges, and fun crowd activities.',
    examples: ['Bingo', 'Bluff', 'Buzzer quiz', 'Bottle spin', 'Balderdash']
  },
  pet_care_accessories: {
    name: 'Pet Toys & Care Accessories',
    shortName: 'For Pets',
    desc: 'Leashes, food bowls, scratching posts, balls, collars, treats, and carriers.',
    acceptHint: 'Supplies, toys, and accessories for dogs, cats, and pets.',
    examples: ['Bowl', 'Bone toy', 'Bed', 'Brush', 'Birdcage']
  },
  morning_gym_active: {
    name: 'Active Yard & Playground Games',
    shortName: 'Yard Games',
    desc: 'Hide-and-seek, tag, jump rope, hopscotch, dodgeball, and relay races.',
    acceptHint: 'Active outdoor games played in the yard or playground.',
    examples: ['Badminton', 'Bounce', 'Beanbag toss', 'Bike race', 'Base tag']
  },

  // DIE 6
  anime_manga_cosplay: {
    name: 'Anime, Manga & Cosplay',
    shortName: 'Anime & Cosplay',
    desc: 'Hit anime series, manga volumes, studios, characters, wigs, and conventions.',
    acceptHint: 'Anime titles, manga, character names, or cosplay terms.',
    examples: ['Bleach', 'Boruto', 'Berserk', 'Bakugo', 'Bandai']
  },
  youtubers_creators: {
    name: 'Creators, YouTubers & Web Shows',
    shortName: 'Creators & Shows',
    desc: 'Popular hosts, vlogs, reviews, unboxings, challenges, and internet shows.',
    acceptHint: 'Online creators, web shows, and video formats.',
    examples: ['MrBeast', 'Breakdown', 'Behind-the-scenes', 'Blooper reel', 'Beauty vlog']
  },
  kids_cartoons_magic: {
    name: 'Beloved Kids’ Cartoons',
    shortName: 'Kids’ Cartoons',
    desc: 'Bluey, Frozen, Toy Story, Paw Patrol, Cars, and cheerful cartoon friends.',
    acceptHint: 'Family-friendly animated shows, movies, and cartoon characters.',
    examples: ['Bluey', 'Bambi', 'Buzz Lightyear', 'Barney', 'Bugs Bunny']
  },
  fairy_forest_magic: {
    name: 'Magic Spells & Enchanted Objects',
    shortName: 'Magic & Spells',
    desc: 'Magic wands, potions, flying carpets, dragons, fairies, and enchanted items.',
    acceptHint: 'Magical artifacts, spells, and fairy-tale wonders.',
    examples: ['Broomstick', 'Beanstalk', 'Beauty & Beast', 'Blue fairy', 'Bewitched']
  },
  quotes_catchphrases: {
    name: 'Catchphrases, Proverbs & Quotes',
    shortName: 'Quotes & Sayings',
    desc: 'Proverbs, famous movie lines, idioms, sayings, and memorable slogans.',
    acceptHint: 'Well-known quotes, proverbs, or idioms starting with the letter.',
    examples: ['Be yourself', 'Break a leg', 'Better late', 'Back to the future', 'Believe it']
  },
  soundtracks_hits: {
    name: 'Soundtracks, Hits & Kids’ Songs',
    shortName: 'Hits & Soundtracks',
    desc: 'Movie themes, cartoon songs, TV intro tunes, and unforgettable pop hits.',
    acceptHint: 'Song titles, movie soundtracks, and famous sing-along tunes.',
    examples: ['Baby Shark', 'Bohemian Rhapsody', 'Barbie Girl', 'Billie Jean', 'Beat It']
  },
  mysteries_thrillers: {
    name: 'Riddles, Ciphers & Escape Rooms',
    shortName: 'Puzzles & Quests',
    desc: 'Brainteasers, secret stashes, padlocks, mazes, codes, and treasure hunts.',
    acceptHint: 'Puzzles, mystery clues, and escape-room elements.',
    examples: ['Brainteaser', 'Breakout room', 'Black box', 'Blind clue', 'Blueprint']
  },
  dreams_imagination: {
    name: 'Dreams, Daydreams & Imagination',
    shortName: 'Dreams & Fantasy',
    desc: 'Flying in dreams, cloud castles, imaginary worlds, wonders, and daydreaming.',
    acceptHint: 'Dream imagery, fantasies, and creative flights of imagination.',
    examples: ['Brainstorm', 'Blue sky', 'Bubble castle', 'Believing', 'Boundless dream']
  },
  holiday_gifts_cards: {
    name: 'Birthdays & New Year’s Eve',
    shortName: 'Birthdays & NYE',
    desc: 'Birthday candles, garlands, Christmas tree, party poppers, gifts, and wishes.',
    acceptHint: 'Traditions and items for birthdays and New Year celebrations.',
    examples: ['Birthday candles', 'Balloons', 'Bonfire', 'Bell ringing', 'Boxing Day']
  },
  pop_icons_characters: {
    name: 'Pop Icons, Mascots & Legends',
    shortName: 'Pop Icons',
    desc: 'Iconic characters from movies, games, brands, comics, and pop culture.',
    acceptHint: 'Instantly recognizable fictional icons and famous mascots.',
    examples: ['Batman', 'Barbie', 'Baby Yoda', 'Bowser', 'Bugs Bunny']
  },

  // EXTRA +12 BALANCED EXPANSION (2 per die -> 32 faces per die, 192 total)
  picnic_outdoor_food: {
    name: 'Picnic, BBQ & Outdoor Food',
    shortName: 'Picnic & BBQ',
    desc: 'Grilled meats, campfire snacks, sandwiches, thermoses, and outdoor picnic food.',
    acceptHint: 'Foods and drinks packed for a picnic or cooked over a grill or campfire.',
    examples: ['Barbecue', 'Burger', 'Baked beans', 'Bagel', 'Brownie']
  },
  crunchy_sour_spicy: {
    name: 'Crunchy, Sour & Spicy Foods',
    shortName: 'By Taste & Crunch',
    desc: 'Foods known for a bold crunch, tang, or heat: chips, berries, pickles, hot sauce.',
    acceptHint: 'Any food with a distinct crunch, sourness, or spicy kick.',
    examples: ['Bagel chips', 'Biscotti', 'Blackberry', 'Buffalo wings', 'Breadstick']
  },
  global_brands_logos: {
    name: 'Global Brands & Logos',
    shortName: 'Global Brands',
    desc: 'Famous companies, trademarks, chains, and recognizable logos from any industry.',
    acceptHint: 'Names of well-known brands, chains, makers, or corporations.',
    examples: ['BMW', 'Bosch', 'Barbie', 'Burger King', 'Boeing']
  },
  office_workplace: {
    name: 'Office, Work & Business Life',
    shortName: 'Office & Work',
    desc: 'Meeting rooms, badges, spreadsheets, coffee breaks, printers, deadlines, and workdays.',
    acceptHint: 'Office gear, job roles, business terms, and workplace routines.',
    examples: ['Badge', 'Briefcase', 'Briefing', 'Binder', 'Business card']
  },
  flying_glowing_things: {
    name: 'Things That Fly or Glow',
    shortName: 'Flying & Glowing',
    desc: 'Birds, rockets, fireflies, lighthouses, lanterns, comets, balloons, and sparks.',
    acceptHint: 'Any creature, object, or phenomenon that flies or gives off light.',
    examples: ['Butterfly', 'Balloon', 'Boomerang', 'Beacon', 'Bee']
  },
  body_appearance: {
    name: 'Body Parts & Appearance',
    shortName: 'Body & Looks',
    desc: 'Hands, eyes, hair, smile, posture, freckles, and everyday human features.',
    acceptHint: 'Body parts, facial features, and outward appearance details.',
    examples: ['Brow', 'Beard', 'Back', 'Biceps', 'Belly']
  },
  human_first_names: {
    name: 'First Names (Male & Female)',
    shortName: 'People’s Names',
    desc: 'Common and classic male and female first names from around the world.',
    acceptHint: 'Any personal given name or widely used short nickname.',
    examples: ['Ben', 'Bella', 'Brian', 'Brandon', 'Barbara']
  },
  architecture_building_parts: {
    name: 'Architecture & Building Parts',
    shortName: 'Building Parts',
    desc: 'Roofs, columns, porches, balconies, arches, elevators, attics, and stonework.',
    acceptHint: 'Architectural features, facades, rooms, and structural building elements.',
    examples: ['Balcony', 'Basement', 'Beam', 'Belfry', 'Brickwork']
  },
  things_easy_to_lose: {
    name: 'Things Easy to Lose or Forget',
    shortName: 'Easy to Lose',
    desc: 'Keys, umbrellas, single gloves, transit cards, remotes, chargers, and tickets.',
    acceptHint: 'Small everyday objects people constantly misplace or leave behind.',
    examples: ['Badge', 'Bracelet', 'Bus pass', 'Bookmark', 'Button']
  },
  round_geometric_shapes: {
    name: 'By Shape: Round, Sharp or Striped',
    shortName: 'Shapes & Patterns',
    desc: 'Wheels, needles, zebras, donuts, pyramids — things with bold shapes or patterns.',
    acceptHint: 'Objects or animals clearly known for being round, sharp, or striped.',
    examples: ['Ball', 'Bagel', 'Blade', 'Button', 'Boomerang']
  },
  mysticism_superstitions: {
    name: 'Mysticism, Superstitions & Omens',
    shortName: 'Mystic & Omens',
    desc: 'Horoscopes, lucky charms, black cats, fortune-telling, ghosts, and folklore omens.',
    acceptHint: 'Superstitions, talismans, supernatural beings, and mysterious symbols.',
    examples: ['Banshee', 'Black cat', 'Bewitching', 'Blood moon', 'Birthstone']
  },
  late_excuses_annoyances: {
    name: 'Late Excuses & Tiny Annoyances',
    shortName: 'Excuses & Peeves',
    desc: 'Traffic jams, dead phone batteries, slow Wi-Fi, spilled coffee, and classic excuses.',
    acceptHint: 'Funny or relatable reasons for being late or everyday pet peeves.',
    examples: ['Bus delay', 'Battery dead', 'Bug', 'Blocked road', 'Bad weather']
  }
};
