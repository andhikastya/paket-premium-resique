import { Component, ReactNode, type TouchEvent as ReactTouchEvent, useEffect, useRef, useState } from "react";

import { cn } from "@/app/components/ui/utils";

import imgHero     from "@/assets/images/858e132d9489ac54e1b2e82292106d60d6b606c5.webp";
import imgBenefit1 from "@/assets/images/b2ffb932af7cfb953123e1b5b298ffa6b0fcb587.webp";
import imgBenefit2 from "@/assets/images/c73b670958f6c99afe5198fcc56cc27d1c4aaa10.webp";
import imgBenefit3 from "@/assets/images/225073fc6075f243f1e9242b9a679ff3ab841a9f.webp";
import imgBenefit4 from "@/assets/images/9d11256bb1b1a8671d84f269438b175546db02a7.webp";
import imgLogo     from "@/assets/images/logo-resique-color.webp";
import imgPaketProfessional     from "@/assets/images/paket-professional.webp";
import imgPaketProfessionalPlus from "@/assets/images/paket-professional-plus.webp";
import imgPaketProfessionalPro  from "@/assets/images/paket-professional-pro.webp";
import imgPaketBusiness         from "@/assets/images/paket-business.webp";
import imgPaketBusinessPlus     from "@/assets/images/paket-business-plus.webp";
import imgPaketBusinessPro      from "@/assets/images/paket-business-pro.webp";

const FORM_URL = "https://forms.gle/W64JHQAeRSWi8hJv8";
const WA_URL   = "https://wa.me/6287815338811";

// ─── Error Boundary ──────────────────────────────────────────────────────────

interface EBState { error: string | null }
class ErrorBoundary extends Component<{ children: ReactNode }, EBState> {
  state: EBState = { error: null };
  static getDerivedStateFromError(e: Error): EBState { return { error: e.message }; }
  render() {
    if (this.state.error)
      return <div className="text-[#111] p-8 text-sm opacity-70">Error: {this.state.error}</div>;
    return this.props.children;
  }
}

// ─── Shared class names ───────────────────────────────────────────────────────
// `font-sans` = Plus Jakarta Sans (via --font-sans in theme.css).

// White minimal style (ref: heymale.id): white surfaces, black type, thin gray
// borders, black uppercase buttons. Brand green kept only as a small accent.
const INK = "text-[#1e1e5c]";          // Resique navy (from logo) for titles
const ACCENT = "text-[#4f8f1c]";
const LOGO_CLASS = "h-auto block";

const CARD_CLASS =
  "flex flex-col gap-2.5 rounded-lg p-[20px_18px_22px] bg-white border border-[#e7eaec]";

const SECTION_TITLE_CLASS =
  "font-sans font-extrabold uppercase tracking-[0.04em] text-[clamp(22px,6.4vw,28px)] leading-[1.15] text-[#1e1e5c] m-0";

// Primary CTA button (Konsultasi Sekarang): solid black, uppercase.
// `pixelEvent` is sent to Meta Pixel 1771848387241512 on click (listener in index.html).
function CtaButton({ href, children, className, pixelEvent }: { href: string; children: ReactNode; className?: string; pixelEvent?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-pixel-event={pixelEvent}
      className={cn(
        "font-sans flex items-center justify-center bg-[#111111] text-white font-bold text-[13px] uppercase tracking-[0.12em] no-underline",
        "rounded-lg py-[15px] px-5 w-full max-w-[316px] transition-colors hover:bg-[#333333]",
        className,
      )}
    >
      {children}
    </a>
  );
}

// Card title: with 2+ lines the first is green and the rest Resique navy;
// a single line is navy.
function TitleLines({ lines }: { lines: (string | undefined)[] }) {
  const ls = lines.filter(Boolean) as string[];
  return (
    <>
      {ls.map((t, i) => (
        <span key={i} className={ls.length > 1 && i === 0 ? ACCENT : INK}>
          {t}{i < ls.length - 1 && <br />}
        </span>
      ))}
    </>
  );
}

// ─── Section: Hero ────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="font-sans flex flex-col items-center text-center p-[32px_24px_28px] gap-[22px] w-full bg-white">
      <img src={imgLogo} alt="Resique" className={cn("w-[180px] max-w-[55%]", LOGO_CLASS)} />

      <h1 className="font-sans font-extrabold uppercase text-[clamp(24px,7.4vw,34px)] leading-[1.12] tracking-[0.01em] m-0 break-words text-[#1e1e5c]">
        Pilih Paket, Langsung Buka Laundry.<br />
        <span className={ACCENT}>Mulai dari Rp100 Jutaan.</span>
      </h1>

      <div className="flex gap-2.5 justify-center flex-wrap w-full">
        <a href={FORM_URL} target="_blank" rel="noopener noreferrer" data-pixel-event="AddToWishlist" className="font-sans bg-white text-[#111111] border border-[#111111] rounded-lg py-3 px-3 font-bold text-[12px] uppercase tracking-[0.06em] whitespace-nowrap no-underline flex-[1_1_140px] max-w-[180px]">Konsultasi Gratis</a>
        <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="font-sans bg-[#111111] text-white border border-[#111111] rounded-lg py-3 px-3 font-bold text-[12px] uppercase tracking-[0.06em] whitespace-nowrap no-underline flex-[1_1_140px] max-w-[180px]">Hubungi Kami</a>
      </div>

      <div className="hati-hati-flow bg-[#f7f7f7] border border-[#e7eaec] rounded-lg py-[16px] px-[22px] max-w-[360px] w-full">
        <p className="font-sans font-medium text-[clamp(16px,4.8vw,20px)] leading-[1.3] text-[#1e1e5c] m-0 break-words">
          <span className="font-extrabold">Pilihan Mesin yang Sudah Terkurasi oleh <span className={ACCENT}>Tim R&amp;D Expert Laundry</span></span>
        </p>
        <p className="font-sans font-medium text-[clamp(13px,3.8vw,15px)] leading-[1.4] text-[#6b7280] mt-2 mb-0">
          Merek Terpercaya. Mesin Terkurasi. Tepat untuk Usaha Laundry Anda.
        </p>
      </div>

      <div className="font-sans font-medium text-sm leading-[1.55] text-[#6b7280] max-w-[392px] flex flex-col gap-3">
        <p className="m-0"><span className="font-bold text-[#1e1e5c]">Resique Supermarket Laundry</span> partner yang tepat untuk setiap tahap pertumbuhan bisnis laundrymu.</p>
      </div>
    </section>
  );
}

// ─── Section: Mau Murah (pricing intro + paket slides) ───────────────────────

const paketSlides = [
  { src: imgPaketProfessional,     alt: "Paket Professional — Rp197.000.000" },
  { src: imgPaketProfessionalPlus, alt: "Paket Professional Plus — Rp210.000.000" },
  { src: imgPaketProfessionalPro,  alt: "Paket Professional Pro — Rp217.000.000" },
  { src: imgPaketBusiness,         alt: "Paket Business — Rp230.000.000" },
  { src: imgPaketBusinessPlus,     alt: "Paket Business Plus — Rp299.000.000" },
  { src: imgPaketBusinessPro,      alt: "Paket Business Pro — Rp359.000.000" },
];

function MauMurahSection() {
  return (
    <section className="font-sans flex flex-col items-center text-center p-[40px_24px_8px] gap-6 w-full bg-white border-t border-[#e7eaec]">
      <div className="flex flex-col gap-[14px] items-center w-full">
        <h2 className={SECTION_TITLE_CLASS}>
          <span className={ACCENT}>Dengan Modal yang Anda Siapkan,</span><br />
          Paket Laundry Seperti Apa yang Bisa Anda Dapatkan?
        </h2>
        <div className="font-sans text-[#6b7280] text-[15px] leading-[1.5]">
          <p className="m-0 font-bold text-[#1e1e5c]">Hanya <span className={ACCENT}>Resique Supermarket Laundry</span></p>
          <p className="m-0 font-normal">Pilihan Mesin dan Perlengkapan Laundry sudah terkurasi oleh Laundry Expert Specialist</p>
        </div>
      </div>

      <img src={imgLogo} alt="Resique" className={cn("w-[160px] max-w-[50%]", LOGO_CLASS)} />

      <p className="font-sans font-bold uppercase tracking-[0.12em] text-[12px] leading-[1.4] text-[#1e1e5c] m-0 max-w-[374px]">Pilih Paket Yang Sesuai Dengan Kebutuhan Kamu</p>

      <div className="flex flex-col gap-4 w-full max-w-[382px] mt-2">
        {paketSlides.map(({ src, alt }) => (
          <img key={alt} src={src} alt={alt} className="w-full h-auto block rounded-lg border border-[#e7eaec]" />
        ))}
      </div>
    </section>
  );
}

// ─── Section: CTA Konsultasi ─────────────────────────────────────────────────

function CtaSection() {
  return (
    <section className="font-sans flex justify-center p-[36px_24px] w-full bg-white">
      <CtaButton href={FORM_URL} pixelEvent="AddToWishlist">Konsultasi Sekarang</CtaButton>
    </section>
  );
}

// ─── Section: Kenapa Resique? ─────────────────────────────────────────────────

const kenapaFeatures: { icon: string; green?: string; white?: string; desc: string }[] = [
  { icon:"💰", green:"Paket Usaha bisa disesuaikan",              white:"dengan modalmu!",                        desc:"Kami bisa mewujudkan laundry impian dengan menyesuaikan kebutuhanmu." },
  { icon:"🔧", green:"After Sales Support,",                       white:"Maintenance & Teknisi Kami siap bantu!",  desc:"After Sales Resique selalu aktif dan responsif. Mulai dari konsultasi, maintenance, hingga bimbingan — kami siap bantu." },
  { icon:"🤝", green:"Integrated Business Growth Ecosystem",      desc:"Solusi kebutuhan laundry yang didukung oleh ekosistem Apique Group, mulai dari Laundry Expert Specialist (LES), Apique Community, serta trainer profesional." },
  { icon:"🏅", green:"Value-Added Membership",                     desc:"Member benefit, tier education, loyalty program." },
  { icon:"✅", green:"Expert-Curated Products",                    desc:"Produk yang dikurasi oleh tim expert laundry berdasarkan kebutuhan operasional bisnis." },
];

function KenapaCard({ f }: { f: typeof kenapaFeatures[0] }) {
  return (
    <div className={CARD_CLASS}>
      <div className="text-[26px] leading-none">{f.icon}</div>
      <div className="font-sans font-extrabold text-[17px] leading-[1.3]">
        <TitleLines lines={[f.green, f.white]} />
      </div>
      <p className="font-sans font-medium text-[13px] leading-[1.6] text-[#6b7280] m-0">
        {f.desc}
      </p>
    </div>
  );
}

function KenapaResiqueSection() {
  return (
    <div className="font-sans bg-[#f7f7f7] border-t border-[#e7eaec] w-full p-[48px_24px_56px] flex flex-col items-center gap-8">
      <div className="text-center">
        <h2 className={cn(SECTION_TITLE_CLASS, "mb-2")}>
          {"Kenapa "}<span className={ACCENT}>Resique?</span>
        </h2>
        <p className="font-sans text-sm font-medium text-[#6b7280] m-0">
          Alasan kenapa Resique beda dari penjual paket lainnya.
        </p>
      </div>
      <div className="w-full rounded-lg overflow-hidden border border-[#e7eaec]">
        <img src={imgHero} alt="Resique laundry machines" className="w-full block object-cover" />
      </div>
      <div className="flex flex-col gap-4 w-full">
        {kenapaFeatures.map((f, i) => <KenapaCard key={i} f={f} />)}
      </div>
    </div>
  );
}

// ─── Section: Ditambah Benefit Lainnya ───────────────────────────────────────

interface BenefitItem { img:string; yellow?:string; green?:string; white?:string; desc:string; badge?:string }

const benefitItems: BenefitItem[] = [
  { img:imgBenefit1, white:"Bukan cuma beli langsung ditinggal",  green:"Dibimbing dan ditemenin sama pakarnya!",   desc:"Anda bisa akses mentoring dan bimbingan dari mentor berpengalaman. Tanya jawab di Grup harian, sampai live session bulanan." },
  { img:imgBenefit2, green:"Garansi Pengiriman,",                   white:"Mesin Rusak saat dikirim? Kami Ganti!",   desc:"Tidak perlu khawatir untuk pengiriman di Seluruh Indonesia — kami tanggung sepenuhnya." },
  { img:imgBenefit3, yellow:"Free Akses selamanya —",               green:"Grup Community aktif setiap hari!",       desc:"Anda mendapatkan akses Grup Community untuk belajar dan tanya jawab yang langsung dijawab oleh Pakarnya!", badge:"Senilai Rp1.500.000" },
  { img:imgBenefit4, yellow:"Free Akses Mentoring Bulanan",         green:"langsung dengan Pak Apik Primadya",       desc:"Bukan cuma beli langsung ditinggal tapi dibimbing dan ditemenin sama pakarnya langsung!", badge:"Senilai Rp4.500.000" },
];

function BenefitCard({ item }: { item: BenefitItem }) {
  return (
    <div className={CARD_CLASS}>
      <div className="font-sans font-extrabold text-[17px] leading-[1.35]">
        <TitleLines lines={[item.yellow, item.green, item.white]} />
      </div>
      <p className="font-sans font-medium text-[13px] leading-[1.6] text-[#6b7280] m-0">
        {item.desc}
      </p>
      <div className="bg-[#f7f7f7] rounded-lg overflow-hidden p-[12px_10px_10px]">
        <img src={item.img} alt="" className="w-full rounded-lg block" />
      </div>
      {item.badge && (
        <div className="flex justify-center mt-1">
          <span className="font-sans font-bold text-[12px] uppercase tracking-[0.08em] text-white bg-[#111111] rounded-full py-2 px-5">
            {item.badge}
          </span>
        </div>
      )}
    </div>
  );
}

function BenefitLainnyaSection() {
  return (
    <div className="font-sans bg-white border-t border-[#e7eaec] w-full p-[48px_24px_40px] flex flex-col items-center gap-8">
      <div className="text-center flex flex-col gap-2">
        <h2 className={SECTION_TITLE_CLASS}>
          Ditambah Benefit Lainnya
        </h2>
        <p className="font-sans text-sm font-medium text-[#6b7280] m-0">
          alasan kenapa pelanggan ujung-ujungnya ke Resique
        </p>
      </div>
      <div className="flex flex-col gap-5 w-full">
        {benefitItems.map((item, i) => <BenefitCard key={i} item={item} />)}
      </div>
    </div>
  );
}

// ─── Section: Penutup / Testimonial (video carousel) ─────────────────────────

const testimonialVideos = [
  { id: "DB3-gwA9KjI", label: "Rekomendasi RSL" },
  { id: "VXHADO3EOFY", label: "Testimoni member Resique 1" },
  { id: "LusAcJRonFo", label: "Testimoni member Resique 2" },
  { id: "3vwI5_Jym60", label: "Testimoni member Resique 3" },
];

const CARD_W = 236;               // px — width of a single video card
const CARD_GAP = 18;              // px — gap between cards
const STEP = CARD_W + CARD_GAP;   // px — distance to advance per slide

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function VideoCard({
  v,
  active,
  onActivate,
}: {
  v: (typeof testimonialVideos)[number];
  active: boolean;
  onActivate: () => void;
}) {
  const [playing, setPlaying] = useState(false);

  // Stop playback when the card is slid away from the center.
  useEffect(() => { if (!active) setPlaying(false); }, [active]);

  return (
    <div
      className="shrink-0 transition-all duration-300 ease-out"
      style={{ width: CARD_W, transform: active ? "scale(1)" : "scale(0.84)", opacity: active ? 1 : 0.45 }}
    >
      <button
        type="button"
        onClick={() => (active ? setPlaying(true) : onActivate())}
        aria-label={active ? `Putar video: ${v.label}` : `Lihat video: ${v.label}`}
        className={cn(
          "relative block w-full aspect-[9/16] rounded-[26px] overflow-hidden bg-black cursor-pointer p-0",
          active
            ? "border-2 border-[#111111] shadow-[0_10px_28px_rgba(0,0,0,0.18)]"
            : "border border-[#e7eaec]",
        )}
      >
        {playing && active ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${v.id}?autoplay=1&playsinline=1&rel=0`}
            title={v.label}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <>
            <img
              src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
              alt={v.label}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.15)]">
              <PlayIcon className="w-14 h-14 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]" />
            </span>
          </>
        )}
      </button>
    </div>
  );
}

function PenutupSection() {
  const [active, setActive] = useState(0);
  const n = testimonialVideos.length;
  const touchX = useRef<number | null>(null);

  const go = (i: number) => setActive(Math.max(0, Math.min(n - 1, i)));

  const onTouchStart = (e: ReactTouchEvent) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: ReactTouchEvent) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <section className="font-sans bg-[#f7f7f7] border-t border-[#e7eaec] flex flex-col items-center text-center gap-6 p-[44px_0_48px] w-full overflow-hidden">

      <h2 className={cn(SECTION_TITLE_CLASS, "px-6")}>
        Dan ini kata <span className={ACCENT}>500+ member</span> Resique
      </h2>

      <div className="flex items-center justify-center gap-2 text-[#6b7280] px-6">
        <button type="button" onClick={() => go(active - 1)} aria-label="Video sebelumnya" className="text-lg leading-none disabled:opacity-30" disabled={active === 0}>‹</button>
        <span className="font-medium text-[15px]">Geser untuk lihat semua video</span>
        <button type="button" onClick={() => go(active + 1)} aria-label="Video berikutnya" className="text-lg leading-none disabled:opacity-30" disabled={active === n - 1}>›</button>
      </div>

      <p className="font-sans font-bold text-[clamp(17px,5vw,20px)] m-0 px-6">
        <span className={ACCENT}>Dengar langsung</span> <span className={INK}>dari mereka:</span>
      </p>

      {/* Video carousel */}
      <div className="relative w-full overflow-hidden py-4" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div
          className="flex items-center transition-transform duration-300 ease-out"
          style={{
            gap: CARD_GAP,
            paddingLeft: `calc(50% - ${CARD_W / 2}px)`,
            paddingRight: `calc(50% - ${CARD_W / 2}px)`,
            transform: `translateX(-${active * STEP}px)`,
          }}
        >
          {testimonialVideos.map((v, i) => (
            <VideoCard key={v.id} v={v} active={i === active} onActivate={() => go(i)} />
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2">
        {testimonialVideos.map((v, i) => (
          <button
            key={v.id}
            type="button"
            onClick={() => go(i)}
            aria-label={`Ke video ${i + 1}`}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              i === active ? "w-6 bg-[#111111]" : "w-2 bg-[#d1d5db]",
            )}
          />
        ))}
      </div>

      <h2 className={cn(SECTION_TITLE_CLASS, "mt-2 px-6")}>
        Mereka udah buktikan,<br />
        sekarang giliran <span className={ACCENT}>Anda.</span>
      </h2>
      <div className="flex justify-center w-full px-6">
        <CtaButton href={FORM_URL} pixelEvent="AddToWishlist">Konsultasi Sekarang</CtaButton>
      </div>
    </section>
  );
}

// ─── Pure-flow landing page (zero position:absolute, flexbox only) ───────────

function ResiqueFlow() {
  return (
    <div className="font-sans w-full bg-white flex flex-col overflow-x-hidden">
      <style>{`
        @keyframes heroPulse { from { transform: scale(0.97); } to { transform: scale(1); } }
        .hati-hati-flow { animation: heroPulse 1s cubic-bezier(0,0,0.58,1) infinite alternate; transform-origin:center center; }
        @media (prefers-reduced-motion: reduce) { .hati-hati-flow { animation:none; transform:none; } }
      `}</style>

      <HeroSection />
      <MauMurahSection />
      <CtaSection />
      <KenapaResiqueSection />
      <BenefitLainnyaSection />
      <PenutupSection />
    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#f2f2f2] flex justify-center">
      <div className="w-full max-w-[480px] bg-white">
        <ErrorBoundary>
          <ResiqueFlow />
        </ErrorBoundary>
      </div>
    </div>
  );
}
