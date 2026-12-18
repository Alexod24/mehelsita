export interface CategoryItem {
  id: string;
  title: string;
  href: string;
  image: string;
  icon: "photos" | "videos" | "bundles" | "bts" | "custom";
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  image: string;
  href: string;
  colors: ProductColor[];
}

export interface PromoBannerItem {
  id: string;
  eyebrow: string;
  titleLines: string[];
  ctaLabel: string;
  ctaHref: string;
  variant: "dark" | "light";
  image: string;
}

export const HERO_DATA = {
  eyebrow: "ACCESO EXCLUSIVO",
  titleLine1: "SIN FILTROS.",
  titleLine2Prefix: "HECHO PARA ",
  titleLine2Highlight: "TI.",
  subtitle:
    "Videos reales con seguidores, packs de fotos y acceso al grupo VIP de Telegram.",
  primaryCta: { label: "ENTRAR AL VIP", href: "#new-drops" },
  secondaryCta: { label: "VER CATÁLOGO", href: "#categories" },
  image: "/fotos/hero.png",
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: "photo-sets",
    title: "PACKS DE FOTOS",
    href: "#new-drops",
    icon: "photos",
    image: "/fotos/a61b9be6879dac0d3a9b0758e5c29160.jpg",
  },
  {
    id: "video-clips",
    title: "VIDEOS CON SEGUIDORES",
    href: "#new-drops",
    icon: "videos",
    image: "/fotos/images (12).jfif",
  },
  {
    id: "vip-bundles",
    title: "GRUPO TELEGRAM VIP",
    href: "#new-drops",
    icon: "bundles",
    image: "/fotos/images (15).jfif",
  },
  {
    id: "behind-the-scenes",
    title: "ESTRENOS POR WHATSAPP",
    href: "#new-drops",
    icon: "bts",
    image: "/fotos/images (16).jfif",
  },
  {
    id: "custom-requests",
    title: "SALIDAS PRIVADAS",
    href: "#new-drops",
    icon: "custom",
    image: "/fotos/images (17).jfif",
  },
];

export const NEW_ARRIVALS: ProductItem[] = [
  {
    id: "midnight-lace-set",
    name: "PACK FOTOS ÍNTIMAS",
    price: 25.0,
    href: "#product-pack-fotos",
    image: "/fotos/a61b9be6879dac0d3a9b0758e5c29160.jpg",
    colors: [
      { name: "Envío WSP", hex: "#111111" },
      { name: "Full HD", hex: "#D90429" },
    ],
  },
  {
    id: "hotel-diaries-video",
    name: "VIDEO CON SEGUIDOR #01",
    price: 45.0,
    href: "#product-video-seguidor",
    image: "/fotos/images (12).jfif",
    colors: [
      { name: "Envío WSP", hex: "#D90429" },
      { name: "Sin Censura", hex: "#111111" },
    ],
  },
  {
    id: "red-velvet-bundle",
    name: "INGRESO TELEGRAM VIP",
    price: 59.0,
    href: "#product-telegram-vip",
    image: "/fotos/images (15).jfif",
    colors: [
      { name: "Todos los Videos", hex: "#D90429" },
      { name: "Acceso Mensual", hex: "#9CA3AF" },
    ],
  },
  {
    id: "morning-light-raw",
    name: "VIDEO NUEVO POR WHATSAPP",
    price: 35.0,
    href: "#product-video-wsp",
    image: "/fotos/images (16).jfif",
    colors: [
      { name: "Entrega Directa", hex: "#111111" },
      { name: "4K", hex: "#D90429" },
    ],
  },
  {
    id: "backstage-pass-video",
    name: "VIDEO CON SEGUIDOR #02",
    price: 49.0,
    href: "#product-video-seguidor-2",
    image: "/fotos/images (17).jfif",
    colors: [
      { name: "Sin Cortes", hex: "#111111" },
      { name: "WSP Directo", hex: "#D90429" },
    ],
  },
  {
    id: "all-access-vip",
    name: "CUPO SALIDA PRIVADA VIP",
    price: 120.0,
    href: "#product-salida-privada",
    image: "/fotos/images (18).jfif",
    colors: [
      { name: "Tarde Bonita", hex: "#D90429" },
      { name: "Cupo Limitado", hex: "#6B7280" },
    ],
  },
];

export const WHATSAPP_NUMBER = "51999999999"; // Cambia esto por tu número de WhatsApp (código de país + número, sin +)

export interface ContentCardItem {
  id: string;
  title: string;
  description: string;
  date: string;
  price: number;
  type: "VIDEO" | "FOTOS" | "VIP";
  image: string;
}

export const CONTENT_CARDS: ContentCardItem[] = [
  {
    id: "card-1",
    title: "Video Grabado con Seguidor #01",
    description: "Grabación real sin censura ni cortes. Te lo envío directo a tu WhatsApp apenas coordines.",
    date: "17 Dic 2026",
    price: 45,
    type: "VIDEO",
    image: "/fotos/images (12).jfif",
  },
  {
    id: "card-2",
    title: "Pack de Fotos Íntimas",
    description: "Set completo de fotos exclusivas en máxima calidad para ver cuando quieras.",
    date: "15 Dic 2026",
    price: 25,
    type: "FOTOS",
    image: "/fotos/a61b9be6879dac0d3a9b0758e5c29160.jpg",
  },
  {
    id: "card-3",
    title: "Ingreso Grupo Telegram VIP",
    description: "Paga tu monto de ingreso y entra al grupo privado donde están todos mis videos.",
    date: "12 Dic 2026",
    price: 59,
    type: "VIP",
    image: "/fotos/images (15).jfif",
  },
  {
    id: "card-4",
    title: "Estreno Nuevo por WhatsApp",
    description: "Mi video más reciente. Adquiérelo ahora y te lo paso personalmente por WSP.",
    date: "10 Dic 2026",
    price: 35,
    type: "VIDEO",
    image: "/fotos/images (16).jfif",
  },
  {
    id: "card-5",
    title: "Video Grabado con Seguidor #02",
    description: "Segunda parte grabada con seguidor, duración completa y audio real.",
    date: "08 Dic 2026",
    price: 49,
    type: "VIDEO",
    image: "/fotos/images (17).jfif",
  },
  {
    id: "card-6",
    title: "Cupo Salida Privada VIP",
    description: "Solo para miembros del grupo de Telegram. Coordina una tarde bonita y final feliz.",
    date: "05 Dic 2026",
    price: 120,
    type: "VIP",
    image: "/fotos/images (18).jfif",
  },
];

export const PROMO_BANNERS: PromoBannerItem[] = [
  {
    id: "join-vip-club",
    eyebrow: "GRUPO PRIVADO DE TELEGRAM",
    titleLines: ["TODOS MIS VIDEOS", "EN UN SOLO LUGAR."],
    ctaLabel: "PAGAR INGRESO",
    ctaHref: "#new-drops",
    variant: "dark",
    image:
      "/fotos/mujer-morena-positiva-cuerpo-talla-grande-ropa-interior-comoda_1153-9811.avif",
  },
  {
    id: "custom-requests",
    eyebrow: "CUPOS LIMITADOS • SOLO TELEGRAM VIP",
    titleLines: ["UNA TARDE BONITA", "Y FINAL FELIZ."],
    ctaLabel: "RESERVAR CUPO",
    ctaHref: "#new-drops",
    variant: "light",
    image: "/fotos/61a26a86eb24b41039e681c0cd73e7a8.jpg",
  },
];
