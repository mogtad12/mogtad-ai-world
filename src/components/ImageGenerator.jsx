import { useState } from "react";

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  function generateImage() {
    if (!prompt.trim()) return;

    setLoading(true);

    const url =
      "https://image.pollinations.ai/prompt/" +
      encodeURIComponent(prompt) +
      "?width=1024&height=1024&seed=" +
      Date.now();

    setImageUrl(url);

    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }

  return (
    <div style={box}>
      <h2 style={title}>🎨 AI Image Generator</h2>

      <p style={text}>
        اكتب وصف للصورة، والموقع يولدها لك بالذكاء الاصطناعي مجاناً.
      </p>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="مثال: futuristic AI city, neon lights, ultra realistic"
        style={textarea}
      />

      <button onClick={generateImage} style={button}>
        {loading ? "جاري التوليد..." : "Generate Image"}
      </button>

      {imageUrl && (
        <div style={resultBox}>
          <img src={imageUrl} alt="AI Generated" style={image} />

          <a href={imageUrl} target="_blank" rel="noreferrer">
            <button style={downloadBtn}>فتح الصورة بحجم كامل</button>
          </a>
        </div>
      )}
    </div>
  );
}

const box = {
  marginTop: 35,
  background: "rgba(15,23,42,0.88)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 30,
  padding: 30,
};

const title = {
  color: "white",
  fontSize: 34,
  fontWeight: 900,
  marginTop: 0,
};

const text = {
  color: "#cbd5e1",
  fontSize: 18,
  lineHeight: 1.8,
};

const textarea = {
  width: "100%",
  minHeight: 130,
  marginTop: 20,
  background: "#020617",
  color: "white",
  border: "1px solid rgba(255,255,255,0.18)",
  borderRadius: 20,
  padding: 20,
  fontSize: 18,
  outline: "none",
  resize: "vertical",
};

const button = {
  marginTop: 18,
  background: "linear-gradient(135deg,#22d3ee,#38bdf8)",
  color: "#020617",
  border: "none",
  padding: "16px 28px",
  borderRadius: 18,
  fontWeight: 900,
  fontSize: 18,
  cursor: "pointer",
};

const resultBox = {
  marginTop: 30,
};

const image = {
  width: "100%",
  maxWidth: 650,
  borderRadius: 25,
  display: "block",
  border: "1px solid rgba(255,255,255,0.12)",
};

const downloadBtn = {
  marginTop: 18,
  background: "rgba(255,255,255,0.10)",
  color: "white",
  border: "1px solid rgba(255,255,255,0.18)",
  padding: "14px 22px",
  borderRadius: 16,
  fontWeight: 800,
  cursor: "pointer",
};