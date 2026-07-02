import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiInstagram, FiMail, FiYoutube, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaInstagram } from "react-icons/fa";
import { MapPin, Mail, MessageCircle, Info } from "lucide-react";

/* ─── THEME ──────────────────────────────────────────────────────────── */
const T = {
  bg: "#f5ede6",
  bgAlt: "#ede0d4",
  card: "rgba(255,255,255,0.48)",
  border: "rgba(255,255,255,0.72)",
  accent: "#b85c45",
  accentHover: "#9a4a35",
  text: "#2a1f1a",
  muted: "rgba(42,31,26,0.55)",
  dim: "rgba(42,31,26,0.30)",
};

const glass = (extra = {}) => ({
  background: T.card,
  backdropFilter: "blur(22px)",
  WebkitBackdropFilter: "blur(22px)",
  border: `1px solid ${T.border}`,
  borderRadius: "20px",
  boxShadow: "0 4px 28px rgba(42,31,26,0.09)",
  ...extra,
});

/* ─── PHOTOS & VIDEOS DATA ───────────────────────────────────────────── */
const PHOTOS = [
  { src: "/photos/photo3.jpeg", label: "B&W Editorial" },
  { src: "/photos/photo1.jpeg", label: "Golden Crown" },
  { src: "/photos/photo4.jpeg", label: "Sunlit Portrait" },
  { src: "/photos/photo7.jpeg", label: "Sunglasses" },
  { src: "/photos/photo5.jpeg", label: "Train Editorial" },
  { src: "/photos/photo6.jpeg", label: "Street Style" },
  { src: "/photos/photo8.jpeg", label: "Movement" },
  { src: "/photos/photo2.jpeg", label: "Golden Hour" },
];

const VIDEOS = [
  { src: "/videos/video1.mp4", thumb: "/photos/photo7.jpeg", duration: "0:45", label: "Fashion Reel" },
  { src: "/videos/video2.mp4", thumb: "/photos/photo4.jpeg", duration: "0:38", label: "GRWM Reel" },
  { src: "/videos/video1.mp4", thumb: "/photos/photo1.jpeg", duration: "0:52", label: "Editorial BTS" },
  { src: "/videos/video2.mp4", thumb: "/photos/photo8.jpeg", duration: "1:02", label: "Lifestyle Reel" },
  { src: "/videos/video1.mp4", thumb: "/photos/photo5.jpeg", duration: "0:33", label: "Fitcheck Reel" },
];

/* ─── CENTERED 3D CAROUSEL ───────────────────────────────────────────── */
function CenteredCarousel({ items, renderItem, aspectRatio = "3/4" }) {
  const [current, setCurrent] = useState(0);
  const n = items.length;

  const getPos = (i) => {
    let diff = i - current;
    if (diff > n / 2) diff -= n;
    if (diff < -n / 2) diff += n;
    return diff;
  };

  const prev = () => setCurrent((c) => (c - 1 + n) % n);
  const next = () => setCurrent((c) => (c + 1) % n);

  // Show center + 2 on each side (up to 5 cards)
  const visible = [-2, -1, 0, 1, 2].map((offset) => ({
    index: (current + offset + n) % n,
    offset,
  }));

  return (
    <div style={{ position: "relative", width: "100%", overflow: "hidden" }}>
      {/* Cards container */}
      <div style={{
        position: "relative",
        height: "clamp(260px, 40vw, 420px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        perspective: "1200px",
      }}>
        {visible.map(({ index, offset }) => {
          const abs = Math.abs(offset);
          const scale = abs === 0 ? 1 : abs === 1 ? 0.78 : 0.60;
          const zIndex = 10 - abs * 3;
          const translateX = offset * (abs === 0 ? 0 : abs === 1 ? 62 : 105);
          const opacity = abs === 0 ? 1 : abs === 1 ? 0.82 : 0.55;
          const blur = abs === 0 ? 0 : abs === 1 ? 0 : 1;
          const rotateY = offset * -6;

          return (
            <motion.div
              key={`${index}-${offset}`}
              animate={{
                x: `${translateX}%`,
                scale,
                zIndex,
                opacity,
                rotateY,
                filter: `blur(${blur}px)`,
              }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              onClick={() => offset !== 0 && setCurrent(index)}
              style={{
                position: "absolute",
                width: "clamp(130px, 20vw, 220px)",
                aspectRatio,
                borderRadius: "14px",
                overflow: "hidden",
                cursor: offset !== 0 ? "pointer" : "default",
                boxShadow: abs === 0
                  ? "0 20px 60px rgba(42,31,26,0.22)"
                  : "0 8px 24px rgba(42,31,26,0.12)",
                border: abs === 0 ? `2px solid rgba(184,92,69,0.35)` : "1px solid rgba(255,255,255,0.6)",
                flexShrink: 0,
                transformStyle: "preserve-3d",
              }}
            >
              {renderItem(items[index], abs === 0)}
            </motion.div>
          );
        })}
      </div>

      {/* Nav buttons */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "1rem", marginTop: "1.25rem" }}>
        <button onClick={prev} style={{
          width: "36px", height: "36px", borderRadius: "50%",
          background: "rgba(255,255,255,0.75)", border: `1px solid ${T.border}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", backdropFilter: "blur(10px)",
          boxShadow: "0 2px 10px rgba(42,31,26,0.1)",
        }}>
          <FiChevronLeft size={16} color={T.text} />
        </button>

        {/* Dots */}
        <div style={{ display: "flex", gap: "6px" }}>
          {items.map((_, i) => (
            <div key={i} onClick={() => setCurrent(i)} style={{
              width: i === current ? "22px" : "7px",
              height: "7px", borderRadius: "50px",
              background: i === current ? T.accent : "rgba(42,31,26,0.18)",
              cursor: "pointer", transition: "all 0.3s ease",
            }} />
          ))}
        </div>

        <button onClick={next} style={{
          width: "36px", height: "36px", borderRadius: "50%",
          background: "rgba(255,255,255,0.75)", border: `1px solid ${T.border}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", backdropFilter: "blur(10px)",
          boxShadow: "0 2px 10px rgba(42,31,26,0.1)",
        }}>
          <FiChevronRight size={16} color={T.text} />
        </button>
      </div>
    </div>
  );
}

/* ─── NAV ────────────────────────────────────────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const links = [
    ["Home", "home"], ["Photos", "photos"], ["Videos", "videos"],
    ["Price List", "pricelist"], ["About", "about"], ["Contact", "contact"],
  ];

  return (
    <>
      <nav style={{
        position: "fixed", top: 14, left: "50%", transform: "translateX(-50%)",
        zIndex: 300, width: "calc(100% - 28px)", maxWidth: "860px",
        ...glass({ borderRadius: "50px", padding: "0.65rem 1.4rem" }),
        display: "flex", alignItems: "center",
        background: scrolled ? "rgba(255,255,255,0.72)" : T.card,
        transition: "background 0.3s",
      }}>
        <div style={{ fontFamily: "Georgia,serif", fontSize: "0.9rem", fontWeight: 700, color: T.text, marginRight: "auto", flexShrink: 0 }}>
          an.ineffable.muse
        </div>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "1.5rem", marginRight: "1.2rem", "@media(max-width:640px)": { display: "none" } }}
          className="nav-desktop">
          {links.map(([label, id]) => (
            <span key={id} onClick={() => scrollTo(id)} style={{
              fontSize: "0.7rem", color: T.muted, cursor: "pointer",
              letterSpacing: "0.03em", transition: "color 0.2s", whiteSpace: "nowrap",
            }}
              onMouseEnter={e => e.target.style.color = T.accent}
              onMouseLeave={e => e.target.style.color = T.muted}>
              {label}
            </span>
          ))}
        </div>

        <button onClick={() => scrollTo("contact")} style={{
          background: T.accent, color: "#fff", border: "none", borderRadius: "50px",
          padding: "0.48rem 1.1rem", fontSize: "0.7rem", fontWeight: 600,
          cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit",
          boxShadow: `0 4px 14px rgba(184,92,69,0.32)`, transition: "all 0.2s", flexShrink: 0,
        }}
          onMouseEnter={e => { e.currentTarget.style.background = T.accentHover; e.currentTarget.style.transform = "scale(1.04)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = T.accent; e.currentTarget.style.transform = "scale(1)"; }}>
          Let's Work Together
        </button>

        {/* Hamburger for mobile */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="hamburger" style={{
          background: "transparent", border: "none", cursor: "pointer",
          display: "none", marginLeft: "0.75rem", color: T.text,
        }}>
          <div style={{ width: 20, height: 2, background: T.text, margin: "4px 0", borderRadius: 2 }} />
          <div style={{ width: 20, height: 2, background: T.text, margin: "4px 0", borderRadius: 2 }} />
          <div style={{ width: 20, height: 2, background: T.text, margin: "4px 0", borderRadius: 2 }} />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            style={{
              position: "fixed", top: 74, left: "14px", right: "14px",
              zIndex: 299, ...glass({ borderRadius: "16px", padding: "1rem 1.5rem" }),
              display: "flex", flexDirection: "column", gap: "0.8rem",
            }}>
            {links.map(([label, id]) => (
              <span key={id} onClick={() => scrollTo(id)} style={{ fontSize: "0.85rem", color: T.text, cursor: "pointer", padding: "0.3rem 0" }}>
                {label}
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 640px) {
          .nav-desktop { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </>
  );
}

/* ─── HERO ───────────────────────────────────────────────────────────── */
function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" style={{ minHeight: "100vh", position: "relative", overflow: "hidden", display: "flex", alignItems: "center" }}>
      {/* BG */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#f0ddd4 0%,#e8c9b8 45%,#d4a890 100%)" }} />

      {/* Hero photo */}
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "58%", zIndex: 1 }}>
        <img src="/photos/photo4.jpeg" alt="Nilanjana" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right,#f0ddd4 0%,rgba(240,221,212,0.4) 40%,transparent 70%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,#f0ddd4 0%,transparent 30%)" }} />
      </div>

      {/* Content */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
        style={{ position: "relative", zIndex: 2, padding: "clamp(4rem,8vw,7rem) clamp(1.5rem,5vw,3rem)", maxWidth: "500px" }}>

        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", background: "rgba(255,255,255,0.6)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.85)", borderRadius: "50px", padding: "0.28rem 0.8rem", marginBottom: "1.2rem" }}>
          <FiInstagram size={11} color={T.accent} />
          <span style={{ fontSize: "0.65rem", color: T.text, letterSpacing: "0.05em" }}>@an.ineffable.muse</span>
        </div>

        <p style={{ fontSize: "clamp(0.85rem,2vw,1rem)", color: T.muted, margin: "0 0 0.2rem" }}>Hi, I'm</p>
        <h1 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.7rem,4.5vw,3rem)", fontWeight: 700, color: T.text, lineHeight: 1.1, margin: "0 0 0.2rem" }}>
          an.ineffable.muse
        </h1>
        <p style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.1rem,2.5vw,1.5rem)", fontStyle: "italic", color: T.accent, margin: "0 0 1.2rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
          Nilanjana
        </p>

        <div style={{ fontSize: "clamp(0.78rem,1.8vw,0.9rem)", color: T.muted, lineHeight: 1.75, marginBottom: "2rem" }}>
          <p style={{ margin: "0 0 0.2rem" }}>Just for fun</p>
          <p style={{ margin: "0 0 0.2rem" }}>Inspired by the fear of being average 🍷</p>
          <p style={{ margin: "0 0 0.2rem", color: T.text, fontWeight: 500 }}>Fashion • Beauty • Lifestyle</p>
          <p style={{ margin: "0 0 0.2rem" }}>📍 bbsr &nbsp;📍 kol</p>
          <p style={{ margin: 0 }}>pr/ugc/collab 💌</p>
        </div>

        <div style={{ display: "flex", gap: "0.7rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
          {[
            { label: "🖼 View Photos", id: "photos", primary: true },
            { label: "▶ Watch Videos", id: "videos", primary: false },
          ].map(({ label, id, primary }) => (
            <motion.button key={id} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo(id)}
              style={{
                display: "flex", alignItems: "center", gap: "0.4rem",
                background: primary ? T.accent : "rgba(255,255,255,0.65)",
                color: primary ? "#fff" : T.text,
                border: primary ? "none" : "1px solid rgba(255,255,255,0.9)",
                borderRadius: "50px", padding: "0.6rem 1.3rem",
                fontSize: "clamp(0.7rem,1.8vw,0.78rem)", fontWeight: 600,
                cursor: "pointer", fontFamily: "inherit",
                backdropFilter: primary ? "none" : "blur(12px)",
                boxShadow: primary ? `0 6px 18px rgba(184,92,69,0.3)` : "0 2px 10px rgba(42,31,26,0.08)",
              }}>
              {label}
            </motion.button>
          ))}
        </div>

        <div style={{ display: "flex", gap: "0.6rem" }}>
          {[FiInstagram, FiYoutube, FiMail].map((Icon, i) => (
            <motion.div key={i} whileHover={{ y: -2, scale: 1.08 }}
              style={{ width: "34px", height: "34px", borderRadius: "50%", background: "rgba(255,255,255,0.55)", border: "1px solid rgba(255,255,255,0.85)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", backdropFilter: "blur(10px)" }}>
              <Icon size={14} color={T.muted} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ─── SECTION WRAPPER ────────────────────────────────────────────────── */
function SectionBox({ id, title, viewAll, children }) {
  return (
    <section id={id} style={{ padding: "0 clamp(1rem,4vw,2rem) 1.5rem", maxWidth: "900px", margin: "0 auto" }}>
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
        style={{ ...glass(), padding: "clamp(1.2rem,3vw,1.75rem)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.1rem,3vw,1.4rem)", fontWeight: 700, color: T.text, display: "flex", alignItems: "center", gap: "0.4rem" }}>
            {title} ✨
          </h2>
          {viewAll && <span style={{ fontSize: "0.7rem", color: T.accent, cursor: "pointer" }}>{viewAll} →</span>}
        </div>
        {children}
      </motion.div>
    </section>
  );
}

/* ─── PHOTO CAROUSEL ─────────────────────────────────────────────────── */
function PhotoCarousel() {
  return (
    <SectionBox id="photos" title="Photos" viewAll="View All Photos">
      <CenteredCarousel
        items={PHOTOS}
        aspectRatio="3/4"
        renderItem={(photo, isCenter) => (
          <div style={{ width: "100%", height: "100%", position: "relative" }}>
            <img src={photo.src} alt={photo.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            {isCenter && (
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "0.6rem 0.8rem", background: "linear-gradient(transparent,rgba(42,31,26,0.65))" }}>
                <span style={{ fontSize: "0.65rem", color: "#fff", letterSpacing: "0.05em" }}>{photo.label}</span>
              </div>
            )}
          </div>
        )}
      />
    </SectionBox>
  );
}

/* ─── VIDEO CAROUSEL ─────────────────────────────────────────────────── */
function VideoCarousel() {
  const [playing, setPlaying] = useState(null);
  const videoRefs = useRef({});

  const handlePlay = (idx) => {
    if (playing !== null && playing !== idx && videoRefs.current[playing]) {
      videoRefs.current[playing].pause();
    }
    setPlaying(playing === idx ? null : idx);
  };

  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([idx, el]) => {
      if (!el) return;
      if (parseInt(idx) === playing) el.play().catch(() => {});
      else el.pause();
    });
  }, [playing]);

  return (
    <SectionBox id="videos" title="Videos" viewAll="View All Videos">
      <CenteredCarousel
        items={VIDEOS}
        aspectRatio="16/10"
        renderItem={(video, isCenter) => {
          const idx = VIDEOS.indexOf(video);
          return (
            <div style={{ width: "100%", height: "100%", position: "relative", cursor: "pointer" }}
              onClick={() => isCenter && handlePlay(idx)}>
              <video
                ref={el => videoRefs.current[idx] = el}
                src={video.src} loop muted playsInline
                poster={video.thumb}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              {playing !== idx && (
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.22)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <motion.div whileHover={isCenter ? { scale: 1.1 } : {}}
                    style={{ width: isCenter ? "44px" : "34px", height: isCenter ? "44px" : "34px", borderRadius: "50%", background: "rgba(255,255,255,0.88)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 16px rgba(0,0,0,0.25)" }}>
                    <svg width={isCenter ? 16 : 12} height={isCenter ? 16 : 12} viewBox="0 0 24 24" fill={T.accent}><polygon points="5 3 19 12 5 21 5 3" /></svg>
                  </motion.div>
                </div>
              )}
              {playing === idx && isCenter && (
                <div style={{ position: "absolute", top: "0.5rem", right: "0.5rem", background: "rgba(184,92,69,0.85)", borderRadius: "50px", padding: "0.18rem 0.5rem", fontSize: "0.55rem", color: "#fff", letterSpacing: "0.08em" }}>
                  LIVE
                </div>
              )}
              <div style={{ position: "absolute", bottom: "0.5rem", right: "0.6rem", background: "rgba(0,0,0,0.55)", borderRadius: "5px", padding: "0.12rem 0.38rem", fontSize: "0.58rem", color: "#fff" }}>
                {video.duration}
              </div>
              {isCenter && (
                <div style={{ position: "absolute", bottom: "0.5rem", left: "0.6rem", fontSize: "0.6rem", color: "#fff", fontWeight: 500, textShadow: "0 1px 4px rgba(0,0,0,0.7)" }}>
                  {video.label}
                </div>
              )}
            </div>
          );
        }}
      />
    </SectionBox>
  );
}

/* ─── PRICE LIST ─────────────────────────────────────────────────────── */
function PriceList() {
  const insta = [
    ["Single Reel", "₹3,000"], ["60-Sec Reel", "₹5,000"],
    ["Voice-over", "₹7,000"], ["Single Post", "₹2,000"],
    ["3 Posts", "₹5,000"], ["Single Story", "₹800"],
  ];
  const ugc = [
    ["Single UGC Video", "₹7,000"], ["3 UGC Videos", "₹20,000"],
    ["6 UGC Videos", "₹40,000"], ["Single Still", "₹3,000"],
    ["3 Stills", "₹8,000"], ["Single Story", "₹1,500"],
  ];
  const details = [
    "Videos delivered in 9:16 (vertical) format.",
    "Video length based on project brief.",
    "Videos over 1 min incur extra charges.",
    "Includes one round of feedback/revisions.",
    "Extra revisions at ₹1,000 per round.",
    "Full terms provided with each quotation.",
  ];
  const detailIcons = [MapPin, Mail, MessageCircle, Info, MessageCircle, Mail];

  const tableStyle = { width: "100%", borderCollapse: "collapse" };
  const thS = { fontSize: "0.65rem", fontWeight: 600, color: T.muted, textAlign: "left", padding: "0.4rem 0.45rem", borderBottom: `1px solid rgba(42,31,26,0.1)`, letterSpacing: "0.05em" };
  const tdS = { fontSize: "0.73rem", color: T.text, padding: "0.5rem 0.45rem", borderBottom: `0.5px solid rgba(42,31,26,0.06)` };
  const tdR = { ...tdS, textAlign: "right", fontWeight: 600, color: T.accent };

  const subBox = { background: "rgba(255,255,255,0.58)", borderRadius: "14px", padding: "1rem", border: "1px solid rgba(255,255,255,0.82)" };

  return (
    <section id="pricelist" style={{ padding: "0 clamp(1rem,4vw,2rem) 1.5rem", maxWidth: "900px", margin: "0 auto" }}>
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
        style={{ ...glass(), padding: "clamp(1.2rem,3vw,1.75rem)" }}>
        <h2 style={{ fontFamily: "Georgia,serif", fontSize: "clamp(1.1rem,3vw,1.4rem)", fontWeight: 700, color: T.text, marginBottom: "0.4rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
          Price List ✨
        </h2>
        <p style={{ fontSize: "0.7rem", color: T.muted, marginBottom: "1.4rem", display: "flex", gap: "0.3rem", alignItems: "flex-start" }}>
          <Info size={12} color={T.accent} style={{ marginTop: "2px", flexShrink: 0 }} />
          Prices listed here are indicative only. Please get in touch for a customized solution.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "0.9rem" }}>
          {/* Instagram */}
          <div style={subBox}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.75rem" }}>
              <FaInstagram size={13} color={T.accent} />
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: T.text }}>Instagram Collab</span>
            </div>
            <table style={tableStyle}>
              <thead><tr><th style={thS}>Service</th><th style={{ ...thS, textAlign: "right" }}>Price</th></tr></thead>
              <tbody>{insta.map(([s, p]) => <tr key={s}><td style={tdS}>{s}</td><td style={tdR}>{p}</td></tr>)}</tbody>
            </table>
          </div>

          {/* UGC */}
          <div style={subBox}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.75rem" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={T.accent} strokeWidth="2"><path d="M15 10l4.5-2.5v9L15 14" /><rect x="2" y="6" width="13" height="12" rx="2" /></svg>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: T.text }}>UGC</span>
            </div>
            <table style={tableStyle}>
              <thead><tr><th style={thS}>Service</th><th style={{ ...thS, textAlign: "right" }}>Price</th></tr></thead>
              <tbody>{ugc.map(([s, p]) => <tr key={s}><td style={tdS}>{s}</td><td style={tdR}>{p}</td></tr>)}</tbody>
            </table>
          </div>

          {/* Details */}
          <div style={subBox}>
            <div style={{ fontSize: "0.75rem", fontWeight: 700, color: T.text, marginBottom: "0.75rem" }}>Further Details</div>
            {details.map((d, i) => {
              const Icon = detailIcons[i];
              return (
                <div key={i} style={{ display: "flex", gap: "0.4rem", fontSize: "0.68rem", color: T.muted, lineHeight: 1.55, marginBottom: "0.45rem", alignItems: "flex-start" }}>
                  <Icon size={11} color={T.accent} style={{ marginTop: "2px", flexShrink: 0 }} />
                  {d}
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ─── ABOUT + CONTACT ────────────────────────────────────────────────── */
function AboutContact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", service: "", msg: "" });

  const services = ["Instagram Reel", "60-Sec Reel", "Voice-over Reel", "Single Post", "UGC Video", "UGC Still", "PR Collab", "Custom Package"];
  const inp = {
    background: "rgba(255,255,255,0.7)", border: "1px solid rgba(42,31,26,0.1)",
    borderRadius: "10px", padding: "0.6rem 0.8rem", fontSize: "0.78rem",
    color: T.text, fontFamily: "inherit", outline: "none", width: "100%",
    transition: "border-color 0.2s",
  };

  return (
    <section style={{ padding: "0 clamp(1rem,4vw,2rem) 2.5rem", maxWidth: "900px", margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: "1rem" }}>

        {/* About */}
        <motion.div id="about" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ ...glass(), padding: "1.4rem" }}>
          <div style={{ display: "flex", gap: "0.9rem", marginBottom: "1rem" }}>
            <div style={{ width: "72px", height: "72px", borderRadius: "12px", overflow: "hidden", flexShrink: 0 }}>
              <img src="/photos/photo2.jpeg" alt="Nilanjana" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div>
              <h3 style={{ fontFamily: "Georgia,serif", fontSize: "1rem", fontWeight: 700, color: T.text, marginBottom: "0.5rem" }}>About Me</h3>
              <p style={{ fontSize: "0.78rem", color: T.muted, lineHeight: 1.7 }}>
                Just a creator who loves turning ideas into visuals.<br />
                I create content that connects, inspires, and leaves an impact.<br />
                <span style={{ color: T.text, fontWeight: 600 }}>Let's create something amazing! ✨</span>
              </p>
            </div>
          </div>
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            style={{ background: T.accent, color: "#fff", border: "none", borderRadius: "50px", padding: "0.52rem 1.3rem", fontSize: "0.73rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit", boxShadow: `0 4px 14px rgba(184,92,69,0.28)` }}>
            Let's Work Together
          </motion.button>
        </motion.div>

        {/* Contact */}
        <motion.div id="contact" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          style={{ ...glass(), padding: "1.4rem" }}>
          <h3 style={{ fontFamily: "Georgia,serif", fontSize: "1rem", fontWeight: 700, color: T.text, marginBottom: "1rem" }}>Get In Touch</h3>

          {sent ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "center", padding: "1.5rem 0" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>💌</div>
              <p style={{ fontFamily: "Georgia,serif", fontStyle: "italic", color: T.text, fontSize: "1rem" }}>Message sent!</p>
              <p style={{ fontSize: "0.75rem", color: T.muted, marginTop: "0.3rem" }}>I'll get back within 48 hours.</p>
            </motion.div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                <div>
                  <label style={{ fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.dim }}>Name</label>
                  <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name" style={inp}
                    onFocus={e => e.target.style.borderColor = "rgba(184,92,69,0.45)"}
                    onBlur={e => e.target.style.borderColor = "rgba(42,31,26,0.1)"} />
                </div>
                <div>
                  <label style={{ fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.dim }}>Email</label>
                  <input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="hello@brand.com" style={inp}
                    onFocus={e => e.target.style.borderColor = "rgba(184,92,69,0.45)"}
                    onBlur={e => e.target.style.borderColor = "rgba(42,31,26,0.1)"} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.dim }}>Service</label>
                <select value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))} style={{ ...inp, cursor: "pointer" }}>
                  <option value="">Select a service</option>
                  {services.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: T.dim }}>Message</label>
                <textarea value={form.msg} onChange={e => setForm(f => ({ ...f, msg: e.target.value }))} placeholder="Brand, goals, timeline..." rows={3}
                  style={{ ...inp, resize: "vertical" }}
                  onFocus={e => e.target.style.borderColor = "rgba(184,92,69,0.45)"}
                  onBlur={e => e.target.style.borderColor = "rgba(42,31,26,0.1)"} />
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={() => form.name && form.email && setSent(true)}
                style={{ background: T.accent, color: "#fff", border: "none", borderRadius: "50px", padding: "0.55rem 1.4rem", fontSize: "0.73rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit", alignSelf: "flex-start", boxShadow: `0 4px 14px rgba(184,92,69,0.28)` }}>
                Send Enquiry
              </motion.button>
            </div>
          )}

          {/* IG badge bottom */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "1.1rem", paddingTop: "1rem", borderTop: `0.5px solid rgba(42,31,26,0.08)` }}>
            <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "linear-gradient(135deg,#fd5949,#d6249f,#285AEB)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <FaInstagram size={20} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: "0.72rem", fontWeight: 600, color: T.text }}>@an.ineffable.muse</div>
              <div style={{ fontSize: "0.65rem", color: T.muted }}>DM for Collab / PR / UGC</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── APP ────────────────────────────────────────────────────────────── */
export default function App() {
  useEffect(() => {
    document.body.style.cssText = `margin:0;background:${T.bg};overflow-x:hidden;`;
    return () => { document.body.style.cssText = ""; };
  }, []);

  return (
    <div style={{ background: T.bg, minHeight: "100vh", fontFamily: "'Inter',sans-serif" }}>
      <style>{`
        * { box-sizing: border-box; }
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${T.bg}; }
        ::-webkit-scrollbar-thumb { background: rgba(184,92,69,0.35); border-radius: 3px; }
      `}</style>
      <Nav />
      <Hero />
      <div style={{ paddingTop: "1.5rem" }}>
        <PhotoCarousel />
        <VideoCarousel />
        <PriceList />
        <AboutContact />
      </div>
      <footer style={{ textAlign: "center", padding: "1.5rem", fontSize: "0.68rem", color: T.dim, borderTop: `0.5px solid rgba(42,31,26,0.07)` }}>
        © 2026 an.ineffable.muse · Nilanjana 💋
      </footer>
    </div>
  );
}
