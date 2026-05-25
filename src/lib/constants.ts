export const BRAND = {
  name: "GLOBALSAFE FINANCE",
  tagline: "Лицензируемая платформа эскроу и комплаенс-сопровождения",
  supportEmail: "compliance@globalsafe.finance",
} as const;

/** Информационные ссылки на реальные регуляторы (не выдаём от их имени документы). */
export const REGULATORS = [
  {
    id: "afsa",
    name: "AFSA",
    country: "Казахстан (МФЦА)",
    url: "https://afsa.kz/",
    note: "Официальные запросы — только через портал регулятора.",
  },
  {
    id: "sec",
    name: "SEC",
    country: "США",
    url: "https://www.sec.gov/",
    note: "Мы не являемся представителем SEC.",
  },
  {
    id: "mas",
    name: "MAS",
    country: "Сингапур",
    url: "https://www.mas.gov.sg/",
    note: "Информационный раздел, не замена гос. услуг.",
  },
  {
    id: "fca",
    name: "FCA",
    country: "Великобритания",
    url: "https://www.fca.org.uk/",
    note: "Проверка лицензий — на сайте FCA Register.",
  },
] as const;

export const PAYMENT_CHANNELS = [
  { id: "visa", label: "Visa" },
  { id: "mastercard", label: "Mastercard" },
  { id: "btc", label: "Bitcoin" },
  { id: "eth", label: "Ethereum" },
] as const;

export const NAV_ITEMS = [
  { href: "/", label: "Главная", sub: "Депо", icon: "home" },
  { href: "/services", label: "Услуги", sub: "Юрист", icon: "briefcase" },
  { href: "/payments", label: "Платежи", sub: "AML", icon: "payments" },
  { href: "/documents", label: "Документы", sub: "Справки", icon: "documents" },
  { href: "/profile", label: "Профиль", sub: "KYC", icon: "profile" },
] as const;
