import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  MoveUpRight,
  X,
  Zap,
} from "lucide-react";
import { Suspense, useState } from "react";
import type { FormEvent } from "react";
import VehicleScene from "./VehicleScene";

const specs = [
  { value: "1,020", unit: "морины хүч", label: "ЦАХИЛГААН ХҮЧ" },
  { value: "2.8", unit: "секунд", label: "0–100 КМ/Ц" },
  { value: "320", unit: "км/ц", label: "ДЭЭД ХУРД" },
  { value: "610", unit: "км", label: "НЭГ ЦЭНЭГЭЭР" },
];

function TestDriveForm({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/test-drive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Хүсэлт илгээж чадсангүй.");
      setSubmitted(true);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Хүсэлт илгээж чадсангүй. Дахин оролдоно уу.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-card"
        initial={{ opacity: 0, y: 22, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button className="modal-close" onClick={onClose} aria-label="Хаах">
          <X size={20} />
        </button>
        {submitted ? (
          <div className="form-success">
            <span className="success-icon"><Check size={24} /></span>
            <p className="eyebrow">ХҮСЭЛТ БҮРТГЭГДЛЭЭ</p>
            <h2 id="modal-title">Баярлалаа.</h2>
            <p>Манай баг тантай удахгүй холбогдох болно.</p>
            <button className="button button-outline" onClick={onClose}>Хаах</button>
          </div>
        ) : (
          <MotionConfig reducedMotion="user">
          <>
            <p className="eyebrow">AURORA GT — TEST DRIVE</p>
            <h2 id="modal-title">Хүчийг мэдэр.</h2>
            <p className="form-intro">Туршилтын жолоодлогын хүсэлтээ илгээнэ үү.</p>
            <form onSubmit={handleSubmit} className="drive-form">
              <label>
                Таны нэр
                <input name="name" autoComplete="name" required maxLength={100} placeholder="Нэрээ оруулна уу" />
              </label>
              <label>
                И-мэйл хаяг
                <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="name@email.com" />
              </label>
              <label>
                Утасны дугаар
                <input name="phone" type="tel" autoComplete="tel" required maxLength={30} placeholder="+976 ..." />
              </label>
              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="button button-primary form-submit" type="submit" disabled={loading}>
                {loading ? "Илгээж байна..." : "ХҮСЭЛТ ИЛГЭЭХ"}
                {!loading && <ArrowRight size={17} />}
              </button>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [formOpen, setFormOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="AURORA нүүр хуудас">
          <span className="brand-mark"><Zap size={18} fill="currentColor" /></span>
          <span>AURORA<span className="brand-light"> / MOTORS</span></span>
        </a>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Үндсэн цэс">
          <a href="#performance" onClick={() => setMenuOpen(false)}>Үзүүлэлт</a>
          <a href="#design" onClick={() => setMenuOpen(false)}>Дизайн</a>
          <a href="#technology" onClick={() => setMenuOpen(false)}>Технологи</a>
        </nav>
        <button className="header-cta" onClick={() => setFormOpen(true)}>
          ТУРШИЛТЫН ЖОЛООДЛОГО <ArrowUpRight size={15} />
        </button>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Цэс хаах" : "Цэс нээх"}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid absolute inset-0" />
          <div className="hero-glow" />
          <div className="hero-copy">
            <motion.div className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <span className="status-dot" /> ЦАХИЛГААНЫ ШИНЭ ЭРИН · 2025
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}>
              ХУРДЫГ<br />
              <span className="title-outline">МЭДЭР.</span>
            </motion.h1>
            <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}>
              Хязгаарыг давсан хүч. Чимээгүй хурд.<br />
              Ирээдүйг жолоодох AURORA GT.
            </motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
              <button className="button button-primary" onClick={() => setFormOpen(true)}>
                ТУРШИЛТЫН ЖОЛООДЛОГО <ArrowRight size={17} />
              </button>
              <a className="text-link" href="#performance">Дэлгэрэнгүй <ArrowDownRight size={16} /></a>
            </motion.div>
            <motion.div className="hero-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
              <span className="note-line" />
              <span>БҮТЭЭМЖ · ДЭВШИЛ · ЦЭВЭР ЭРЧ ХҮЧ</span>
            </motion.div>
          </div>

          <motion.div className="vehicle-wrap" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45, duration: 1 }}>
            <div className="vehicle-label"><span>01</span> / 03 <i /> AURORA GT</div>
            <div className="vehicle-canvas">
              <Suspense fallback={<div className="canvas-loading">ЗАГВАР АЧААЛЖ БАЙНА</div>}>
                <VehicleScene />
              </Suspense>
            </div>
            <div className="vehicle-caption"><span>01 — AURORA GT CONCEPT</span><span>100% ЦАХИЛГААН</span></div>
            <div className="vehicle-orbit" />
          </motion.div>

          <div className="hero-index"><span>01</span><span className="index-divider" /><span>03</span></div>
          <a className="scroll-cue" href="#performance"><ArrowDown size={15} /> <span>ДООШ ГҮЙЛГЭНЭ ҮҮ</span></a>
        </section>

        <section className="performance section-pad" id="performance">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span className="section-number">01 /</span> ХУРДНЫ ШИНЭ ХЭМЖҮҮР</p>
              <h2>Зүгээр нэг хурд биш.<br /><span className="muted-title">Мэдрэмж.</span></h2>
            </div>
            <p className="section-aside">Хором бүрийг хүчирхэг болгож,<br />хязгаар бүрийг шинээр зурна.</p>
          </div>
          <div className="spec-grid">
            {specs.map((spec, index) => (
              <motion.article
                className="spec-card"
                key={spec.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <span className="spec-index">0{index + 1}</span>
                <p className="spec-label">{spec.label}</p>
                <div className="spec-value">{spec.value}<span>{spec.unit}</span></div>
                <div className="spec-rule"><i style={{ width: `${92 - index * 12}%` }} /></div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="manifesto" id="design">
          <div className="manifesto-orb" />
          <div className="manifesto-content">
            <p className="eyebrow"><span className="section-number">02 /</span> ХЭЛБЭР БА ФУНКЦ</p>
            <h2>Хөдөлгөөнөөс<br />төрсөн <span>дизайн.</span></h2>
            <p>Агаар зүсэх шугам бүр нарийн тооцоололтой. AURORA GT — инженерчлэл ба гоо зүйн төгс тэнцвэр.</p>
            <a className="text-link" href="#technology">Технологитой танилцах <MoveUpRight size={16} /></a>
          </div>
          <div className="manifesto-visual">
            <div className="speed-line speed-line-one" />
            <div className="speed-line speed-line-two" />
            <div className="speed-line speed-line-three" />
            <span className="visual-caption">DESIGNED FOR THE NEXT</span>
            <span className="visual-coordinates">47°55' N<br />106°55' E</span>
            <div className="visual-ring" />
          </div>
        </section>

        <section className="technology section-pad" id="technology">
          <div className="technology-top">
            <p className="eyebrow"><span className="section-number">03 /</span> ИНЖЕНЕРЧЛЭЛ</p>
            <span className="tech-tag"><span className="status-dot" /> NEXT-GEN PLATFORM</span>
          </div>
          <div className="technology-body">
            <h2>Хүчийг<br />ухаалгаар.</h2>
            <div className="technology-copy">
              <p>Хос цахилгаан мотор, дасан зохицох хүч хуваарилалт, өндөр нягтралтай батарей. Илүү хурдан хариу үйлдэл. Илүү хол аялал. Ямар ч буултгүй.</p>
              <button className="button button-outline" onClick={() => setFormOpen(true)}>
                ӨӨРӨӨ МЭДЭР <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
          <div className="tech-bottom">
            <span>DUAL MOTOR · AWD</span>
            <span>800V ULTRA-FAST CHARGING</span>
            <span>ADAPTIVE TORQUE VECTORING</span>
            <a href="#home" aria-label="Эхлэл рүү буцах"><ArrowUpRight size={18} /></a>
          </div>
        </section>

        <section className="final-cta">
          <p className="eyebrow">ТАНЫ ЭЭЛЖ</p>
          <h2>Ирээдүйг<br /><span>жолоод.</span></h2>
          <button className="button button-primary" onClick={() => setFormOpen(true)}>
            ТУРШИЛТЫН ЖОЛООДЛОГО ЗАХИАЛАХ <ArrowRight size={17} />
          </button>
          <span className="cta-watermark">AURORA</span>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home"><span className="brand-mark"><Zap size={16} fill="currentColor" /></span><span>AURORA<span className="brand-light"> / MOTORS</span></span></a>
        <span>© 2025 AURORA MOTORS. БҮХ ЭРХ ХУУЛИАР ХАМГААЛАГДСАН.</span>
        <a href="#home" className="footer-top">ДЭЭШ <ArrowUpRight size={14} /></a>
      </footer>

      <AnimatePresence>{formOpen && <TestDriveForm onClose={() => setFormOpen(false)} />}</AnimatePresence>
    </>
    </MotionConfig>
  );
}
