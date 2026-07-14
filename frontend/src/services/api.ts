// ============================================================
// api.ts — ДЕМО-режим (Vercel, без бэкенда).
// Все методы работают офлайн на бандл-данных из ../data/mockCatalog.
// Интерфейсы и сигнатуры полностью совпадают с бэкенд-версией,
// поэтому компоненты не меняются.
// ============================================================

import { ALL_PRODUCTS, CATEGORIES, CAR_MODELS } from "../data/mockCatalog";

export const DEMO_MODE = true;

const delay = (ms = 220) => new Promise((r) => setTimeout(r, ms));

export interface ProductFilters {
  category?: string;
  subcategory?: string;
  brand?: string;
  inStock?: boolean;
  isHit?: boolean;
  isNew?: boolean;
  isRecommended?: boolean;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
  sortBy?: "price_asc" | "price_desc" | "rating" | "newest";
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice: number | null;
  image: string | null;
  brand: string;
  inStock: boolean;
  categoryId: string;
  categoryName: string | null;
  subCategoryId: string;
  subCategoryName: string | null;
  article: string;
  rating: number;
  reviewCount: number;
  isHit: boolean;
  isNew: boolean;
  isRecommended: boolean;
  serviceType: "maintenance" | "repair" | null;
  compatibleCars: string[];
  specifications: Record<string, string>;
  createdAt: string;
}

export interface ProductsResponse {
  products: Product[];
  pagination: { total: number; page: number; limit: number; totalPages: number };
}

export interface SubCategory { id: string; name: string; description: string }
export interface Category {
  id: string; name: string; description: string; icon: string; subCategories: SubCategory[];
}

export interface User {
  id: string; name: string; email: string; phone: string | null; role: "customer" | "admin";
}
export interface AuthResponse { message: string; token: string; user: User }

export interface OrderItem {
  id: number; productId: string; productName: string; quantity: number; priceAtTime: number;
}
export interface Order {
  id: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  totalAmount: number;
  deliveryAddress: string | null;
  notes: string | null;
  createdAt: string;
  items: OrderItem[];
}

export interface ChatMessage { role: "user" | "assistant" | "system"; content: string }

export interface VinCar {
  vin: string; make: string; model: string; year: number;
  full_name: string; matchType: "exact" | "wmi"; wmi?: string;
}
export interface VinSearchResponse {
  car: VinCar; part: string | null; products: Product[]; total: number;
}

// ---------------- ТОВАРЫ ----------------

async function getProducts(filters: ProductFilters = {}): Promise<ProductsResponse> {
  await delay();
  let list = ALL_PRODUCTS.slice();

  if (filters.category) list = list.filter((p) => p.categoryId === filters.category);
  if (filters.subcategory) list = list.filter((p) => p.subCategoryId === filters.subcategory);
  if (filters.brand) list = list.filter((p) => p.brand.toLowerCase() === String(filters.brand).toLowerCase());
  if (filters.inStock) list = list.filter((p) => p.inStock);
  if (filters.isHit) list = list.filter((p) => p.isHit);
  if (filters.isNew) list = list.filter((p) => p.isNew);
  if (filters.isRecommended) list = list.filter((p) => p.isRecommended);
  if (filters.minPrice != null) list = list.filter((p) => p.price >= Number(filters.minPrice));
  if (filters.maxPrice != null) list = list.filter((p) => p.price <= Number(filters.maxPrice));
  if (filters.search) {
    const q = String(filters.search).toLowerCase().trim();
    list = list.filter((p) =>
      (p.name + " " + p.brand + " " + p.article + " " + (p.subCategoryName || "") + " " + p.description)
        .toLowerCase()
        .includes(q)
    );
  }

  switch (filters.sortBy) {
    case "price_asc": list.sort((a, b) => a.price - b.price); break;
    case "price_desc": list.sort((a, b) => b.price - a.price); break;
    case "rating": list.sort((a, b) => b.rating - a.rating); break;
    default: list.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }

  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(filters.limit) || 20));
  const total = list.length;
  const start = (page - 1) * limit;
  const products = list.slice(start, start + limit);

  return { products, pagination: { total, page, limit, totalPages: Math.ceil(total / limit) } };
}

async function getProduct(id: string): Promise<Product> {
  await delay(150);
  const p = ALL_PRODUCTS.find((x) => x.id === id);
  if (!p) throw new Error("Товар не найден");
  return p;
}

async function getFeaturedProducts(): Promise<Product[]> {
  await delay(150);
  return ALL_PRODUCTS
    .filter((p) => p.isHit || p.isRecommended)
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    .slice(0, 12);
}

// ---------------- КАТЕГОРИИ ----------------

async function getCategories(): Promise<Category[]> {
  await delay(120);
  return CATEGORIES;
}
async function getCategory(id: string): Promise<Category> {
  await delay(120);
  const c = CATEGORIES.find((x) => x.id === id);
  if (!c) throw new Error("Категория не найдена");
  return c;
}

// ---------------- АВТОРИЗАЦИЯ (демо) ----------------

function hashCode(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return h;
}
function makeToken(): string {
  return "demo." + Math.abs(hashCode(String(Date.now()))).toString(36);
}

async function register(data: { name: string; email: string; password: string; phone?: string }): Promise<AuthResponse> {
  await delay(200);
  const user: User = {
    id: "demo-" + Math.abs(hashCode(data.email)).toString(36),
    name: data.name || data.email.split("@")[0],
    email: data.email,
    phone: data.phone || null,
    role: /admin/i.test(data.email) ? "admin" : "customer",
  };
  const token = makeToken();
  localStorage.setItem("token", token);
  localStorage.setItem("currentUser", JSON.stringify(user));
  return { message: "Демо-регистрация выполнена", token, user };
}

async function login(email: string, _password: string): Promise<AuthResponse> {
  await delay(200);
  const user: User = {
    id: "demo-" + Math.abs(hashCode(email)).toString(36),
    name: email.split("@")[0] || "Гость",
    email,
    phone: null,
    role: /admin/i.test(email) ? "admin" : "customer",
  };
  const token = makeToken();
  localStorage.setItem("token", token);
  localStorage.setItem("currentUser", JSON.stringify(user));
  return { message: "Демо-вход выполнен", token, user };
}

function logout(): void {
  localStorage.removeItem("token");
  localStorage.removeItem("currentUser");
}

async function getMe(): Promise<User> {
  await delay(120);
  const raw = localStorage.getItem("currentUser");
  if (!raw) throw new Error("Не авторизован");
  return JSON.parse(raw);
}

async function updateMe(data: { name?: string; phone?: string }): Promise<User> {
  await delay(150);
  const raw = localStorage.getItem("currentUser");
  const user: User = raw ? JSON.parse(raw) : { id: "demo", name: "Гость", email: "", phone: null, role: "customer" };
  if (data.name != null) user.name = data.name;
  if (data.phone != null) user.phone = data.phone;
  localStorage.setItem("currentUser", JSON.stringify(user));
  return user;
}

function isAuthenticated(): boolean {
  return !!localStorage.getItem("token");
}
function getCurrentUser(): User | null {
  const raw = localStorage.getItem("currentUser");
  return raw ? JSON.parse(raw) : null;
}

// ---------------- ЗАКАЗЫ (демо, localStorage) ----------------

function readOrders(): Order[] {
  try { return JSON.parse(localStorage.getItem("demo_orders") || "[]"); } catch { return []; }
}

async function getOrders(): Promise<Order[]> {
  await delay(150);
  return readOrders();
}

async function createOrder(data: {
  items: { productId: string; quantity: number }[];
  deliveryAddress?: string;
  notes?: string;
}): Promise<{ message: string; order: Order }> {
  await delay(250);
  const items: OrderItem[] = data.items.map((it, idx) => {
    const p = ALL_PRODUCTS.find((x) => x.id === it.productId);
    return {
      id: idx + 1,
      productId: it.productId,
      productName: p ? p.name : it.productId,
      quantity: it.quantity,
      priceAtTime: p ? p.price : 0,
    };
  });
  const totalAmount = items.reduce((s, it) => s + it.priceAtTime * it.quantity, 0);
  const orders = readOrders();
  const order: Order = {
    id: (orders[0]?.id || 1000) + 1,
    status: "pending",
    totalAmount,
    deliveryAddress: data.deliveryAddress || null,
    notes: data.notes || null,
    createdAt: new Date().toISOString(),
    items,
  };
  orders.unshift(order);
  localStorage.setItem("demo_orders", JSON.stringify(orders));
  return { message: "Заказ оформлен (демо)", order };
}

// ---------------- VIN ----------------

function carFromString(full: string, vin: string): VinCar {
  const make = full.split(" ")[0];
  const yearMatch = full.match(/(19|20)\d{2}/);
  const year = yearMatch ? Number(yearMatch[0]) : 2020;
  const model = full.replace(make, "").replace(/\s*(19|20)\d{2}-?(19|20)?\d{0,2}\s*$/, "").trim();
  return { vin, make, model: model || full, year, full_name: full, matchType: "wmi", wmi: vin.slice(0, 3).toUpperCase() };
}

async function vinLookup(vin: string): Promise<VinCar> {
  await delay(200);
  const clean = (vin || "").trim().toUpperCase();
  if (clean.length < 11) throw new Error("Некорректный VIN — введите не менее 11 символов");
  const full = CAR_MODELS[Math.abs(hashCode(clean)) % CAR_MODELS.length];
  return carFromString(full, clean);
}

async function searchByVin(vin: string, part: string): Promise<VinSearchResponse> {
  await delay(260);
  const car = await vinLookup(vin);
  let products = ALL_PRODUCTS.slice();
  if (part && part.trim()) {
    const q = part.toLowerCase().trim();
    products = products.filter((p) =>
      (p.name + " " + (p.subCategoryName || "") + " " + (p.categoryName || "")).toLowerCase().includes(q)
    );
  }
  const branded = products.filter((p) => p.compatibleCars.some((c) => c === car.full_name));
  const finalList = (branded.length >= 6 ? branded : products).slice(0, 24);
  return { car, part: part || null, products: finalList, total: finalList.length };
}

// ---------------- ДЕМО ИИ-КОНСУЛЬТАНТ ----------------

function money(n: number): string {
  return n.toLocaleString("ru-RU") + " ₽";
}

function pickProducts(keyword: string, n = 3): Product[] {
  const q = keyword.toLowerCase();
  if (!q) return [];
  const matches = ALL_PRODUCTS.filter((p) =>
    (p.name + " " + (p.subCategoryName || "") + " " + (p.categoryName || "")).toLowerCase().includes(q)
  );
  return matches.sort((a, b) => b.rating - a.rating).slice(0, n);
}

function listProducts(items: Product[]): string {
  return items.map((p) => `• ${p.name} — ${money(p.price)} (рейтинг ${p.rating})`).join("\n");
}

const KEYWORD_MAP: { keys: string[]; term: string; label: string }[] = [
  { keys: ["масло", "смазк"], term: "масл", label: "моторные и трансмиссионные масла" },
  { keys: ["тормоз", "колодк"], term: "тормоз", label: "тормозные колодки и диски" },
  { keys: ["фильтр"], term: "фильтр", label: "фильтры" },
  { keys: ["аккум", "акб", "батаре"], term: "аккумулятор", label: "аккумуляторы" },
  { keys: ["подвеск", "амортизат", "рычаг", "пружин"], term: "подвеск", label: "детали подвески" },
  { keys: ["шин", "резин", "колес"], term: "шин", label: "шины и диски" },
  { keys: ["лампа", "фар", "свет"], term: "лампа", label: "лампы и светотехника" },
  { keys: ["двигател", "мотор", "поршн", "клапан"], term: "двигател", label: "детали двигателя" },
  { keys: ["сцеплен", "кпп", "трансмисс"], term: "трансмисс", label: "трансмиссия и сцепление" },
  { keys: ["антифриз", "охлажд", "радиатор"], term: "охлажд", label: "система охлаждения" },
];

async function sendChatMessage(message: string, _history: ChatMessage[] = []): Promise<ChatMessage> {
  await delay(600 + Math.floor(Math.random() * 500));
  const text = message.toLowerCase();
  const reply = (content: string): ChatMessage => ({ role: "assistant", content });

  if (/привет|здравств|добр(ый|ое)|хай|hello/.test(text)) {
    return reply("Здравствуйте! 👋 Я подберу запчасти по вашему автомобилю. Напишите, что ищете (например: «масло для Camry» или «тормозные колодки»), либо назовите категорию — двигатель, подвеска, фильтры, АКБ и т.д.");
  }
  if (/доставк/.test(text)) {
    return reply("Доставка по России — курьером и в пункты выдачи, обычно 1–3 дня. По Казани — курьер в день заказа. Оформить можно прямо в корзине. 🚚");
  }
  if (/гарант/.test(text)) {
    return reply("На все товары действует гарантия производителя — как правило, 1–2 года. Точный срок указан в характеристиках каждого товара.");
  }
  if (/оплат|картой|наличн/.test(text)) {
    return reply("Оплата — картой онлайн, при получении или по счёту для юрлиц. В демо-версии оплата не проводится. 💳");
  }
  if (/vin|вин[- ]?код/.test(text)) {
    return reply("Подобрать по VIN легко: нажмите «Поиск по VIN», введите номер (от 11 символов) — покажу подходящие детали для вашего авто. 🔎");
  }
  if (/цен|сколько|стоит|дорог|дёшев|бюджет/.test(text)) {
    return reply("Цены в каталоге — от 500 до ~10 000 ₽ в зависимости от категории и бренда (Bosch, Valeo, NGK, Brembo и др.). Скажите конкретную позицию — назову цены и наличие.");
  }

  for (const m of KEYWORD_MAP) {
    if (m.keys.some((k) => text.includes(k))) {
      const items = pickProducts(m.term, 3);
      if (items.length) {
        return reply(`По запросу «${m.label}» есть в наличии:\n\n${listProducts(items)}\n\nОткройте раздел каталога или напишите марку авто — подберу точнее.`);
      }
    }
  }

  const firstWord = text.replace(/[^а-яёa-z0-9 ]/gi, " ").trim().split(" ").filter((w) => w.length > 3)[0] || "";
  const generic = pickProducts(firstWord, 3);
  if (generic.length) {
    return reply(`Вот что нашёл по вашему запросу:\n\n${listProducts(generic)}\n\nУточните марку и модель авто — и я подберу совместимые детали.`);
  }

  return reply("Я помогу подобрать запчасти, масла, фильтры, АКБ, шины и электрику. 🛠️ Напишите название детали или марку автомобиля — например «фильтр салонный Kia Rio» — и я покажу подходящие товары с ценами.");
}

const api = {
  getProducts, getProduct, getFeaturedProducts,
  getCategories, getCategory,
  register, login, logout, getMe, updateMe, isAuthenticated, getCurrentUser,
  getOrders, createOrder,
  sendChatMessage,
  vinLookup, searchByVin,
};

export default api;
