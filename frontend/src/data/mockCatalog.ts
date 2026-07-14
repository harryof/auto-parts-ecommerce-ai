// ============================================================
// mockCatalog.ts — автономный датасет для ДЕМО-режима (без бэкенда).
// Воспроизводит категории и генерацию товаров из backend/src/db/seed_full.js
// детерминированно, чтобы каталог был стабилен между перезагрузками
// и страницы товара совпадали с сеткой.
// ============================================================

import type { Product, Category } from "../services/api";

interface SubDef { id: string; name: string; description: string }
interface CatDef { id: string; name: string; description: string; icon: string; subs: SubDef[] }

export const CATEGORY_DEFS: CatDef[] = [
  {
    id: "spare-parts", name: "Автозапчасти", icon: "Settings2",
    description: "Оригинальные и качественные запчасти для всех марок автомобилей",
    subs: [
      { id: "engine-parts", name: "Двигатель", description: "Поршни, кольца, вкладыши, клапаны и другие детали двигателя" },
      { id: "body-parts", name: "Кузовные детали", description: "Крылья, двери, капоты, бамперы и другие кузовные элементы" },
      { id: "washer", name: "Омыватель и стеклоочиститель", description: "Бачки, насосы омывателя и резинки стеклоочистителей" },
      { id: "hvac", name: "Отопление и вентиляция салона", description: "Радиаторы отопителя, вентиляторы, клапаны печки" },
      { id: "suspension", name: "Подвеска", description: "Амортизаторы, рычаги, шаровые опоры и пружины" },
      { id: "bearings", name: "Подшипники", description: "Ступичные, опорные и другие подшипники" },
      { id: "gaskets", name: "Прокладки", description: "Прокладки ГБЦ, коллектора, поддона и другие уплотнения" },
      { id: "steering", name: "Рулевое управление", description: "Рейки, тяги, наконечники и ГУР" },
      { id: "interior-parts", name: "Салон", description: "Сиденья, панели, ручки, молдинги" },
      { id: "exhaust", name: "Система выпуска газов", description: "Глушители, катализаторы, трубы, резонаторы" },
      { id: "brake-system", name: "Тормоза", description: "Колодки, диски, суппорты и тормозные шланги" },
      { id: "transmission", name: "Трансмиссия", description: "МКПП, АКПП, сцепление, карданные и полуоси" },
      { id: "cooling", name: "Система охлаждения", description: "Радиаторы, термостаты, помпы и шланги" },
      { id: "fuel-system", name: "Топливная система", description: "Топливные насосы, форсунки, фильтры топлива" },
    ],
  },
  {
    id: "auto-chemistry", name: "Автокосметика и автохимия", icon: "Droplets",
    description: "Средства для ухода за автомобилем снаружи и внутри",
    subs: [
      { id: "car-care", name: "Уход за кузовом", description: "Шампуни, полироли, воски и защитные покрытия" },
      { id: "interior-care", name: "Уход за салоном", description: "Очистители, освежители воздуха, пропитки кожи" },
      { id: "glass-care", name: "Уход за стёклами", description: "Незамерзайки, антидождь, очистители стёкол" },
      { id: "tech-fluids", name: "Технические жидкости", description: "Тормозная, охлаждающая, гидравлическая жидкости" },
      { id: "degreasers", name: "Очистители и обезжириватели", description: "Очистители двигателя, битума, тормозов" },
    ],
  },
  {
    id: "autoelectronics", name: "Автоэлектроника", icon: "Cpu",
    description: "Современная электроника для комфорта и безопасности",
    subs: [
      { id: "dashcam", name: "Видеорегистраторы", description: "Одно- и двухканальные регистраторы с GPS" },
      { id: "radar", name: "Радар-детекторы", description: "Гибриды с GPS-базой и встроенным регистратором" },
      { id: "navigation", name: "Навигаторы", description: "GPS-навигаторы с картами России и СНГ" },
      { id: "parking", name: "Парктроники и камеры", description: "Датчики парковки, камеры заднего вида" },
      { id: "audio", name: "Автозвук", description: "Магнитолы, акустика, усилители, сабвуферы" },
      { id: "alarm", name: "Сигнализации", description: "GSM-сигнализации, иммобилайзеры, замки" },
    ],
  },
  {
    id: "batteries", name: "АКБ и аксессуары", icon: "BatteryFull",
    description: "Автомобильные аккумуляторы и сопутствующие аксессуары",
    subs: [
      { id: "lead-acid", name: "Свинцово-кислотные АКБ", description: "Классические аккумуляторы для большинства авто" },
      { id: "agm", name: "AGM аккумуляторы", description: "Необслуживаемые AGM для авто с системой Start-Stop" },
      { id: "gel", name: "Гелевые АКБ", description: "Высокотехнологичные гелевые для премиум-класса" },
      { id: "chargers", name: "Зарядные устройства", description: "Зарядники, пуско-зарядные устройства, десульфаторы" },
      { id: "battery-access", name: "Аксессуары для АКБ", description: "Клеммы, провода прикуривания, держатели" },
    ],
  },
  {
    id: "accessories", name: "Аксессуары", icon: "Star",
    description: "Полезные аксессуары для комфорта и удобства в дороге",
    subs: [
      { id: "interior-access", name: "Аксессуары для салона", description: "Коврики, чехлы, органайзеры, подстаканники" },
      { id: "exterior-access", name: "Аксессуары для кузова", description: "Брызговики, дефлекторы, молдинги, накладки" },
      { id: "roof-cargo", name: "Багажники и боксы", description: "Рейлинги, поперечины, боксы на крышу" },
      { id: "trailer", name: "Фаркопы и прицепы", description: "Прицепные устройства, фаркопы, электрика" },
      { id: "comfort", name: "Комфорт в дороге", description: "Подушки, подголовники, компрессоры, фонари" },
    ],
  },
  {
    id: "tuning", name: "Декор и тюнинг", icon: "Paintbrush",
    description: "Улучшение внешнего вида и характеристик автомобиля",
    subs: [
      { id: "body-kits", name: "Обвесы и спойлеры", description: "Спойлеры, обвесы, накладки и аэродинамические элементы" },
      { id: "stickers", name: "Наклейки и плёнки", description: "Виниловые плёнки, наклейки, молдинги" },
      { id: "lighting", name: "Светотехника тюнинг", description: "LED фары, DRL, подсветка днища и арок" },
      { id: "engine-tuning", name: "Тюнинг двигателя", description: "Чип-тюнинг, турбо-комплекты, спортвыхлоп" },
      { id: "interior-tuning", name: "Тюнинг салона", description: "Спортивные руль, педали, рычаг КПП, накладки" },
    ],
  },
  {
    id: "tools", name: "Инструмент", icon: "Wrench",
    description: "Профессиональные инструменты для ремонта и обслуживания",
    subs: [
      { id: "hand-tools", name: "Ручной инструмент", description: "Ключи, отвёртки, плоскогубцы, наборы инструментов" },
      { id: "power-tools", name: "Электроинструмент", description: "Дрели, шуруповёрты, болгарки, компрессоры" },
      { id: "jacks", name: "Домкраты и опоры", description: "Подкатные, бутылочные домкраты и опоры" },
      { id: "diagnostic", name: "Диагностическое оборудование", description: "OBD2-сканеры, тестеры, осциллоскопы" },
      { id: "special-tools", name: "Спецоборудование", description: "Съёмники, приспособления для конкретных узлов" },
    ],
  },
  {
    id: "fasteners", name: "Крепеж, метизы", icon: "Bolt",
    description: "Болты, гайки, шпильки и другие крепёжные элементы",
    subs: [
      { id: "bolts-nuts", name: "Болты и гайки", description: "Болты, гайки, шайбы различных размеров и категорий" },
      { id: "wheel-bolts", name: "Колёсный крепеж", description: "Болты и гайки для колёс, секреты, ключи" },
      { id: "studs", name: "Шпильки и штифты", description: "Резьбовые шпильки, штифты, анкеры" },
      { id: "clamps", name: "Хомуты и зажимы", description: "Червячные, ленточные хомуты, стяжки" },
      { id: "clips-retainers", name: "Клипсы и фиксаторы", description: "Пластиковые клипсы, ретейнеры, накладки" },
    ],
  },
  {
    id: "oil", name: "Масла, смазки и жидкости", icon: "Gauge",
    description: "Моторные, трансмиссионные масла и технические жидкости",
    subs: [
      { id: "engine-oil", name: "Моторные масла", description: "Синтетика, полусинтетика и минеральные масла" },
      { id: "transmission-oil", name: "Трансмиссионные масла", description: "Масла для МКПП, АКПП и раздаточных коробок" },
      { id: "greases", name: "Смазки", description: "Литол, Шрус, графитовая и высокотемпературная смазки" },
      { id: "antifreeze", name: "Антифриз и тосол", description: "Охлаждающие жидкости G11, G12, G13" },
      { id: "brake-fluid", name: "Тормозная жидкость", description: "DOT3, DOT4, DOT5.1 для любых тормозных систем" },
    ],
  },
  {
    id: "filters", name: "Фильтры для авто", icon: "Filter",
    description: "Воздушные, масляные, топливные и салонные фильтры",
    subs: [
      { id: "air-filter", name: "Воздушные фильтры", description: "Фильтры очистки воздуха для двигателя" },
      { id: "oil-filter", name: "Масляные фильтры", description: "Фильтры очистки моторного масла" },
      { id: "fuel-filter", name: "Топливные фильтры", description: "Фильтры грубой и тонкой очистки топлива" },
      { id: "cabin-filter", name: "Салонные фильтры", description: "Фильтры пыльцы и угольные фильтры" },
      { id: "hydraulic-filter", name: "Гидравлические", description: "Фильтры для ГУР и гидравлических систем" },
    ],
  },
  {
    id: "wheels", name: "Шины, диски", icon: "Circle",
    description: "Летние, зимние шины и диски различных производителей",
    subs: [
      { id: "summer-tires", name: "Летние шины", description: "Летние шины ведущих мировых производителей" },
      { id: "winter-tires", name: "Зимние шины", description: "Шипованные и нешипованные зимние шины" },
      { id: "allseason-tires", name: "Всесезонные шины", description: "Универсальные шины для любой погоды" },
      { id: "alloy-wheels", name: "Литые диски", description: "Легкосплавные диски R15–R22" },
      { id: "steel-wheels", name: "Штампованные диски", description: "Стальные штампованные диски R13–R18" },
      { id: "wheel-caps", name: "Колпаки и крышки", description: "Декоративные колпаки, крышки ступиц, нипели" },
    ],
  },
  {
    id: "wipers", name: "Щётки стеклоочистителя", icon: "Minus",
    description: "Бескаркасные и каркасные щётки для любого автомобиля",
    subs: [
      { id: "frameless-wipers", name: "Бескаркасные щётки", description: "Современные аэродинамические бескаркасные щётки" },
      { id: "framed-wipers", name: "Каркасные щётки", description: "Классические каркасные щётки для всех сезонов" },
      { id: "rear-wipers", name: "Задние щётки", description: "Щётки для заднего стекла" },
      { id: "wiper-blades", name: "Резинки для щёток", description: "Сменные резиновые элементы для любых щёток" },
    ],
  },
  {
    id: "electrical", name: "Электрооборудование", icon: "Zap",
    description: "Лампы, реле, предохранители и проводка",
    subs: [
      { id: "bulbs", name: "Лампы", description: "Галогенные, LED и ксеноновые лампы для фар и ПТФ" },
      { id: "relays-fuses", name: "Реле и предохранители", description: "Реле, предохранители, блоки предохранителей" },
      { id: "wiring", name: "Проводка и разъёмы", description: "Провода, колодки, клеммы и другая проводка" },
      { id: "starters", name: "Стартеры и генераторы", description: "Стартеры, генераторы, регуляторы напряжения" },
      { id: "sensors", name: "Датчики и катушки", description: "Датчики АБС, кислорода, давления, катушки зажигания" },
    ],
  },
];

const BRANDS = ["Bosch", "Valeo", "NGK", "Denso", "Brembo", "TRW", "Lemforder", "Sachs", "KYB", "Mann-Filter", "Mahle", "Febi", "Ruville", "SKF", "Gates", "Contitech", "Mobil", "Castrol", "Motul", "Shell"];

export const CAR_MODELS = [
  "Toyota Camry XV70 2018-2024", "Toyota Corolla E210 2018-2024", "Toyota RAV4 XA50 2018-2024",
  "Kia Rio IV 2017-2022", "Hyundai Solaris II 2017-2022", "Hyundai Creta I 2016-2021",
  "Volkswagen Polo V 2010-2020", "Volkswagen Tiguan II 2016-2024", "Skoda Octavia A8 2019-2024",
  "Skoda Rapid 2012-2020", "Renault Duster 2010-2021", "Lada Vesta 2015-2024", "Lada Granta 2011-2024",
  "Nissan Qashqai J11 2013-2021", "Mazda CX-5 KF 2017-2024", "Ford Focus III 2011-2019",
  "Honda CR-V V 2016-2022", "BMW 3 Series G20 2018-2024", "Mercedes-Benz E-Class W213 2016-2023",
  "Audi A4 B9 2015-2024", "Volvo XC90 II 2015-2024", "Porsche Cayenne III 2017-2024",
];

const COUNTRIES = ["Германия", "Япония", "Китай", "Корея", "Тайвань", "Польша", "Чехия", "Россия"];

// --- детерминированный ГПСЧ (mulberry32 + строковый хеш) ---
function hashStr(s: string): number {
  let h = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(h ^ s.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return h >>> 0;
}
function mulberry32(a: number) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildProducts(): Product[] {
  const products: Product[] = [];
  let idCounter = 1;
  for (const cat of CATEGORY_DEFS) {
    for (const sub of cat.subs) {
      for (let i = 1; i <= 15; i++) {
        const id = `prod-${sub.id}-${i}`;
        const rng = mulberry32(hashStr(id));
        const brand = BRANDS[Math.floor(rng() * BRANDS.length)];
        const price = Math.floor(rng() * 9500) + 500;
        const rating = parseFloat((rng() * 1.5 + 3.5).toFixed(1));
        const reviewCount = Math.floor(rng() * 50);
        const isHit = rng() > 0.8;
        const isNew = rng() > 0.8;
        const isRecommended = rng() > 0.82;
        const carCount = Math.floor(rng() * 6) + 1;
        const shuffled = [...CAR_MODELS].sort(() => rng() - 0.5);
        const compatibleCars = shuffled.slice(0, carCount);
        const country = COUNTRIES[Math.floor(rng() * COUNTRIES.length)];
        const weight = (rng() * 5 + 0.1).toFixed(1);
        const warranty = rng() > 0.5 ? "1 год" : "2 года";
        const day = idCounter % 300;

        products.push({
          id,
          name: `${sub.name} ${brand} (Арт. ${idCounter})`,
          description: `Оригинальный высококачественный товар "${sub.name}" от надёжного производителя ${brand}. Идеально подходит для ремонта и обслуживания вашего автомобиля. Обеспечивает долговечность и безопасность.`,
          price,
          oldPrice: null,
          image: null,
          brand,
          inStock: true,
          categoryId: cat.id,
          categoryName: cat.name,
          subCategoryId: sub.id,
          subCategoryName: sub.name,
          article: `${brand.substring(0, 3).toUpperCase()}-${1000 + idCounter}`,
          rating,
          reviewCount,
          isHit,
          isNew,
          isRecommended,
          serviceType: null,
          compatibleCars,
          specifications: {
            "Производитель": brand,
            "Вес": `${weight} кг`,
            "Гарантия": warranty,
            "Страна производства": country,
          },
          createdAt: new Date(2025, 0, 1 + day).toISOString(),
        });
        idCounter++;
      }
    }
  }
  return products;
}

export const ALL_PRODUCTS: Product[] = buildProducts();

export const CATEGORIES: Category[] = CATEGORY_DEFS.map((c) => ({
  id: c.id,
  name: c.name,
  description: c.description,
  icon: c.icon,
  subCategories: c.subs.map((s) => ({ id: s.id, name: s.name, description: s.description })),
}));

// --- демо-новости (для страницы «Новости») ---
export const DEMO_NEWS = [
  { id: 1, title: "Новое поступление оригинальных запчастей для BMW", category: "Поступления", excerpt: "На склад поступила крупная партия оригинальных деталей подвески и тормозной системы для BMW 3 и 5 серии.", image: "news_bmw" },
  { id: 2, title: "Скидка 20% на моторные масла и фильтры", category: "Акции", excerpt: "До конца месяца — комплекты для планового ТО (масло + масляный фильтр) со скидкой 20%.", image: "maslo_filter" },
  { id: 3, title: "Открылся новый пункт выдачи и автосервис", category: "События", excerpt: "Расширяем сеть: теперь забрать заказ и записаться на сервис можно в новом центре обслуживания.", image: "service" },
  { id: 4, title: "Расширили каталог деталей для Mercedes-Benz", category: "Поступления", excerpt: "Добавили сотни позиций по кузовным деталям и электрике для актуальных моделей Mercedes-Benz.", image: "mercedes" },
];
