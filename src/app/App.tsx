import { Component, ReactNode, type TouchEvent as ReactTouchEvent, useEffect, useRef, useState } from "react";

import { cn } from "@/app/components/ui/utils";

import imgHero     from "@/assets/images/858e132d9489ac54e1b2e82292106d60d6b606c5.webp";
import imgBenefit1 from "@/assets/images/b2ffb932af7cfb953123e1b5b298ffa6b0fcb587.webp";
import imgBenefit2 from "@/assets/images/c73b670958f6c99afe5198fcc56cc27d1c4aaa10.webp";
import imgBenefit3 from "@/assets/images/225073fc6075f243f1e9242b9a679ff3ab841a9f.webp";
import imgBenefit4 from "@/assets/images/9d11256bb1b1a8671d84f269438b175546db02a7.webp";
import imgLogo     from "@/assets/images/4cc481542f68c1cf106ddb10c8b4f57e19a7adcf.webp";
import imgChat     from "@/assets/images/chat-testimoni-redacted.webp";
import imgPaketMiniExpressPlus  from "@/assets/images/paket-mini-express-plus.webp";
import imgPaketHomeServicePlus  from "@/assets/images/paket-home-service-plus.webp";
import imgPaketMiniExpress      from "@/assets/images/paket-mini-express.webp";
import imgPaketMiniHomeService  from "@/assets/images/paket-mini-home-service.webp";

// Countdown repeats every 7 days, anchored to a fixed date so every visitor
// sees the same remaining time. When it hits zero a new 7-day cycle starts.
const PROMO_CYCLE_MS = 7 * 24 * 60 * 60 * 1000;
const PROMO_ANCHOR = new Date("2026-09-01T00:00:00+07:00").getTime();

const FORM_URL = "https://forms.gle/W64JHQAeRSWi8hJv8";
const WA_URL   = "https://wa.me/6287815338811";

// ─── Error Boundary ──────────────────────────────────────────────────────────

interface EBState { error: string | null }
class ErrorBoundary extends Component<{ children: ReactNode }, EBState> {
  state: EBState = { error: null };
  static getDerivedStateFromError(e: Error): EBState { return { error: e.message }; }
  render() {
    if (this.state.error)
      return <div className="text-white p-8 text-sm opacity-70">Error: {this.state.error}</div>;
    return this.props.children;
  }
}

// ─── Shared class names ───────────────────────────────────────────────────────
// `font-sans` = Plus Jakarta Sans (via --font-sans in theme.css).

const CARD_CLASS =
  "flex flex-col gap-2.5 rounded-[20px] p-[20px_18px_24px] border border-[rgba(134,239,172,0.3)] " +
  "bg-[linear-gradient(to_bottom,rgba(8,16,69,0.55),rgba(0,49,114,0.35))] " +
  "shadow-[0_8px_28px_rgba(0,0,0,0.45),inset_0_0_0_1.5px_rgba(165,239,255,0.07)]";

const NUM_BOX_CLASS =
  "bg-white text-black rounded-md py-[5px] px-[7px] text-[22px] font-extrabold leading-none min-w-[38px] text-center";
const NUM_LABEL_CLASS =
  "text-[9px] font-semibold text-[rgba(255,255,255,0.6)] uppercase tracking-[1px] mt-[3px]";

// A green solid-color CTA button (Konsultasi Sekarang).
// `pixelEvent` is sent to Meta Pixel 1771848387241512 on click (listener in index.html).
function CtaButton({ href, children, className, pixelEvent }: { href: string; children: ReactNode; className?: string; pixelEvent?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-pixel-event={pixelEvent}
      className={cn(
        "font-sans flex items-center justify-center bg-[#8cc63f] text-[#020717] font-bold text-sm no-underline",
        "rounded-[11px] py-[14px] px-5 w-full max-w-[316px]",
        className,
      )}
    >
      {children}
    </a>
  );
}

// ─── Section: Hero ────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="font-sans flex flex-col items-center text-center p-[32px_24px_12px] gap-[22px] w-full">
      <img src={imgLogo} alt="Resique" className="w-[210px] max-w-[62%] h-auto block" />

      <h1 className="font-sans font-extrabold text-[clamp(28px,9vw,42px)] leading-[1.12] tracking-[-0.8px] m-0 break-words">
        <span className="text-[#cdff8a]">Berapapun Modalmu,</span><br />
        <span className="text-white">Kami Bisa Wujudkan</span><br />
        <span className="text-white">Laundry Impianmu</span>
      </h1>

      <div className="flex gap-2.5 justify-center flex-wrap w-full">
        <a href={FORM_URL} target="_blank" rel="noopener noreferrer" data-pixel-event="AddToWishlist" className="font-sans bg-white text-[#35405f] border border-[#b3bcd5] rounded-lg py-3 px-[18px] font-bold text-sm no-underline shadow-[0_1px_1px_rgba(13,13,18,0.06)] flex-[1_1_140px] max-w-[180px]">Konsultasi Gratis</a>
        <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="font-sans bg-[#8cc63f] text-white border border-[#8cc63f] rounded-lg py-3 px-[18px] font-bold text-sm no-underline shadow-[0_1px_1px_rgba(13,13,18,0.06)] flex-[1_1_140px] max-w-[180px]">Hubungi Kami</a>
      </div>

      <div className="hati-hati-flow bg-[#eed1d1] border-2 border-dashed border-[#ed1600] rounded-lg py-[13px] px-[22px] max-w-[360px] w-full">
        <p className="font-sans font-medium text-[clamp(17px,5.4vw,23px)] leading-[1.25] text-black m-0 break-words">
          <span className="font-extrabold">MODALNYA KAMU TENTUKAN,</span><br />
          <span className="font-extrabold text-[#ed1600]">PAKETNYA RESIQUE SIAPKAN!</span>
        </p>
      </div>

      <div className="font-sans font-medium text-sm leading-[1.55] text-[rgba(255,255,255,0.92)] max-w-[392px] flex flex-col gap-3">
        <p className="m-0"><span className="font-bold text-[#cdff8a]">Resique Supermarket Laundry</span> partner yang tepat untuk setiap tahap pertumbuhan bisnis laundrymu.</p>
      </div>
    </section>
  );
}

// ─── Section: Kata Mereka (chat testimoni) ───────────────────────────────────
// Redaction (competitor/person names) is baked into chat-testimoni-redacted.webp.

function KataMerekaSection() {
  return (
    <section className="font-sans flex flex-col items-center text-center p-[30px_24px_24px] gap-[18px] w-full">
      <h2 className="font-sans font-bold text-[clamp(20px,6vw,24px)] tracking-[-0.46px] text-white m-0">Kata Mereka</h2>
      <img src={imgChat} alt="Testimoni chat member Resique" className="w-full max-w-[330px] h-auto block rounded-xl" />
    </section>
  );
}

// ─── Section: Apalagi (fears checklist) ──────────────────────────────────────

const apalagiFears = [
  "Punya tabungan pas-pasan, takut salah beli mesin abal-abal yang gampang rusak.",
  "Gak tahu cara operasional, gak tahu cara hitung profit, bingung mulai dari mana.",
  "Takut setelah beli paket usaha, supplier-nya hilang dan gak mau bantu kalau ada kendala mesin.",
];

function ApalagiSection() {
  return (
    <section className="font-sans flex flex-col items-stretch w-full">
      <h2 className="font-sans font-bold text-[clamp(19px,5.6vw,24px)] leading-[1.3] text-white text-center m-0 p-[6px_24px_22px]">
        Apalagi, Mau Buka Usaha Laundry Pasti Banyak Takutnya, Kan?
      </h2>
      <div className="bg-[#f5f6f9] flex flex-col gap-[18px] p-[28px_26px] w-full">
        {apalagiFears.map((t, i) => (
          <div key={i} className="flex gap-[14px] items-start text-left">
            <span aria-hidden className="shrink-0 w-6 h-6 rounded-full bg-[#8cc63f] flex items-center justify-center mt-px">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            <p className="font-sans font-normal text-[15px] leading-normal text-[#35405f] m-0">{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Section: Mau Murah (pricing intro + paket slides) ───────────────────────

const paketSlides = [
  { src: imgPaketMiniHomeService, alt: "Paket Mini Home Service — Rp23.000.000" },
  { src: imgPaketHomeServicePlus, alt: "Paket Home Service Plus — Rp29.000.000" },
  { src: imgPaketMiniExpress,     alt: "Paket Mini Express — Rp45.000.000" },
  { src: imgPaketMiniExpressPlus, alt: "Paket Mini Express Plus — Rp47.000.000" },
];

function MauMurahSection() {
  return (
    <section className="font-sans flex flex-col items-center text-center p-[40px_24px_8px] gap-6 w-full">
      <div className="flex flex-col gap-[14px] items-center w-full">
        <h2 className="font-sans font-extrabold text-[clamp(24px,7vw,34px)] leading-[1.12] tracking-[-0.6px] m-0">
          <span className="text-[#cdff8a]">Punya Rencana Bisnis Laundry?</span><br />
          <span className="text-white">Sesuaikan Paket Usaha dengan Kebutuhanmu!</span>
        </h2>
        <div className="font-sans text-white text-base leading-[1.4]">
          <p className="m-0 font-bold">Hanya <span className="text-[#d2ff99]">Resique Supermarket Laundry</span></p>
          <p className="m-0 font-normal">Beragam pilihan paket usaha dengan spesifikasi dan kebutuhan yang bisa disesuaikan</p>
        </div>
      </div>

      <img src={imgLogo} alt="Resique" className="w-[200px] max-w-[58%] h-auto block" />

      <div className="bg-[#d2ff99] border border-black rounded-full py-2.5 px-6 max-w-[374px] w-full">
        <p className="font-sans font-bold text-sm leading-[1.35] text-[#031945] m-0">Pilih Paket Yang Sesuai Dengan Kebutuhan Kamu</p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-[382px] mt-2">
        {paketSlides.map(({ src, alt }) => (
          <img key={alt} src={src} alt={alt} className="w-full h-auto block rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.3)]" />
        ))}
      </div>
    </section>
  );
}

// ─── Section: CTA + Countdown (Promo Berakhir Dalam) ─────────────────────────

function useCountdown(anchor: number, cycleMs: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const elapsed = ((now - anchor) % cycleMs + cycleMs) % cycleMs;
  const total = Math.floor((cycleMs - elapsed) / 1000);
  return [
    { label: "Hari",  value: Math.floor(total / 86400) },
    { label: "Jam",   value: Math.floor((total % 86400) / 3600) },
    { label: "Menit", value: Math.floor((total % 3600) / 60) },
    { label: "Detik", value: total % 60 },
  ];
}

function CtaCountdownSection() {
  const units = useCountdown(PROMO_ANCHOR, PROMO_CYCLE_MS);
  return (
    <section className="font-sans flex justify-center p-[44px_24px] w-full">
      <div className="bg-[linear-gradient(201deg,rgb(83,183,170)_11%,rgb(68,168,99)_56%)] border-2 border-[rgba(255,221,81,0.55)] rounded-3xl p-[36px_24px] max-w-[380px] w-full flex flex-col items-center gap-[26px]">

        {/* Pricing recap */}
        <div className="flex flex-col items-center gap-1.5 w-full">
          <span className="bg-[linear-gradient(to_bottom,#ff5252,#c81616)] text-white font-extrabold text-[11px] tracking-[0.88px] uppercase rounded-full py-1.5 px-[18px]">Harga Spesial 7 Orang Tercepat</span>
          <span className="text-[rgba(255,255,255,0.82)] font-bold text-xs tracking-[0.96px] uppercase mt-1">Start From</span>
          <div className="flex items-start justify-center gap-1">
            <span className="text-white font-bold text-[22px] mt-2">Rp</span>
            <span className="font-extrabold text-[clamp(46px,15vw,64px)] leading-none tracking-[-2px] bg-[linear-gradient(93deg,#ffcf61,#ffe6ad)] bg-clip-text text-transparent [-webkit-text-fill-color:transparent]">23JUTAAN</span>
          </div>
          <span className="bg-[#ffdd51] text-[#0c0c0c] font-extrabold text-[12.5px] tracking-[0.25px] rounded-full py-[7px] px-3.5 border border-[rgba(34,197,94,0.45)]">Mulai Bisnis Laundry Sekarang!</span>
        </div>

        {/* Countdown */}
        <div className="bg-[linear-gradient(to_bottom,#247668,#14453d)] rounded-[15px] max-w-[316px] w-full p-[15px_13px] flex flex-col items-center gap-2.5">
          <span className="text-white font-extrabold text-[9.5px] tracking-[1.6px] uppercase">Promo Berakhir Dalam</span>
          <div className="flex items-start justify-center gap-1.5">
            {units.map((u, i) => (
              <div key={u.label} className="flex items-start gap-1.5">
                <div className="flex flex-col items-center">
                  <span className={NUM_BOX_CLASS}>{String(u.value).padStart(2, "0")}</span>
                  <span className={NUM_LABEL_CLASS}>{u.label}</span>
                </div>
                {i < units.length - 1 && (
                  <span className="h-[34px] flex items-center text-xl font-bold text-[rgba(255,255,255,0.35)]">:</span>
                )}
              </div>
            ))}
          </div>
          <p className="m-0 text-white font-semibold text-[11px]">
            Slot tinggal <span className="font-extrabold text-[#ff5555]">2</span> dari 7
          </p>
        </div>

        <CtaButton href={FORM_URL} pixelEvent="AddToWishlist">Konsultasi Sekarang</CtaButton>
      </div>
    </section>
  );
}

// ─── Section: Kenapa Resique? ─────────────────────────────────────────────────

const kenapaFeatures = [
  { icon:"💰", green:"Paket Usaha bisa disesuaikan",              white:"dengan modalmu!",                        desc:"Kami bisa mewujudkan laundry impian dengan menyesuaikan kebutuhanmu." },
  { icon:"🔧", green:"After Sales Support,",                       white:"Maintenance & Teknisi Kami siap bantu!",  desc:"After Sales Resique selalu aktif dan responsif. Mulai dari konsultasi, maintenance, hingga bimbingan — kami siap bantu." },
  { icon:"📦", white:"Distributor Resmi",                         green:"Harga Lebih Terjangkau",                 desc:"Sebagai distributor resmi, harga yang kami tawarkan lebih kompetitif dibanding reseller biasa." },
  { icon:"🎁", white:"Annual reward untuk top spender",           green:"Program RMC banyak Diskonnya!",           desc:"Lebih hemat dengan Resique Member Card dan dapatkan benefit menarik di setiap transaksi plus hadiah tahunan." },
  { icon:"🚚", white:"Pengiriman di Seluruh Indonesia",           green:"Ada yang Free Ongkir!",                  desc:"Ada 7 Cabang Resique yang tersebar di seluruh Indonesia." },
];

function KenapaCard({ f }: { f: typeof kenapaFeatures[0] }) {
  return (
    <div className={CARD_CLASS}>
      <div className="text-[28px] leading-none">{f.icon}</div>
      <div className="font-sans font-extrabold text-lg leading-[1.3]">
        {f.green && <span className="text-[#d2ff99]">{f.green}<br /></span>}
        {f.white && <span className="text-white">{f.white}</span>}
      </div>
      <p className="font-sans font-medium text-[13px] leading-[1.6] text-[rgba(255,255,255,0.72)] m-0">
        {f.desc}
      </p>
    </div>
  );
}

function KenapaResiqueSection() {
  return (
    <div className="font-sans bg-[linear-gradient(to_bottom,#003172,#00060e)] w-full p-[48px_24px_64px] flex flex-col items-center gap-8">
      <div className="text-center">
        <h2 className="font-sans text-[30px] font-extrabold tracking-[-0.3px] leading-[1.05] m-0 mb-2 text-white">
          {"Kenapa "}<span className="text-[#cdff8a]">Resique?</span>
        </h2>
        <p className="font-sans text-sm font-medium text-[rgba(255,255,255,0.7)] m-0">
          Alasan kenapa Resique beda dari penjual paket lainnya.
        </p>
      </div>
      <div className="w-full rounded-[20px] overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.5)]">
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
      <div className="font-sans font-extrabold text-lg leading-[1.35]">
        {item.yellow && <span className="text-[#ffd500]">{item.yellow}<br /></span>}
        {item.green  && <span className="text-[#d8ffa4]">{item.green }<br /></span>}
        {item.white  && <span className="text-white">{item.white }</span>}
      </div>
      <p className="font-sans font-medium text-[13px] leading-[1.6] text-[rgba(255,255,255,0.72)] m-0">
        {item.desc}
      </p>
      <div className="bg-[rgba(0,0,0,0.25)] rounded-xl overflow-hidden p-[12px_10px_10px]">
        <img src={item.img} alt="" className="w-full rounded-lg block" />
      </div>
      {item.badge && (
        <div className="flex justify-center mt-1">
          <span className="font-sans font-extrabold text-[13px] text-[#1a1300] bg-[#d8ffa4] rounded-full py-2 px-5 shadow-[0_6px_9px_rgba(225,197,84,0.4),inset_0_-2px_0_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.45)]">
            {item.badge}
          </span>
        </div>
      )}
    </div>
  );
}

function BenefitLainnyaSection() {
  return (
    <div className="font-sans bg-[linear-gradient(to_bottom,#001a3d,#00060e)] w-full p-[48px_24px_40px] flex flex-col items-center gap-8">
      <div className="text-center flex flex-col gap-2">
        <h2 className="font-sans text-[30px] font-extrabold tracking-[-0.3px] leading-[1.05] m-0 text-white">
          Ditambah Benefit Lainnya
        </h2>
        <p className="font-sans text-sm font-medium text-[rgba(255,255,255,0.7)] m-0">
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
            ? "border-2 border-[#cdff8a] shadow-[0_0_30px_rgba(205,255,138,0.55)]"
            : "border border-[rgba(255,255,255,0.08)]",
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
    <section className="font-sans bg-[linear-gradient(to_bottom,#001a3d,#00060e)] flex flex-col items-center text-center gap-6 p-[44px_0_48px] w-full overflow-hidden">

      <h2 className="font-sans font-extrabold text-[clamp(24px,7.5vw,32px)] leading-[1.15] text-white m-0 px-6">
        Dan ini kata <span className="text-[#cdff8a]">500+ member</span> Resique
      </h2>

      <div className="flex items-center justify-center gap-2 text-[rgba(255,255,255,0.75)] px-6">
        <button type="button" onClick={() => go(active - 1)} aria-label="Video sebelumnya" className="text-lg leading-none disabled:opacity-30" disabled={active === 0}>‹</button>
        <span className="font-medium text-[15px]">Geser untuk lihat semua video</span>
        <button type="button" onClick={() => go(active + 1)} aria-label="Video berikutnya" className="text-lg leading-none disabled:opacity-30" disabled={active === n - 1}>›</button>
      </div>

      <p className="font-sans font-bold text-[clamp(17px,5vw,20px)] m-0 px-6">
        <span className="text-[#8cc63f]">Dengar langsung</span> <span className="text-white">dari mereka:</span>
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
              i === active ? "w-6 bg-[#cdff8a]" : "w-2 bg-[rgba(255,255,255,0.25)]",
            )}
          />
        ))}
      </div>

      <h2 className="font-sans font-extrabold text-[clamp(22px,7vw,28px)] leading-[1.2] text-white m-0 mt-2 px-6">
        Mereka udah buktikan,<br />
        sekarang giliran <span className="text-[#d2ff99]">Anda.</span>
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
    <div className="font-sans w-full bg-[#02113a] flex flex-col overflow-x-hidden">
      <style>{`
        @keyframes heroPulse { from { transform: scale(0.94); } to { transform: scale(1); } }
        .hati-hati-flow { animation: heroPulse 1s cubic-bezier(0,0,0.58,1) infinite alternate; transform-origin:center center; }
        @media (prefers-reduced-motion: reduce) { .hati-hati-flow { animation:none; transform:none; } }
      `}</style>

      <HeroSection />
      <KataMerekaSection />
      <ApalagiSection />
      <MauMurahSection />
      <CtaCountdownSection />
      <KenapaResiqueSection />
      <BenefitLainnyaSection />
      <PenutupSection />
    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#02113a] flex justify-center">
      <div className="w-full max-w-[480px]">
        <ErrorBoundary>
          <ResiqueFlow />
        </ErrorBoundary>
      </div>
    </div>
  );
}
