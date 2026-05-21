import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AITools from "./components/AITools";
import myPhoto from "./images/WhatsApp Image 2026-04-30 at 7.51.26 PM.jpeg";

const services = [
  ["🌐", "تصميم مواقع", "مواقع حديثة وسريعة للشركات والأشخاص.", "يبدأ من 50$"],
  ["🤖", "خدمات AI", "صور، محتوى، أفكار، وتحسين أعمال بالذكاء الاصطناعي.", "يبدأ من 10$"],
  ["🎨", "تصميم صور", "بوسترات وإعلانات احترافية للسوشيال ميديا.", "يبدأ من 5$"],
  ["🛡️", "أمن سيبراني", "استشارات وفحص أساسي بشكل أخلاقي.", "حسب الطلب"],
];

const works = [
  "موقع شركة AI",
  "واجهة شخصية احترافية",
  "تصميم إعلانات",
  "مساعد ذكي للمواقع",
];

const prices = [
  ["Starter", "25$", "صفحة تعريفية + تصميم حديث"],
  ["Pro", "75$", "موقع كامل + خدمات + تواصل"],
  ["VIP", "150$", "موقع احترافي + AI + تطوير خاص"],
];

function Home() {
  return (
    <div style={page}>
      <header style={header}>
        <h1 style={logo}>مقتدى عبدالكريم المسلماوي 🚀</h1>

        <nav style={nav}>
          {["الرئيسية", "الخدمات", "أعمالي", "أدوات AI", "الأسعار"].map((item) => (
            <a key={item} href={`#${item}`} style={navBtn}>
              {item}
            </a>
          ))}

          <Link to="/contact" style={{ textDecoration: "none" }}>
            <button style={contactBtn}>اتصل بنا</button>
          </Link>
        </nav>
      </header>

      <section id="الرئيسية" style={hero}>
        <div>
          <div style={badge}>منصة خدمات AI عالمية</div>

          <h2 style={heroTitle}>حوّل فكرتك إلى موقع يربح 💰</h2>

          <p style={heroText}>
            موقع شخصي احترافي لعرض خدمات تصميم المواقع، الذكاء الاصطناعي،
            الصور، والأمن السيبراني بواجهة حديثة.
          </p>

          <div style={{ display: "flex", gap: 15, marginTop: 35, flexWrap: "wrap" }}>
            <a href="#الخدمات">
              <button style={mainBtn}>شاهد الخدمات</button>
            </a>

            <a href="#الأسعار">
              <button style={secondBtn}>الأسعار</button>
            </a>
          </div>
        </div>

        <div style={photoBox}>
          <div style={glow}></div>
          <img src={myPhoto} alt="Profile" style={photo} />
        </div>
      </section>

      <Section
        id="الخدمات"
        title="الخدمات"
        text="خدمات تقدر تقدمها وتربح منها عن طريق الموقع."
      >
        <Grid>
          {services.map(([icon, title, text, price]) => (
            <Card key={title}>
              <div style={iconStyle}>{icon}</div>
              <h3 style={cardTitle}>{title}</h3>
              <p style={cardText}>{text}</p>
              <span style={tag}>{price}</span>
            </Card>
          ))}
        </Grid>
      </Section>

      <Section id="أعمالي" title="أعمالي" text="نماذج أعمال ومشاريع تعرضها للزبائن.">
        <Grid>
          {works.map((w) => (
            <Card key={w}>
              <h3 style={cardTitle}>✨ {w}</h3>
              <p style={cardText}>
                مشروع قابل للتطوير وإضافة صور وتفاصيل لاحقاً.
              </p>
            </Card>
          ))}
        </Grid>
      </Section>

      <AITools />

      <Section
        id="الأسعار"
        title="الأسعار"
        text="باقات واضحة حتى الزبون يختار الخدمة المناسبة."
      >
        <Grid>
          {prices.map(([name, price, desc]) => (
            <Card key={name}>
              <h3 style={cardTitle}>{name}</h3>

              <h2 style={{ color: "#67e8f9", fontSize: 42, margin: "12px 0" }}>
                {price}
              </h2>

              <p style={cardText}>{desc}</p>

              <Link to="/contact">
                <button style={mainBtn}>اطلب الآن</button>
              </Link>
            </Card>
          ))}
        </Grid>
      </Section>

      <footer style={footer}>
        © 2026 مقتدى عبدالكريم المسلماوي — AI Services Platform
      </footer>
    </div>
  );
}

function Contact() {
  return (
    <div style={contactPage}>
      <div style={contactBox}>
        <h1 style={contactTitle}>اتصل بنا 📩</h1>

        <p style={heroText}>للطلبات، التعاون، أو الاستفسار عن الخدمات.</p>

        <div style={contactCard}>
          <h2>📧 Email</h2>
          <p style={contactText}>marco07803456@gmail.com</p>
        </div>

        <div style={contactCard}>
          <h2>📱 Phone / WhatsApp</h2>
          <p style={contactText}>+9647758897551</p>
        </div>

        <div style={contactCard}>
          <h2>🚀 الخدمات</h2>
          <p style={contactText}>
            تصميم مواقع، خدمات AI، صور، محتوى، واستشارات تقنية.
          </p>
        </div>

        <div style={{ display: "flex", gap: 15, flexWrap: "wrap", marginTop: 30 }}>
          <Link to="/">
            <button style={mainBtn}>العودة للرئيسية</button>
          </Link>

          <a
            href="https://wa.me/9647758897551"
            target="_blank"
            rel="noreferrer"
          >
            <button style={secondBtn}>راسلني واتساب</button>
          </a>
        </div>
      </div>
    </div>
  );
}

function Section({ id, title, text, children }) {
  return (
    <section id={id} style={section}>
      <h2 style={sectionTitle}>{title}</h2>
      <p style={sectionText}>{text}</p>
      {children}
    </section>
  );
}

function Grid({ children }) {
  return <div style={grid}>{children}</div>;
}

function Card({ children }) {
  return <div style={card}>{children}</div>;
}

const page = {
  minHeight: "100vh",
  width: "100%",
  background:
    "radial-gradient(circle at top left,#0e7490 0%,transparent 30%), radial-gradient(circle at top right,#7c3aed 0%,transparent 25%), #020617",
  color: "white",
  fontFamily: "Arial, sans-serif",
  overflowX: "hidden",
};

const header = {
  maxWidth: 1500,
  margin: "auto",
  padding: "24px 45px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid rgba(255,255,255,0.12)",
  flexWrap: "wrap",
  gap: 20,
};

const logo = {
  margin: 0,
  color: "white",
  fontSize: 30,
  fontWeight: 900,
};

const nav = {
  display: "flex",
  gap: 12,
  flexWrap: "wrap",
};

const navBtn = {
  textDecoration: "none",
  background: "rgba(255,255,255,0.10)",
  color: "white",
  border: "1px solid rgba(255,255,255,0.18)",
  padding: "14px 20px",
  borderRadius: 18,
  fontWeight: 800,
};

const contactBtn = {
  ...navBtn,
  background: "#22d3ee",
  color: "#020617",
  cursor: "pointer",
};

const hero = {
  maxWidth: 1500,
  margin: "auto",
  padding: "85px 45px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: 60,
  alignItems: "center",
};

const badge = {
  display: "inline-block",
  background: "rgba(34,211,238,0.12)",
  color: "#67e8f9",
  padding: "12px 20px",
  borderRadius: 999,
  border: "1px solid rgba(34,211,238,0.35)",
  fontWeight: 900,
};

const heroTitle = {
  fontSize: "clamp(42px, 6vw, 82px)",
  lineHeight: 1.08,
  color: "white",
  fontWeight: 900,
  margin: "25px 0",
};

const heroText = {
  color: "#e2e8f0",
  fontSize: 22,
  lineHeight: 1.8,
};

const mainBtn = {
  background: "linear-gradient(135deg,#22d3ee,#38bdf8)",
  color: "#020617",
  border: "none",
  padding: "18px 30px",
  borderRadius: 20,
  fontWeight: 900,
  fontSize: 18,
  cursor: "pointer",
};

const secondBtn = {
  background: "rgba(255,255,255,0.10)",
  color: "white",
  border: "1px solid rgba(255,255,255,0.18)",
  padding: "18px 30px",
  borderRadius: 20,
  fontWeight: 800,
  fontSize: 18,
  cursor: "pointer",
};

const photoBox = {
  position: "relative",
  background: "rgba(255,255,255,0.08)",
  padding: 12,
  borderRadius: 36,
};

const glow = {
  position: "absolute",
  inset: -20,
  background: "linear-gradient(135deg,#22d3ee,#7c3aed)",
  filter: "blur(60px)",
  opacity: 0.35,
  borderRadius: 40,
};

const photo = {
  position: "relative",
  width: "100%",
  height: 620,
  objectFit: "cover",
  borderRadius: 28,
  display: "block",
};

const section = {
  maxWidth: 1500,
  margin: "auto",
  padding: "45px",
};

const sectionTitle = {
  fontSize: 52,
  color: "white",
  fontWeight: 900,
  marginBottom: 10,
};

const sectionText = {
  color: "#cbd5e1",
  fontSize: 21,
  lineHeight: 1.8,
  marginBottom: 35,
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: 24,
};

const card = {
  background: "rgba(15,23,42,0.82)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 28,
  padding: 30,
  boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
};

const iconStyle = {
  fontSize: 42,
  marginBottom: 18,
};

const cardTitle = {
  color: "white",
  fontSize: 24,
  fontWeight: 900,
};

const cardText = {
  color: "#cbd5e1",
  fontSize: 17,
  lineHeight: 1.8,
};

const tag = {
  display: "inline-block",
  marginTop: 18,
  background: "rgba(34,211,238,0.14)",
  color: "#67e8f9",
  padding: "10px 15px",
  borderRadius: 999,
  fontWeight: 900,
};

const footer = {
  borderTop: "1px solid rgba(255,255,255,0.12)",
  padding: 35,
  textAlign: "center",
  color: "#cbd5e1",
};

const contactPage = {
  minHeight: "100vh",
  background:
    "radial-gradient(circle at top,#0e7490 0%,transparent 30%), #020617",
  color: "white",
  fontFamily: "Arial",
  padding: 45,
};

const contactBox = {
  maxWidth: 950,
  margin: "auto",
  background: "rgba(255,255,255,0.06)",
  padding: 45,
  borderRadius: 35,
  border: "1px solid rgba(255,255,255,0.12)",
};

const contactTitle = {
  color: "white",
  fontSize: "clamp(42px, 6vw, 70px)",
  fontWeight: 900,
};

const contactCard = {
  background: "rgba(15,23,42,0.85)",
  padding: 30,
  borderRadius: 24,
  marginTop: 22,
  border: "1px solid rgba(255,255,255,0.12)",
};

const contactText = {
  color: "#e2e8f0",
  fontSize: 22,
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}