"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Zap,
  Sparkles,
  Lock,
  MessageCircleHeart,
  Search,
  User,
  ShoppingBag,
  Heart,
  Mail,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Globe,
  Camera,
  Video,
  Crown,
  Film,
  Flame,
  Tag,
  X,
  Check,
  Trash2,
  Menu,
} from "lucide-react";
import {
  HERO_DATA,
  CATEGORIES,
  NEW_ARRIVALS,
  CONTENT_CARDS,
  WHATSAPP_NUMBER,
  type CategoryItem,
  type ProductItem,
} from "@/data/catalog";

function CategoryIcon({ type }: { type: CategoryItem["icon"] }) {
  switch (type) {
    case "photos":
      return <Camera className="w-6 h-6 text-white/90 stroke-[1.5]" />;
    case "videos":
      return <Video className="w-6 h-6 text-white/90 stroke-[1.5]" />;
    case "bundles":
      return <Crown className="w-6 h-6 text-white/90 stroke-[1.5]" />;
    case "bts":
      return <Film className="w-6 h-6 text-white/90 stroke-[1.5]" />;
    case "custom":
      return <Flame className="w-6 h-6 text-white/90 stroke-[1.5]" />;
  }
}

const CARD_META: Record<string, { badge: string; unlocks: number; filter: string }> = {
  "midnight-lace-set": { badge: "PACK FOTOS", unlocks: 312, filter: "PACKS DE FOTOS" },
  "hotel-diaries-video": { badge: "VIDEO REAL", unlocks: 489, filter: "VIDEOS CON SEGUIDORES" },
  "red-velvet-bundle": { badge: "TELEGRAM VIP", unlocks: 274, filter: "GRUPO TELEGRAM VIP" },
  "morning-light-raw": { badge: "ENVÍO WSP", unlocks: 198, filter: "VIDEOS CON SEGUIDORES" },
  "backstage-pass-video": { badge: "VIDEO REAL", unlocks: 356, filter: "VIDEOS CON SEGUIDORES" },
  "all-access-vip": { badge: "CUPO LIMITADO", unlocks: 42, filter: "GRUPO TELEGRAM VIP" },
};

const CATEGORY_DETAILS: Record<
  string,
  { tags: string[]; description: string }
> = {
  "photo-sets": {
    tags: ["Full HD", "Sin Censura", "Envío Inmediato"],
    description:
      "Packs de fotos íntimas y exclusivas listas para descargar o recibir directo por WhatsApp.",
  },
  "video-clips": {
    tags: ["Grabaciones Reales", "Con Seguidores", "4K"],
    description:
      "Videos reales grabados junto a seguidores. Adquiérelos individualmente y recíbelos al instante.",
  },
  "vip-bundles": {
    tags: ["Todos los Videos", "Acceso Mensual", "Cupos Salidas"],
    description:
      "Paga tu monto de ingreso para entrar al grupo privado de Telegram donde están todos mis videos.",
  },
  "behind-the-scenes": {
    tags: ["Estrenos", "WhatsApp Directo", "Sin Espera"],
    description:
      "Cada video nuevo que sale lo puedes adquirir pagando y te lo paso personalmente por WhatsApp.",
  },
  "custom-requests": {
    tags: ["Solo Telegram VIP", "Cupo Limitado", "Tarde Bonita"],
    description:
      "Solo cierta cantidad de personas del grupo VIP pueden coordinar una salida conmigo y tener un final feliz.",
  },
};

const FILTER_TABS = ["TODOS", "PACKS DE FOTOS", "VIDEOS CON SEGUIDORES", "GRUPO TELEGRAM VIP"];

export default function UrbanxStorefront() {
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});
  const [selectedColors, setSelectedColors] = useState<Record<string, number>>({});
  const [activeFilter, setActiveFilter] = useState<string>("TODOS");
  const [activeCategoryIdx, setActiveCategoryIdx] = useState<number>(0);
  const [activeShowcaseIdx, setActiveShowcaseIdx] = useState<number>(2);
  const [cartItems, setCartItems] = useState<ProductItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectColor = (productId: string, colorIndex: number) => {
    setSelectedColors((prev) => ({ ...prev, [productId]: colorIndex }));
  };

  const handleAddToBag = (product: ProductItem) => {
    setCartItems((prev) => [...prev, product]);
    setToastMessage(`Added "${product.name}" to your private bag`);
    setTimeout(() => {
      setToastMessage((current) =>
        current === `Added "${product.name}" to your private bag` ? null : current
      );
    }, 2600);
  };

  const handleRemoveFromBag = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const filteredProducts =
    activeFilter === "TODOS"
      ? NEW_ARRIVALS
      : NEW_ARRIVALS.filter((p) => CARD_META[p.id]?.filter === activeFilter);

  const bagTotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0A0A0A] text-white border border-[#D90429] px-4 py-3 shadow-2xl flex items-center gap-2.5 text-xs font-medium animate-fade-up">
          <span className="w-5 h-5 rounded-full bg-[#D90429] flex items-center justify-center shrink-0">
            <Check className="w-3 h-3 text-white" />
          </span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Slide-out Private Bag Drawer */}
      {isBagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[#FFFFFF] h-full flex flex-col shadow-2xl">
            <div className="px-6 py-5 border-b border-neutral-200 flex items-center justify-between bg-[#0A0A0A] text-white">
              <div className="flex items-center gap-2.5">
                <Lock className="w-4 h-4 text-[#D90429]" />
                <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                  PRIVATE BAG ({cartItems.length})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsBagOpen(false)}
                aria-label="Close bag"
                className="text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-neutral-500 py-12">
                  <ShoppingBag className="w-10 h-10 mb-3 text-neutral-300 stroke-[1.5]" />
                  <p className="text-sm font-semibold text-[#111111] mb-1">
                    Your private bag is empty
                  </p>
                  <p className="text-xs max-w-xs">
                    Select any photo set or 4K video to unlock instant access.
                  </p>
                </div>
              ) : (
                cartItems.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="flex items-center gap-4 border-b border-neutral-100 pb-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-20 object-cover bg-neutral-100 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold uppercase text-[#111111] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        Instant Digital Unlock
                      </p>
                      <p className="text-xs font-bold text-[#D90429] mt-1">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFromBag(idx)}
                      aria-label="Remove item"
                      className="text-neutral-400 hover:text-[#D90429] cursor-pointer p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-6 border-t border-neutral-200 bg-neutral-50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                    TOTAL
                  </span>
                  <span className="font-display text-xl font-bold text-[#111111]">
                    ${bagTotal.toFixed(2)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsBagOpen(false);
                    setToastMessage("Redirecting to 100% discreet checkout...");
                  }}
                  className="w-full bg-[#D90429] text-white text-xs font-bold uppercase tracking-[0.1em] py-3.5 hover:brightness-110 transition-all cursor-pointer"
                >
                  PROCEED TO DISCREET CHECKOUT
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 1. Announcement Bar */}
      <div className="bg-[#0A0A0A] text-white text-[11px] tracking-[0.06em] uppercase border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white/90">
            <Zap className="w-3.5 h-3.5 text-[#D90429] shrink-0" />
            <span className="truncate">
              VIDEOS NUEVOS DIRECTO POR WHATSAPP
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-white/90">
            <Tag className="w-3.5 h-3.5 text-[#D90429] shrink-0" />
            <span>
              MEMBRESÍA TELEGRAM VIP |{" "}
              <span className="text-[#D90429] font-semibold">TODOS LOS VIDEOS</span>
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-[10px] text-white/80">
            <a href="#footer" className="hover:text-white transition-colors">
              SOPORTE WSP
            </a>
            <span className="text-white/30">|</span>
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="hover:text-white transition-colors cursor-pointer uppercase"
            >
              MI BOLSA ({cartItems.length})
            </button>
          </div>
        </div>
      </div>

      {/* 2. Header */}
      <header className="bg-[#FFFFFF]/95 backdrop-blur-md border-b border-neutral-200 sticky top-0 z-40">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Logo */}
          <a
            href="#"
            className="font-display text-2xl sm:text-[26px] font-bold tracking-tighter uppercase text-[#111111] select-none"
          >
            MEHELSITA <span className="italic text-[#D90429]">SEX</span>
          </a>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#111111]">
            <a
              href="#"
              className="relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-[#D90429]"
            >
              INICIO
            </a>
            <a
              href="#new-drops"
              className="flex items-center gap-1 hover:text-[#D90429] transition-colors"
            >
              VIDEOS <ChevronDown className="w-3.5 h-3.5" />
            </a>
            <a
              href="#new-drops"
              className="hover:text-[#D90429] transition-colors"
            >
              FOTOS
            </a>
            <a
              href="#categories"
              className="hover:text-[#D90429] transition-colors"
            >
              TELEGRAM VIP
            </a>
            <a
              href="#promos"
              className="hover:text-[#D90429] transition-colors"
            >
              SALIDAS
            </a>
            <a
              href="#footer"
              className="hover:text-[#D90429] transition-colors"
            >
              CONTACTO
            </a>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              aria-label="Search"
              className="text-[#111111] hover:text-[#D90429] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.75]" />
            </button>
            <button
              type="button"
              aria-label="Account"
              className="text-[#111111] hover:text-[#D90429] transition-colors cursor-pointer"
            >
              <User className="w-[18px] h-[18px] stroke-[1.75]" />
            </button>
            <button
              type="button"
              aria-label="Shopping Bag"
              onClick={() => setIsBagOpen(true)}
              className="relative text-[#111111] hover:text-[#D90429] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.75]" />
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#D90429] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                {cartItems.length}
              </span>
            </button>
            <button
              type="button"
              aria-label="Menu"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="lg:hidden text-[#111111] hover:text-[#D90429] transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFFFF] border-t border-neutral-200 px-4 py-4 space-y-3 text-xs font-bold uppercase tracking-[0.08em]">
            <a
              href="#"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-1.5 text-[#D90429]"
            >
              INICIO
            </a>
            <a
              href="#new-drops"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-1.5 text-[#111111]"
            >
              VIDEOS Y FOTOS
            </a>
            <a
              href="#categories"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-1.5 text-[#111111]"
            >
              TELEGRAM VIP
            </a>
            <a
              href="#catalogo"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-1.5 text-[#111111]"
            >
              CATÁLOGO WHATSAPP
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 3. Hero Banner */}
        <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#8B031A] via-[#C90426] to-[#3B020B]">
          <div className="relative h-[540px] sm:h-[600px] lg:h-[650px] max-w-[1380px] mx-auto px-4 sm:px-6 flex flex-col justify-end pb-8 sm:pb-10">
            {/* Giant Background Typography */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 top-14 sm:top-16 flex justify-center overflow-hidden z-0"
            >
              <span className="font-display font-bold uppercase text-[20vw] sm:text-[170px] lg:text-[215px] leading-[0.85] tracking-tight text-white/90 whitespace-nowrap">
                MEHELSITA
              </span>
            </div>

            {/* Tilted Floating Card (Right Top) */}
            <div className="hidden md:block absolute right-10 lg:right-52 top-24 lg:top-28 z-10 rotate-[12deg] bg-white/95 p-2 rounded-2xl shadow-2xl w-44 lg:w-52 animate-fade-up-delay-2 hover:scale-105 transition-transform duration-300">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100">
                <img
                  src={CATEGORIES[0].image}
                  alt="New Set Preview"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 bg-white text-[#111111] text-[10px] font-bold px-3 py-1 rounded-full shadow">
                  New
                </span>
              </div>
            </div>

            {/* Tilted Floating Card (Left Top) */}
            <div className="hidden md:block absolute left-8 lg:left-24 top-16 lg:top-20 z-10 -rotate-[10deg] bg-white/95 p-2 rounded-2xl shadow-2xl w-36 lg:w-44 animate-fade-up-delay-1 hover:scale-105 transition-transform duration-300">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100">
                <img
                  src={CATEGORIES[2].image}
                  alt="VIP Preview"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2.5 left-2.5 bg-[#D90429] text-white text-[10px] font-bold px-3 py-1 rounded-full shadow">
                  VIP
                </span>
              </div>
            </div>

            {/* Tilted Floating Card (Left Mid) */}
            <div className="hidden lg:block absolute left-36 xl:left-56 top-60 z-10 rotate-[8deg] bg-white/95 p-1.5 rounded-2xl shadow-2xl w-36 animate-fade-up-delay-3 hover:scale-105 transition-transform duration-300">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100">
                <img
                  src={CATEGORIES[3].image}
                  alt="4K Video Preview"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 bg-white text-[#111111] text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow">
                  4K
                </span>
              </div>
            </div>

            {/* Tilted Floating Card (Right Mid) */}
            <div className="hidden lg:block absolute right-12 xl:right-24 top-72 z-10 -rotate-[8deg] bg-white/95 p-1.5 rounded-2xl shadow-2xl w-36 animate-fade-up-delay-3 hover:scale-105 transition-transform duration-300">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100">
                <img
                  src={CATEGORIES[4].image}
                  alt="Exclusive Preview"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 bg-[#0A0A0A] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow">
                  Hot
                </span>
              </div>
            </div>

            {/* Centered Model Cutout Flush to Bottom */}
            <div className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 z-20 h-[68%] sm:h-[104%] flex items-end justify-center animate-fade-up">
              <img
                src={HERO_DATA.image}
                alt="VALERIA Exclusive Content"
                className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)]"
              />
            </div>

            {/* Bottom Overlay Row */}
            <div className="relative z-30 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
              {/* Bottom Left: Copy + Pill CTA + Caption */}
              <div className="max-w-xs animate-fade-up-delay-1">
                <p className="text-white/90 text-sm sm:text-[15px] leading-snug mb-4">
                  {HERO_DATA.subtitle}
                </p>
                <a
                  href={HERO_DATA.primaryCta.href}
                  className="inline-block rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white text-xs font-semibold px-7 py-2.5 hover:bg-white hover:text-[#111111] active:scale-[0.98] transition-all mb-6"
                >
                  {HERO_DATA.primaryCta.label}
                </a>
                <div className="text-white/80 text-[10px] uppercase tracking-[0.12em]">
                  <p className="font-semibold text-white">MEHELSITA SEX</p>
                  <p>VIDEOS REALES Y TELEGRAM VIP.</p>
                </div>
              </div>

              {/* Bottom Right: Video Thumbnail + Collection 2026 */}
              <div className="flex items-end gap-4 self-end animate-fade-up-delay-2">
                <div className="text-right text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em]">
                    COLLECTION
                  </p>
                  <p className="text-[11px] text-white/75">2026</p>
                </div>
                <a
                  href="#new-drops"
                  aria-label="Watch 2026 Collection Preview"
                  className="group relative w-16 h-16 rounded-xl overflow-hidden border border-white/30 shadow-lg block shrink-0"
                >
                  <img
                    src={CATEGORIES[1].image}
                    alt="Collection 2026"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <span className="w-7 h-7 rounded-full bg-white text-[#D90429] flex items-center justify-center pl-0.5 shadow">
                      ▶
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 4-Benefit Bar */}
        <section className="bg-[#FFFFFF] border-b border-neutral-200">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center justify-center sm:justify-start lg:justify-center gap-3.5">
              <Zap className="w-6 h-6 text-[#D90429] stroke-[1.5] shrink-0" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#111111]">
                  ENVÍO POR WHATSAPP
                </p>
                <p className="text-[11px] text-neutral-500">
                  Videos nuevos directos
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start lg:justify-center gap-3.5">
              <Sparkles className="w-6 h-6 text-[#D90429] stroke-[1.5] shrink-0" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#111111]">
                  VIDEOS CON SEGUIDORES
                </p>
                <p className="text-[11px] text-neutral-500">
                  Grabaciones reales sin censura
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start lg:justify-center gap-3.5">
              <Lock className="w-6 h-6 text-[#D90429] stroke-[1.5] shrink-0" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#111111]">
                  GRUPO TELEGRAM VIP
                </p>
                <p className="text-[11px] text-neutral-500">
                  Acceso a todos los videos
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start lg:justify-center gap-3.5">
              <MessageCircleHeart className="w-6 h-6 text-[#D90429] stroke-[1.5] shrink-0" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#111111]">
                  SALIDAS EXCLUSIVAS
                </p>
                <p className="text-[11px] text-neutral-500">
                  Cupos limitados VIP
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. NEW DROPS — Fanned 5-Card Showcase + How It Works */}
        <section
          id="new-drops"
          className="pt-16 sm:pt-20 pb-16 sm:pb-20 bg-[#0A0A0A] text-white border-t border-white/10 overflow-hidden"
        >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
            {/* Fanned 5-Card Showcase */}
            <div className="flex flex-col items-center text-center mb-16">
              <div className="relative w-full max-w-4xl h-[300px] sm:h-[360px] flex items-center justify-center mb-8">
                {NEW_ARRIVALS.slice(0, 5).map((item, idx) => {
                  const total = 5;
                  const diff = ((idx - activeShowcaseIdx + total + 2) % total) - 2;
                  const isCenter = diff === 0;
                  const absDiff = Math.abs(diff);

                  const translateX = diff * 135;
                  const rotate = diff * 7;
                  const scale = isCenter ? 1 : absDiff === 1 ? 0.84 : 0.68;
                  const zIndex = isCenter ? 30 : absDiff === 1 ? 20 : 10;
                  const opacity = isCenter ? 1 : absDiff === 1 ? 0.88 : 0.45;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveShowcaseIdx(idx)}
                      style={{
                        transform: `translateX(${translateX}px) rotate(${rotate}deg) scale(${scale})`,
                        zIndex,
                        opacity,
                      }}
                      className="absolute w-[200px] sm:w-[240px] aspect-square rounded-2xl overflow-hidden border-2 border-white/25 shadow-2xl transition-all duration-500 cursor-pointer bg-neutral-900"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      {isCenter && (
                        <span className="absolute top-3 left-3 bg-[#D90429] text-white text-[10px] font-bold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full">
                          ${item.price.toFixed(0)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D90429] mb-2">
                {CARD_META[NEW_ARRIVALS[activeShowcaseIdx]?.id]?.badge || "EXCLUSIVO"}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white mb-2">
                {NEW_ARRIVALS[activeShowcaseIdx]?.name}
              </h2>
              <p className="text-xs text-neutral-400 max-w-md mb-6">
                Haz clic en cualquier foto del abanico para cambiar o desbloquear acceso inmediato por Telegram / WhatsApp.
              </p>

              <button
                type="button"
                onClick={() => handleAddToBag(NEW_ARRIVALS[activeShowcaseIdx])}
                className="inline-flex items-center gap-3 bg-white text-[#111111] text-xs font-bold uppercase tracking-[0.08em] pl-6 pr-2 py-2 rounded-full hover:bg-[#D90429] hover:text-white transition-colors cursor-pointer group"
              >
                <span>
                  ADQUIRIR POR ${NEW_ARRIVALS[activeShowcaseIdx]?.price.toFixed(0)}
                </span>
                <span className="w-7 h-7 rounded-full bg-[#111111] text-white flex items-center justify-center group-hover:bg-white group-hover:text-[#111111] transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>

                      </div>
        </section>

        
        {/* 5. BROWSE BY CATEGORY — Light/Dark Red Accordion + Right Preview */}
        <section id="categories" className="py-16 sm:py-20 bg-[#F7F6F2] text-[#111111]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="flex items-center -space-x-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#111111]" />
                    <span className="w-3 h-3 rounded-full bg-[#D90429]" />
                  </span>
                  <span className="text-xs font-semibold text-neutral-600">
                    Servicios VIP
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#111111]">
                  CONTENIDO Y{" "}
                  <span className="text-[#D90429]">EXPERIENCIAS VIP</span>
                </h2>
              </div>

              <a
                href="#new-drops"
                className="inline-flex items-center gap-2 bg-[#D90429] text-white text-xs font-bold uppercase tracking-[0.08em] pl-5 pr-2 py-2 rounded-full hover:brightness-110 transition-all self-start sm:self-auto"
              >
                <span>VER TODO</span>
                <span className="w-7 h-7 rounded-full bg-white text-[#111111] flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-3.5">
              {CATEGORIES.map((category, idx) => {
                const isActive = activeCategoryIdx === idx;
                const details = CATEGORY_DETAILS[category.id];
                return (
                  <div
                    key={category.id}
                    onClick={() => setActiveCategoryIdx(idx)}
                    className={`rounded-2xl px-6 sm:px-8 py-5 sm:py-6 transition-all duration-300 cursor-pointer border ${
                      isActive
                        ? "bg-[#111111] text-white border-[#111111] shadow-xl"
                        : "bg-[#FFFFFF] text-[#111111] border-neutral-200 hover:border-[#D90429]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-6 sm:gap-12">
                        <span className="text-xs font-bold tracking-[0.12em] text-[#D90429] shrink-0">
                          0{idx + 1}.
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight">
                          {category.title}
                        </h3>
                      </div>

                      <span className="w-9 h-9 rounded-full bg-[#D90429] text-white flex items-center justify-center shrink-0">
                        <ArrowRight
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isActive ? "rotate-90" : "-rotate-45"
                          }`}
                        />
                      </span>
                    </div>

                    {isActive && details && (
                      <div className="mt-4 pl-10 sm:pl-[72px] pr-4 space-y-3 animate-fade-up">
                        <div className="flex flex-wrap gap-2">
                          {details.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] font-semibold uppercase tracking-[0.08em] px-3 py-1 rounded-full bg-white/10 text-white/90 border border-white/15"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs text-neutral-300 leading-relaxed max-w-xl">
                          {details.description}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[340px] rotate-[2deg] bg-white p-2.5 rounded-2xl shadow-2xl border border-neutral-200 transition-all duration-500">
                  <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-neutral-900">
                    <img
                      src={CATEGORIES[activeCategoryIdx]?.image}
                      alt={CATEGORIES[activeCategoryIdx]?.title}
                      className="w-full h-full object-cover object-center transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <span className="bg-[#D90429] text-white text-[10px] font-bold uppercase tracking-[0.1em] px-3 py-1 rounded-full">
                        0{activeCategoryIdx + 1} •{" "}
                        {CATEGORIES[activeCategoryIdx]?.title}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

          {/* 7. Galería Visual de Fotos */}
        <section className="py-16 sm:py-20 bg-[#0A0A0A] overflow-hidden relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10" />

          <div className="space-y-4">
            {[0, 1, 2].map((row) => (
              <div
                key={row}
                className={
                  row === 1 ? "animate-marquee-reverse" : "animate-marquee"
                }
              >
                {[
                  ...NEW_ARRIVALS,
                  ...NEW_ARRIVALS,
                  ...NEW_ARRIVALS,
                  ...NEW_ARRIVALS,
                ].map((item, idx) => (
                  <div
                    key={`${row}-${item.id}-${idx}`}
                    className="w-28 h-28 sm:w-44 sm:h-44 mr-3 sm:mr-4 rounded-2xl overflow-hidden shrink-0 border border-white/10 bg-neutral-900"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        
        {/* 6B. Catálogo de Cards (Fotos y Videos con Compra por WhatsApp) */}
        <section id="catalogo" className="py-16 sm:py-20 bg-[#FFFFFF] text-[#111111]">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-neutral-200 pb-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D90429] mb-1.5">
                  CATÁLOGO DIRECTO
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#111111]">
                  FOTOS Y VIDEOS <span className="text-[#D90429]">DISPONIBLES</span>
                </h2>
              </div>
              <p className="text-xs text-neutral-500 max-w-xs">
                Pulsa en comprar para enviar un mensaje directo a mi WhatsApp y coordinar tu entrega.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CONTENT_CARDS.map((card) => {
                const whatsappText = encodeURIComponent(
                  `Hola Mehelsita, quiero comprar: "${card.title}" ($${card.price}). ¿Cómo coordinamos el pago y envío?`
                );
                const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`;

                return (
                  <article
                    key={card.id}
                    className="group bg-[#FFFFFF] border border-neutral-200 rounded-2xl overflow-hidden flex flex-col hover:border-[#D90429]/50 hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
                  >
                    <div className="relative aspect-[4/3] bg-neutral-900 overflow-hidden">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-[#0A0A0A]/85 text-white text-[10px] font-bold uppercase tracking-[0.1em] px-2.5 py-1 rounded-full">
                        {card.type}
                      </span>
                      <span className="absolute top-3 right-3 bg-[#D90429] text-white text-xs font-bold px-3 py-1 rounded-full">
                        ${card.price}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-400 mb-1">
                          {card.date}
                        </p>
                        <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[#111111] mb-1.5">
                          {card.title}
                        </h3>
                        <p className="text-xs text-neutral-600 leading-relaxed">
                          {card.description}
                        </p>
                      </div>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-[#111111] text-white text-xs font-bold uppercase tracking-[0.1em] py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-[#D90429] transition-colors"
                      >
                        <span>COMPRAR POR WHATSAPP</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Join the Community CTA */}
        <section className="py-16 sm:py-24 bg-[#0A0A0A] text-white border-t border-white/10">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-end gap-10">
            <div className="sm:text-right">
              <p className="text-xs text-neutral-400 mb-2">Empieza ahora</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight leading-[1.02] mb-6">
                Únete a la
                <br />
                <span className="italic font-normal text-[#D90429]">
                  Comunidad VIP
                </span>
              </h2>
              <button
                type="button"
                onClick={() => setIsBagOpen(true)}
                className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.1em] text-white hover:text-[#D90429] transition-colors cursor-pointer group"
              >
                <span className="border-b border-white/50 pb-0.5 group-hover:border-[#D90429]">
                  Entrar al Telegram
                </span>
                <span className="w-7 h-7 rounded-full bg-white text-[#111111] flex items-center justify-center group-hover:bg-[#D90429] group-hover:text-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 8. Newsletter Bar */}
      <section className="bg-[#0A0A0A] text-white border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-center gap-3.5">
            <Mail className="w-6 h-6 text-[#D90429] stroke-[1.5] shrink-0" />
            <div>
              <h3 className="font-display text-base sm:text-lg font-bold uppercase tracking-[0.06em]">
                RECIBE ALERTAS PRIVADAS
              </h3>
              <p className="text-[11px] text-neutral-400">
                Nuevos videos, packs exclusivos y cupos VIP.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="w-full md:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder="Ingresa tu correo electrónico"
              className="w-full sm:w-80 bg-[#141414] border border-[#2A2A2A] text-white placeholder:text-neutral-500 text-xs px-4 py-3 focus:outline-none focus:border-[#D90429]"
            />
            <button
              type="submit"
              className="bg-[#D90429] text-white text-[11px] font-bold uppercase tracking-[0.1em] px-7 py-3 hover:brightness-110 transition-all cursor-pointer shrink-0"
            >
              {subscribed ? "SUSCRITO" : "SUSCRIBIRME"}
            </button>
          </form>
        </div>
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 pb-5 text-center text-[11px] text-neutral-500">
          Creado por <span className="text-white font-semibold">AlexOD</span>
        </div>
      </section>

      </div>
  );
}
