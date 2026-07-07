import { lazy, Suspense, Component, ReactNode, useEffect, useRef, useState } from "react";

import imgHero     from "@/assets/images/858e132d9489ac54e1b2e82292106d60d6b606c5.webp";
import imgBenefit1 from "@/assets/images/b2ffb932af7cfb953123e1b5b298ffa6b0fcb587.webp";
import imgBenefit2 from "@/assets/images/c73b670958f6c99afe5198fcc56cc27d1c4aaa10.webp";
import imgBenefit3 from "@/assets/images/225073fc6075f243f1e9242b9a679ff3ab841a9f.webp";
import imgBenefit4 from "@/assets/images/9d11256bb1b1a8671d84f269438b175546db02a7.webp";

const LpResique = lazy(() => import("@/imports/LpResique-1/index"));

const DESIGN_WIDTH  = 480;
const DESIGN_HEIGHT = 8695;
const PROMO_END     = new Date("2026-07-09T23:59:59+07:00").getTime();

// Top positions of the two sections inside the 480px Figma canvas
const KENAPA_TOP  = 4508;
const BENEFIT_TOP = 5884;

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

const fontBase: React.CSSProperties = { fontFamily: "'Plus Jakarta Sans', sans-serif" };

// ─── Section: Kenapa Resique? ─────────────────────────────────────────────────

const kenapaFeatures = [
  { icon:"🏆", green:"dipercaya lebih dari 500+ Member Resique",  white:"Sudah berdiri sejak 2022,",               desc:"Sejak 2022 Resique sudah menjadi kepercayaan para Laudrypreneur untuk belanja kebutuhan bisnis laundry." },
  { icon:"🔧", green:"After Sales Support,",                       white:"Maintenance & Teknisi Kami siap bantu!",  desc:"After Sales Resique selalu aktif dan responsif. Mulai dari konsultasi, maintenance, hingga bimbingan — kami siap bantu." },
  { icon:"📦", white:"Distributor Resmi,",                         green:"Harga Lebih Terjangkau",                 desc:"Sebagai distributor resmi, harga yang kami tawarkan lebih kompetitif dibanding reseller biasa." },
  { icon:"🎁", white:"Annual reward untuk top spender,",           green:"Program RMC banyak Diskonnya!",           desc:"Lebih hemat dengan Resique Member Card dan dapatkan benefit menarik di setiap transaksi plus hadiah tahunan." },
  { icon:"🚚", white:"Pengiriman di Seluruh Indonesia,",           green:"Ada yang Free Ongkir!",                  desc:"Ada 7 Cabang Resique yang tersebar di seluruh Indonesia." },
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
    <div style={{ background:"linear-gradient(to bottom,#003172,#00060e)", width: DESIGN_WIDTH, padding:"48px 24px 64px", boxSizing:"border-box", display:"flex", flexDirection:"column", alignItems:"center", gap: 32, ...fontBase }}>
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
  { img:imgBenefit1, white:"Bukan cuma beli langsung ditinggal,",  green:"dibimbing dan ditemenin sama pakarnya!",   desc:"Anda bisa akses mentoring dan bimbingan dari mentor berpengalaman. Tanya jawab di Grup harian, sampai live session bulanan." },
  { img:imgBenefit2, green:"Garansi Pengiriman,",                   white:"Mesin Rusak saat dikirim? Kami Ganti!",   desc:"Tidak perlu khawatir untuk pengiriman di Seluruh Indonesia — kami tanggung sepenuhnya." },
  { img:imgBenefit3, yellow:"Free Akses selamanya —",               green:"Grup Community aktif setiap hari!",       desc:"Anda mendapatkan akses Grup Community untuk belajar dan tanya jawab yang langsung dijawab oleh Pakarnya!", badge:"Senilai Rp1.500.000" },
  { img:imgBenefit4, yellow:"Free Akses Mentoring Bulanan",         green:"langsung dengan Pak Apik Primadya",       desc:"Bukan cuma beli langsung ditinggal, tapi dibimbing dan ditemenin sama pakarnya langsung!", badge:"Senilai Rp4.500.000" },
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
    <div style={{ background:"linear-gradient(to bottom,#001a3d,#00060e)", width: DESIGN_WIDTH, padding:"48px 24px 40px", boxSizing:"border-box", display:"flex", flexDirection:"column", alignItems:"center", gap:32, ...fontBase }}>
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

// ─── Countdown DOM builder ────────────────────────────────────────────────────

function buildCountdown(container: HTMLElement) {
  container.innerHTML = "";
  container.style.cssText = ["display:flex","align-items:stretch","justify-content:center","width:100%","padding:2px 0 4px","font-family:'Plus Jakarta Sans',sans-serif","font-feature-settings:'tnum'"].join(";");
  const units = [{ key:"hari",label:"Hari" },{ key:"jam",label:"Jam" },{ key:"menit",label:"Menit" },{ key:"detik",label:"Detik" }];
  units.forEach((u, i) => {
    const block = document.createElement("div");
    block.style.cssText = "display:flex;flex-direction:column;align-items:center;justify-content:center;flex:1";
    const num = document.createElement("span");
    num.id = `cd-${u.key}`; num.textContent = "00";
    num.style.cssText = ["background:#ffffff","color:#000000","border-radius:4px","padding:5px 10px","font-size:24px","font-weight:800","line-height:1","letter-spacing:-0.5px","min-width:44px","text-align:center","display:inline-block"].join(";");
    const lbl = document.createElement("span"); lbl.textContent = u.label;
    lbl.style.cssText = ["font-size:9px","font-weight:600","color:rgba(255,255,255,0.55)","text-transform:uppercase","letter-spacing:1.2px","margin-top:3px"].join(";");
    block.appendChild(num); block.appendChild(lbl); container.appendChild(block);
    if (i < units.length - 1) {
      const sep = document.createElement("div"); sep.textContent = ":";
      sep.style.cssText = ["display:flex","align-items:center","justify-content:center","padding:0 2px","padding-bottom:14px","font-size:18px","font-weight:700","color:rgba(255,255,255,0.3)"].join(";");
      container.appendChild(sep);
    }
  });
}

// ─── Responsive wrapper ───────────────────────────────────────────────────────

function ResiqueWrapper() {
  const outerRef    = useRef<HTMLDivElement>(null);
  const canvasRef   = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const [scale, setScale] = useState(1);

  // Responsive scale
  useEffect(() => {
    const applyScale = () => {
      const outer = outerRef.current;
      const canvas = canvasRef.current;
      if (!outer || !canvas) return;
      const s = outer.clientWidth / DESIGN_WIDTH;
      canvas.style.transform = `scale(${s})`;
      canvas.style.transformOrigin = "top left";
      outer.style.height = `${DESIGN_HEIGHT * s}px`;
      setScale(s);
    };
    applyScale();
    window.addEventListener("resize", applyScale);
    return () => window.removeEventListener("resize", applyScale);
  }, []);

  // DOM fixes on the Figma canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const allEls = Array.from(canvas.querySelectorAll<HTMLElement>("*"));

    // 1 — Center Frame24 + animation id
    for (const el of allEls) {
      const s = getComputedStyle(el);
      if (Math.round(parseFloat(s.top)) === 452 && Math.round(parseFloat(s.width)) === 405) {
        el.style.left = "50%"; el.id = "hati-hati-box"; break;
      }
    }
    // 1b — Bold HATI-HATI
    for (const el of allEls) {
      if (el.tagName === "SPAN" && el.textContent?.trim() === "HATI-HATI") {
        el.style.fontFamily = "'Plus Jakarta Sans', sans-serif"; el.style.fontWeight = "800"; break;
      }
    }
    // 2 — Harga Spesial: single line
    for (const el of allEls) {
      if (el.tagName === "P" && el.textContent?.trim() === "Harga Spesial 7 Orang Tercepat") {
        let node: HTMLElement | null = el;
        while (node && node !== canvas) {
          if (getComputedStyle(node).backgroundImage.includes("255, 82, 82")) { node.style.width = "320px"; node.style.minWidth = "320px"; break; }
          node = node.parentElement;
        }
        const w = el.parentElement as HTMLElement | null;
        if (w) { w.style.width = "290px"; w.style.whiteSpace = "nowrap"; }
        break;
      }
    }
    // 3 — Hide original "Kenapa Resique?" section (replaced by React sibling below)
    for (const el of allEls) {
      if (el.tagName === "P" && el.textContent?.trim() === "Kenapa Resique?") {
        let section: HTMLElement | null = el.parentElement;
        while (section && section !== canvas) {
          if (parseFloat(getComputedStyle(section).height) > 1000) { section.style.visibility = "hidden"; break; }
          section = section.parentElement;
        }
        break;
      }
    }
    // 4 — Hide only heading (Frame9) and cards (Frame23) inside Frame20.
    //     SectionTestimoniChatTwoAutoSwipeRails lives at top≈1985px inside Frame20
    //     and must stay visible — so we hide only children with top < 1000px.
    for (const el of allEls) {
      if (el.tagName === "P" && el.textContent?.trim() === "Ditambah Benefit Lainnya") {
        let frame20: HTMLElement | null = el.parentElement;
        while (frame20 && frame20 !== canvas) {
          const s = getComputedStyle(frame20);
          if (s.position === "absolute" && parseFloat(s.width) >= 440 && parseFloat(s.height) > 1000) {
            Array.from(frame20.children).forEach(child => {
              const top = parseFloat(getComputedStyle(child as HTMLElement).top);
              if (top < 1000) (child as HTMLElement).style.visibility = "hidden";
            });
            break;
          }
          frame20 = frame20.parentElement;
        }
        break;
      }
    }
    // 5 — Countdown
    let countdownRow: HTMLElement | null = null;
    for (const el of allEls) {
      if (el.tagName === "P" && el.textContent?.trim() === "Promo Berakhir Dalam") {
        const section = el.closest<HTMLElement>("div[class*='rounded']");
        if (!section) break;
        const colonP = Array.from(section.querySelectorAll<HTMLElement>("p")).find(p => p.textContent?.trim() === ":");
        if (colonP) {
          let node: HTMLElement | null = colonP.parentElement;
          while (node && node !== section) { if (getComputedStyle(node).display === "flex") { countdownRow = node; break; } node = node.parentElement; }
        }
        break;
      }
    }
    if (countdownRow) {
      countdownRow.style.display = "none";
      const section = countdownRow.closest<HTMLElement>("div[class*='rounded']");
      if (section) {
        Array.from(section.querySelectorAll<HTMLElement>("p")).forEach(p => {
          if (/^\d+$/.test(p.textContent?.trim() ?? "")) {
            let node: HTMLElement | null = p.parentElement;
            while (node && node !== section) { if (getComputedStyle(node).backgroundColor === "rgb(255, 255, 255)") { node.style.display = "none"; break; } node = node.parentElement; }
          }
        });
      }
      const display = document.createElement("div");
      display.id = "resique-countdown";
      countdownRow.parentElement?.insertBefore(display, countdownRow.nextSibling);
      buildCountdown(display);
    }

    const tick = () => {
      const total = Math.floor(Math.max(0, PROMO_END - Date.now()) / 1000);
      const set = (id: string, v: number) => { const e = document.getElementById(id); if (e) e.textContent = String(v).padStart(2,"0"); };
      set("cd-hari", Math.floor(total/86400)); set("cd-jam", Math.floor((total%86400)/3600));
      set("cd-menit", Math.floor((total%3600)/60)); set("cd-detik", total%60);
    };
    tick();
    intervalRef.current = setInterval(tick, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  // Wrapper style for re-sliced sections: matches the canvas coordinate system
  const sectionWrap = (topInCanvas: number): React.CSSProperties => ({
    position       : "absolute",
    top            : topInCanvas * scale,
    left           : 0,
    width          : DESIGN_WIDTH,
    transformOrigin: "top left",
    transform      : `scale(${scale})`,
    zIndex         : 2,
  });

  return (
    <div ref={outerRef} style={{ position:"relative", width:"100%", overflow:"hidden" }}>

      {/* Figma canvas — scaled */}
      <div ref={canvasRef} style={{ position:"absolute", top:0, left:0, width:`${DESIGN_WIDTH}px`, height:`${DESIGN_HEIGHT}px` }}>
        <style>{`
          @keyframes hatiHatiPulse {
            from { transform: translateX(-50%) scale(0.9); }
            to   { transform: translateX(-50%) scale(1); }
          }
          #hati-hati-box { transform-origin:center center; animation:hatiHatiPulse 1s cubic-bezier(0,0,0.58,1) infinite alternate; }
          @media (prefers-reduced-motion:reduce) { #hati-hati-box { animation:none; transform:translateX(-50%) scale(1); } }
        `}</style>
        <LpResique />
      </div>

      {/* Re-sliced sections — no internal position:absolute, scaled to match canvas */}
      <div style={sectionWrap(KENAPA_TOP)}>
        <KenapaResiqueSection />
      </div>
      <div style={sectionWrap(BENEFIT_TOP)}>
        <BenefitLainnyaSection />
      </div>

    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#02113a] flex justify-center">
      <div style={{ width:"100%", maxWidth:`${DESIGN_WIDTH}px` }}>
        <ErrorBoundary>
          <Suspense fallback={<div className="text-white p-8">Loading…</div>}>
            <ResiqueWrapper />
          </Suspense>
        </ErrorBoundary>
      </div>
    </div>
  );
}
