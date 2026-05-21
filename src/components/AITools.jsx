import ImageGenerator from "./ImageGenerator";

const tools = [
  {
    name: "AI Image Generator",
    icon: "🎨",
    desc: "أداة توليد صور مجانية من خلال البرومبت.",
    status: "يعمل الآن",
    active: true,
  },
  {
    name: "AI Chatbot",
    icon: "💬",
    desc: "دردشة ذكية داخل الموقع نضيفها بالمرحلة القادمة.",
    status: "قريباً",
    active: false,
  },
  {
    name: "AI Video Generator",
    icon: "🎬",
    desc: "توليد فيديوهات قصيرة بالذكاء الاصطناعي لاحقاً.",
    status: "قريباً",
    active: false,
  },
  {
    name: "Website AI Editor",
    icon: "🛠️",
    desc: "مساعد يعدل واجهة الموقع حسب البرومبت مستقبلاً.",
    status: "قريباً",
    active: false,
  },
];

export default function AITools() {
  return (
    <>
      <section id="أدوات AI" style={section}>
        <h2 style={title}>أدوات AI</h2>

        <p style={text}>
          أدوات ذكية داخل الموقع. أول أداة مفعّلة الآن هي توليد الصور بالذكاء الاصطناعي.
        </p>

        <div style={grid}>
          {tools.map((tool) => (
            <div key={tool.name} style={card}>
              <div style={icon}>{tool.icon}</div>

              <h3 style={cardTitle}>{tool.name}</h3>

              <p style={cardText}>{tool.desc}</p>

              {tool.active ? (
                <a href="#image-generator" style={{ textDecoration: "none" }}>
                  <button style={activeBtn}>{tool.status}</button>
                </a>
              ) : (
                <button style={disabledBtn} disabled>
                  {tool.status}
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      <section style={generatorSection}>
        <ImageGenerator />
      </section>
    </>
  );
}

const section = {
  maxWidth: 1500,
  margin: "auto",
  padding: "45px",
};

const generatorSection = {
  maxWidth: 1500,
  margin: "auto",
  padding: "0 45px 80px",
};

const title = {
  fontSize: 52,
  color: "white",
  fontWeight: 900,
};

const text = {
  color: "#cbd5e1",
  fontSize: 21,
  lineHeight: 1.8,
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: 24,
  marginTop: 35,
};

const card = {
  background: "rgba(15,23,42,0.82)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 28,
  padding: 30,
  boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
};

const icon = {
  fontSize: 44,
  marginBottom: 12,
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

const activeBtn = {
  marginTop: 18,
  background: "rgba(34,197,94,0.16)",
  color: "#86efac",
  border: "1px solid rgba(34,197,94,0.25)",
  padding: "12px 18px",
  borderRadius: 999,
  fontWeight: 900,
  cursor: "pointer",
};

const disabledBtn = {
  marginTop: 18,
  background: "rgba(34,211,238,0.14)",
  color: "#67e8f9",
  border: "1px solid rgba(34,211,238,0.18)",
  padding: "12px 18px",
  borderRadius: 999,
  fontWeight: 900,
  cursor: "not-allowed",
};