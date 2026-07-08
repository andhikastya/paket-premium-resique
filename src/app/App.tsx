import { Component, ReactNode, useEffect, useState } from "react";

import imgHero     from "@/assets/images/858e132d9489ac54e1b2e82292106d60d6b606c5.webp";
import imgBenefit1 from "@/assets/images/b2ffb932af7cfb953123e1b5b298ffa6b0fcb587.webp";
import imgBenefit2 from "@/assets/images/c73b670958f6c99afe5198fcc56cc27d1c4aaa10.webp";
import imgBenefit3 from "@/assets/images/225073fc6075f243f1e9242b9a679ff3ab841a9f.webp";
import imgBenefit4 from "@/assets/images/9d11256bb1b1a8671d84f269438b175546db02a7.webp";
import imgLogo     from "@/assets/images/4cc481542f68c1cf106ddb10c8b4f57e19a7adcf.webp";
import imgChat     from "@/assets/images/chat-testimoni-redacted.webp";
import imgSlide2   from "@/assets/images/890844e18ec7c32c7f8b9fbb8dfadaac310bcc1e.webp";
import imgSlide3   from "@/assets/images/047bdecdca93f9c5f3d97feace7fdad8b697c65c.webp";
import imgSlide4   from "@/assets/images/9891d03bced66905c49a2f5515656783593295b8.webp";
import imgSlide5   from "@/assets/images/8806db3a4f4c83d44f2a5c2f4bea6321ed4b3a28.webp";

const DESIGN_WIDTH = 480;
const PROMO_END    = new Date("2026-07-09T23:59:59+07:00").getTime();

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

// ─── Shared styles ────────────────────────────────────────────────────────────

const fontBase: React.CSSProperties = { fontFamily: "'Plus Jakarta Sans', sans-serif" };
const fontInter: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };

const cardStyle: React.CSSProperties = {
  background   : "linear-gradient(to bottom, rgba(8,16,69,0.55), rgba(0,49,114,0.35))",
  border       : "1px solid rgba(134,239,172,0.3)",
  borderRadius : 20,
  padding      : "20px 18px 24px",
  display      : "flex",
  flexDirection: "column",
  gap          : 10,
  boxShadow    : "0 8px 28px rgba(0,0,0,0.45), inset 0 0 0 1.5px rgba(165,239,255,0.07)",
};

// A green solid-color CTA button (Konsultasi Sekarang).
function CtaButton({ href, children, style }: { href: string; children: ReactNode; style?: React.CSSProperties }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        ...fontInter, display:"flex", alignItems:"center", justifyContent:"center",
        background:"#8cc63f", color:"#020717", fontWeight:700, fontSize:14, textDecoration:"none",
        borderRadius:11, padding:"14px 20px", width:"100%", maxWidth:316, boxSizing:"border-box",
        ...style,
      }}
    >
      {children}
    </a>
  );
}

// ─── Section: Hero ────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section style={{ ...fontBase, display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", padding:"32px 24px 12px", gap:22, width:"100%", boxSizing:"border-box" }}>
      <img src={imgLogo} alt="Resique" style={{ width:210, maxWidth:"62%", height:"auto", display:"block" }} />

      <h1 style={{ ...fontBase, fontWeight:800, fontSize:"clamp(28px,9vw,42px)", lineHeight:1.12, letterSpacing:"-0.8px", margin:0, overflowWrap:"break-word" }}>
        <span style={{ color:"#cdff8a" }}>Gak Perlu Modal Ratusan Juta</span><br />
        <span style={{ color:"#ffffff" }}>Buat Punya</span><br />
        <span style={{ color:"#ffffff" }}>Bisnis Laundry !!!</span>
      </h1>

      <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap", width:"100%" }}>
        <a href={FORM_URL} target="_blank" rel="noopener noreferrer" style={{ ...fontInter, background:"#ffffff", color:"#35405f", border:"1px solid #b3bcd5", borderRadius:8, padding:"12px 18px", fontWeight:700, fontSize:14, textDecoration:"none", boxShadow:"0 1px 1px rgba(13,13,18,0.06)", flex:"1 1 140px", maxWidth:180 }}>Konsultasi Gratis</a>
        <a href={WA_URL} target="_blank" rel="noopener noreferrer" style={{ ...fontInter, background:"#8cc63f", color:"#ffffff", border:"1px solid #8cc63f", borderRadius:8, padding:"12px 18px", fontWeight:700, fontSize:14, textDecoration:"none", boxShadow:"0 1px 1px rgba(13,13,18,0.06)", flex:"1 1 140px", maxWidth:180 }}>Hubungi Kami</a>
      </div>

      <div className="hati-hati-flow" style={{ background:"#eed1d1", border:"2px dashed #ed1600", borderRadius:8, padding:"13px 22px", maxWidth:360, width:"100%", boxSizing:"border-box" }}>
        <p style={{ ...fontBase, fontWeight:500, fontSize:"clamp(17px,5.4vw,23px)", lineHeight:1.25, color:"#000000", margin:0, overflowWrap:"break-word" }}>
          {"Tapi, "}<span style={{ fontWeight:800, color:"#ed1600" }}>HATI-HATI</span><br />
          kalau ditawari harga terlalu murah.
        </p>
      </div>

      <div style={{ ...fontBase, fontWeight:500, fontSize:14, lineHeight:1.55, color:"rgba(255,255,255,0.92)", maxWidth:392, display:"flex", flexDirection:"column", gap:12 }}>
        <p style={{ margin:0, fontStyle:"italic" }}>Selisih harga 3-5 juta terlihat besar di awal.</p>
        <p style={{ margin:0 }}>Tapi mesin yang rusak di bulan ke-3, dan supplier Anda hilang saat Anda butuh bantuan.</p>
        <p style={{ margin:0, fontWeight:700, color:"#cdff8a" }}>itu alasan yang bikin banyak orang akhirnya ke Resique !</p>
      </div>
    </section>
  );
}

// ─── Section: Kata Mereka (chat testimoni) ───────────────────────────────────
// Redaction (competitor/person names) is baked into chat-testimoni-redacted.webp.

function KataMerekaSection() {
  return (
    <section style={{ ...fontBase, display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", padding:"30px 24px 24px", gap:18, width:"100%", boxSizing:"border-box" }}>
      <h2 style={{ ...fontBase, fontWeight:700, fontSize:"clamp(20px,6vw,24px)", letterSpacing:"-0.46px", color:"#ffffff", margin:0 }}>Kata Mereka</h2>
      <img src={imgChat} alt="Testimoni chat member Resique" style={{ width:"100%", maxWidth:330, height:"auto", display:"block", borderRadius:12 }} />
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
    <section style={{ ...fontBase, display:"flex", flexDirection:"column", alignItems:"stretch", width:"100%", boxSizing:"border-box" }}>
      <h2 style={{ ...fontInter, fontWeight:700, fontSize:"clamp(19px,5.6vw,24px)", lineHeight:1.3, color:"#ffffff", textAlign:"center", margin:0, padding:"6px 24px 22px" }}>
        Apalagi, Mau Buka Usaha Laundry Pasti Banyak Takutnya, Kan?
      </h2>
      <div style={{ background:"#f5f6f9", display:"flex", flexDirection:"column", gap:18, padding:"28px 26px", width:"100%", boxSizing:"border-box" }}>
        {apalagiFears.map((t, i) => (
          <div key={i} style={{ display:"flex", gap:14, alignItems:"flex-start", textAlign:"left" }}>
            <span aria-hidden style={{ flexShrink:0, width:24, height:24, borderRadius:"50%", background:"#8cc63f", display:"flex", alignItems:"center", justifyContent:"center", marginTop:1 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.5 4.5L19 7" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            <p style={{ ...fontInter, fontWeight:400, fontSize:15, lineHeight:1.5, color:"#35405f", margin:0 }}>{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Section: Mau Murah (pricing intro + paket slides) ───────────────────────

const paketSlides = [imgSlide2, imgSlide3, imgSlide4, imgSlide5];

function MauMurahSection() {
  return (
    <section style={{ ...fontBase, display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", padding:"40px 24px 8px", gap:24, width:"100%", boxSizing:"border-box" }}>
      <div style={{ display:"flex", flexDirection:"column", gap:14, alignItems:"center", width:"100%" }}>
        <h2 style={{ ...fontBase, fontWeight:800, fontSize:"clamp(30px,9vw,42px)", lineHeight:1.05, letterSpacing:"-0.84px", margin:0 }}>
          <span style={{ color:"#cdff8a" }}>Mau Murah,</span><br />
          <span style={{ color:"#ffffff" }}>Tapi tetap Aman?</span>
        </h2>
        <div style={{ ...fontInter, color:"#ffffff", fontSize:16, lineHeight:1.4 }}>
          <p style={{ margin:0, fontWeight:700 }}>Hanya <span style={{ color:"#d2ff99" }}>Resique Supermarket Laundry</span></p>
          <p style={{ margin:0, fontWeight:400 }}>Paket Usaha Laundry Mulai 24 Jutaan!</p>
        </div>
      </div>

      <img src={imgLogo} alt="Resique" style={{ width:200, maxWidth:"58%", height:"auto", display:"block" }} />

      <div style={{ background:"#d2ff99", border:"1px solid #000000", borderRadius:999, padding:"10px 24px", maxWidth:374, width:"100%", boxSizing:"border-box" }}>
        <p style={{ ...fontInter, fontWeight:700, fontSize:14, lineHeight:1.35, color:"#031945", margin:0 }}>Pilih Paket Yang Sesuai Dengan Kebutuhan Kamu</p>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:16, width:"100%", maxWidth:382, marginTop:8 }}>
        {paketSlides.map((src, i) => (
          <img key={i} src={src} alt={`Paket usaha laundry Resique slide ${i + 2}`} style={{ width:"100%", height:"auto", display:"block", borderRadius:16, boxShadow:"0 6px 18px rgba(0,0,0,0.3)" }} />
        ))}
      </div>
    </section>
  );
}

// ─── Section: CTA + Countdown (Promo Berakhir Dalam) ─────────────────────────

function useCountdown(target: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const total = Math.max(0, Math.floor((target - now) / 1000));
  return [
    { label: "Hari",  value: Math.floor(total / 86400) },
    { label: "Jam",   value: Math.floor((total % 86400) / 3600) },
    { label: "Menit", value: Math.floor((total % 3600) / 60) },
    { label: "Detik", value: total % 60 },
  ];
}

const numBoxStyle: React.CSSProperties = {
  background:"#ffffff", color:"#000000", borderRadius:6, padding:"5px 7px",
  fontSize:22, fontWeight:800, lineHeight:1, minWidth:38, textAlign:"center",
};
const numLabelStyle: React.CSSProperties = {
  fontSize:9, fontWeight:600, color:"rgba(255,255,255,0.6)", textTransform:"uppercase", letterSpacing:"1px", marginTop:3,
};

function CtaCountdownSection() {
  const units = useCountdown(PROMO_END);
  return (
    <section style={{ ...fontBase, display:"flex", justifyContent:"center", padding:"44px 24px", width:"100%", boxSizing:"border-box" }}>
      <div style={{ backgroundImage:"linear-gradient(201deg, rgb(83,183,170) 11%, rgb(68,168,99) 56%)", border:"2px solid rgba(255,221,81,0.55)", borderRadius:24, padding:"36px 24px", maxWidth:380, width:"100%", boxSizing:"border-box", display:"flex", flexDirection:"column", alignItems:"center", gap:26 }}>

        {/* Pricing recap */}
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, width:"100%" }}>
          <span style={{ backgroundImage:"linear-gradient(to bottom,#ff5252,#c81616)", color:"#fff", fontWeight:800, fontSize:11, letterSpacing:"0.88px", textTransform:"uppercase", borderRadius:999, padding:"6px 18px" }}>Harga Spesial 7 Orang Tercepat</span>
          <span style={{ color:"rgba(255,255,255,0.82)", fontWeight:700, fontSize:12, letterSpacing:"0.96px", textTransform:"uppercase", marginTop:4 }}>Start From</span>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"center", gap:4 }}>
            <span style={{ color:"#fff", fontWeight:700, fontSize:22, marginTop:8 }}>Rp</span>
            <span style={{ fontWeight:800, fontSize:"clamp(46px,15vw,64px)", lineHeight:1, letterSpacing:"-2px", backgroundImage:"linear-gradient(93deg,#ffcf61,#ffe6ad)", WebkitBackgroundClip:"text", backgroundClip:"text", color:"transparent", WebkitTextFillColor:"transparent" }}>24JUTAAN</span>
          </div>
          <span style={{ background:"#ffdd51", color:"#0c0c0c", fontWeight:800, fontSize:12.5, letterSpacing:"0.25px", borderRadius:999, padding:"7px 14px", border:"1px solid rgba(34,197,94,0.45)" }}>Hemat Hingga 10 Jutaan</span>
        </div>

        {/* Countdown */}
        <div style={{ backgroundImage:"linear-gradient(to bottom,#247668,#14453d)", borderRadius:15, maxWidth:316, width:"100%", boxSizing:"border-box", padding:"15px 13px", display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>
          <span style={{ color:"#fff", fontWeight:800, fontSize:9.5, letterSpacing:"1.6px", textTransform:"uppercase" }}>Promo Berakhir Dalam</span>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"center", gap:6 }}>
            {units.map((u, i) => (
              <div key={u.label} style={{ display:"flex", alignItems:"flex-start", gap:6 }}>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                  <span style={numBoxStyle}>{String(u.value).padStart(2, "0")}</span>
                  <span style={numLabelStyle}>{u.label}</span>
                </div>
                {i < units.length - 1 && (
                  <span style={{ height:34, display:"flex", alignItems:"center", fontSize:20, fontWeight:700, color:"rgba(255,255,255,0.35)" }}>:</span>
                )}
              </div>
            ))}
          </div>
          <p style={{ margin:0, color:"#fff", fontWeight:600, fontSize:11 }}>
            Slot tinggal <span style={{ fontWeight:800, color:"#ff5555" }}>2</span> dari 7
          </p>
        </div>

        <CtaButton href={FORM_URL}>Konsultasi Sekarang</CtaButton>
      </div>
    </section>
  );
}

// ─── Section: Kenapa Resique? ─────────────────────────────────────────────────

const kenapaFeatures = [
  { icon:"🏆", green:"Dipercaya lebih dari 500+ Member Resique",  white:"Sudah berdiri sejak 2022",               desc:"Sejak 2022 Resique sudah menjadi kepercayaan para Laudrypreneur untuk belanja kebutuhan bisnis laundry." },
  { icon:"🔧", green:"After Sales Support,",                       white:"Maintenance & Teknisi Kami siap bantu!",  desc:"After Sales Resique selalu aktif dan responsif. Mulai dari konsultasi, maintenance, hingga bimbingan — kami siap bantu." },
  { icon:"📦", white:"Distributor Resmi",                         green:"Harga Lebih Terjangkau",                 desc:"Sebagai distributor resmi, harga yang kami tawarkan lebih kompetitif dibanding reseller biasa." },
  { icon:"🎁", white:"Annual reward untuk top spender",           green:"Program RMC banyak Diskonnya!",           desc:"Lebih hemat dengan Resique Member Card dan dapatkan benefit menarik di setiap transaksi plus hadiah tahunan." },
  { icon:"🚚", white:"Pengiriman di Seluruh Indonesia",           green:"Ada yang Free Ongkir!",                  desc:"Ada 7 Cabang Resique yang tersebar di seluruh Indonesia." },
];

function KenapaCard({ f }: { f: typeof kenapaFeatures[0] }) {
  return (
    <div style={cardStyle}>
      <div style={{ fontSize: 28, lineHeight: 1 }}>{f.icon}</div>
      <div style={{ ...fontBase, fontWeight: 800, fontSize: 18, lineHeight: 1.3 }}>
        {f.green && <span style={{ color: "#d2ff99" }}>{f.green}<br /></span>}
        {f.white && <span style={{ color: "#fff"    }}>{f.white}</span>}
      </div>
      <p style={{ ...fontBase, fontWeight: 500, fontSize: 13, lineHeight: 1.6, color: "rgba(255,255,255,0.72)", margin: 0 }}>
        {f.desc}
      </p>
    </div>
  );
}

function KenapaResiqueSection() {
  return (
    <div style={{ background:"linear-gradient(to bottom,#003172,#00060e)", width: "100%", padding:"48px 24px 64px", boxSizing:"border-box", display:"flex", flexDirection:"column", alignItems:"center", gap: 32, ...fontBase }}>
      <div style={{ textAlign:"center" }}>
        <h2 style={{ ...fontBase, fontSize:30, fontWeight:800, letterSpacing:"-0.3px", lineHeight:1.05, margin:"0 0 8px", color:"#fff" }}>
          {"Kenapa "}<span style={{ color:"#cdff8a" }}>Resique?</span>
        </h2>
        <p style={{ ...fontBase, fontSize:14, fontWeight:500, color:"rgba(255,255,255,0.7)", margin:0 }}>
          Alasan kenapa Resique beda dari penjual paket lainnya.
        </p>
      </div>
      <div style={{ width:"100%", borderRadius:20, overflow:"hidden", boxShadow:"0 12px 32px rgba(0,0,0,0.5)" }}>
        <img src={imgHero} alt="Resique laundry machines" style={{ width:"100%", display:"block", objectFit:"cover" }} />
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:16, width:"100%" }}>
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
    <div style={cardStyle}>
      <div style={{ ...fontBase, fontWeight:800, fontSize:18, lineHeight:1.35 }}>
        {item.yellow && <span style={{ color:"#ffd500" }}>{item.yellow}<br /></span>}
        {item.green  && <span style={{ color:"#d8ffa4" }}>{item.green }<br /></span>}
        {item.white  && <span style={{ color:"#ffffff" }}>{item.white }</span>}
      </div>
      <p style={{ ...fontBase, fontWeight:500, fontSize:13, lineHeight:1.6, color:"rgba(255,255,255,0.72)", margin:0 }}>
        {item.desc}
      </p>
      <div style={{ background:"rgba(0,0,0,0.25)", borderRadius:12, overflow:"hidden", padding:"12px 10px 10px" }}>
        <img src={item.img} alt="" style={{ width:"100%", borderRadius:8, display:"block" }} />
      </div>
      {item.badge && (
        <div style={{ display:"flex", justifyContent:"center", marginTop:4 }}>
          <span style={{ ...fontBase, fontWeight:800, fontSize:13, color:"#1a1300", background:"#d8ffa4", borderRadius:999, padding:"8px 20px", boxShadow:"0 6px 9px rgba(225,197,84,0.4), inset 0 -2px 0 rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.45)" }}>
            {item.badge}
          </span>
        </div>
      )}
    </div>
  );
}

function BenefitLainnyaSection() {
  return (
    <div style={{ background:"linear-gradient(to bottom,#001a3d,#00060e)", width: "100%", padding:"48px 24px 40px", boxSizing:"border-box", display:"flex", flexDirection:"column", alignItems:"center", gap:32, ...fontBase }}>
      <div style={{ textAlign:"center", display:"flex", flexDirection:"column", gap:8 }}>
        <h2 style={{ ...fontBase, fontSize:30, fontWeight:800, letterSpacing:"-0.3px", lineHeight:1.05, margin:0, color:"#fff" }}>
          Ditambah Benefit Lainnya
        </h2>
        <p style={{ ...fontBase, fontSize:14, fontWeight:500, color:"rgba(255,255,255,0.7)", margin:0 }}>
          alasan kenapa pelanggan ujung-ujungnya ke Resique
        </p>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:20, width:"100%" }}>
        {benefitItems.map((item, i) => <BenefitCard key={i} item={item} />)}
      </div>
    </div>
  );
}

// ─── Section: Penutup (Mereka udah buktikan) ─────────────────────────────────

function PenutupSection() {
  return (
    <section style={{ ...fontBase, background:"linear-gradient(to bottom,#001a3d,#00060e)", display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", gap:28, padding:"44px 24px 48px", width:"100%", boxSizing:"border-box" }}>
      <h2 style={{ ...fontBase, fontWeight:800, fontSize:"clamp(22px,7vw,28px)", lineHeight:1.2, color:"#ffffff", margin:0 }}>
        Mereka udah buktikan,<br />
        sekarang giliran <span style={{ color:"#d2ff99" }}>Anda.</span>
      </h2>
      <CtaButton href={FORM_URL}>Konsultasi Sekarang</CtaButton>
    </section>
  );
}

// ─── Pure-flow landing page (zero position:absolute, flexbox only) ───────────

function ResiqueFlow() {
  return (
    <div style={{ ...fontBase, width:"100%", background:"#02113a", display:"flex", flexDirection:"column", overflowX:"hidden" }}>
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
      <div style={{ width:"100%", maxWidth:`${DESIGN_WIDTH}px` }}>
        <ErrorBoundary>
          <ResiqueFlow />
        </ErrorBoundary>
      </div>
    </div>
  );
}
