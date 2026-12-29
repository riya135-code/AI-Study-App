import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import "./App.css";

const SUBJECTS = [
  "JavaScript",
  "React",
  "Python",
  "HTML & CSS",
  "Modern Indian History",
  "Political Science",
];

const TOOLKIT = [
  { num: "01", name: "React" },
  { num: "02", name: "Vite" },
  { num: "03", name: "React Router" },
  { num: "04", name: "Google Gemini AI" },
  { num: "05", name: "Fetch API" },
  { num: "06", name: "CSS" },
];

export default function App() {
  const [page, setPage] = useState("home");
  const [subject, setSubject] = useState("JavaScript");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAsk(e) {
    e.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("Missing VITE_GEMINI_API_KEY in .env file.");
      }

      const ai = new GoogleGenAI({ apiKey });
      const res = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: `Subject: ${subject}\nExplain clearly with headings, concise points, and one practical example:\n${question}`,
      });

      setAnswer(res.text || "No response received.");
    } catch (err) {
      setError(err.message || "Request failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setPage("home")}>
          <span className="brand-box">AI</span>
          <span>AI / STUDY</span>
        </button>

        <nav className="nav">
          <button
            className={page === "home" ? "nav-link active" : "nav-link"}
            onClick={() => setPage("home")}
          >
            Home
          </button>
          <button
            className={page === "assistant" ? "nav-link active" : "nav-link"}
            onClick={() => setPage("assistant")}
          >
            Assistant
          </button>
          <button
            className={page === "about" ? "nav-link active" : "nav-link"}
            onClick={() => setPage("about")}
          >
            About
          </button>
        </nav>
      </header>

      {page === "home" && (
        <main className="home-grid">
          <section className="hero-left">
            <p className="eyebrow">PERSONAL LEARNING SYSTEM / 01</p>
            <h1>
              Smart learning <span>with AI.</span>
            </h1>
            <p className="hero-sub">
              A focused AI study partner for breaking down difficult topics,
              finding the gaps, and moving forward with clarity.
            </p>
            <div className="cta-row">
              <button className="btn-primary" onClick={() => setPage("assistant")}>
                Start a study session -&gt;
              </button>
              <button className="btn-secondary" onClick={() => setPage("about")}>
                Explore the system
              </button>
            </div>
            <p className="footnote">
              <span className="dot" /> Built for curious minds · Clear answers, less noise
            </p>
          </section>

          <aside className="focus-card">
            <div className="focus-top">
              <span>SESSION / 01</span>
              <span className="pill">READY</span>
            </div>
            <p className="focus-label">TODAY&apos;S FOCUS</p>
            <h2>Understand the why.</h2>
            <p className="focus-desc">
              Ask one good question. Build from there.
            </p>
            <div className="progress-meta">
              <span>Learning momentum</span>
              <span>72%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: "72%" }} />
            </div>
            <div className="tags">
              <span>JavaScript</span>
              <span>React</span>
              <span>Python</span>
            </div>
          </aside>
        </main>
      )}

      {page === "assistant" && (
        <main className="assistant-wrap">
          <h1>AI Study Assistant</h1>
          <p className="muted">Ask anything related to your study</p>

          <form className="panel" onSubmit={handleAsk}>
            <label className="field-label" htmlFor="subject">
              Select Subject:
            </label>
            <select
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <label className="field-label" htmlFor="question">
              Select Question:
            </label>
            <textarea
              id="question"
              rows={5}
              placeholder="Example: What is Hoisting?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />

            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? "Thinking..." : "Ask AI-Assistant"}
            </button>
          </form>

          {error && <div className="error-box">{error}</div>}

          {answer && (
            <section className="panel output-panel">
              <div className="output-head">
                <h2>{subject} — Explanation</h2>
                <button
                  className="btn-secondary"
                  type="button"
                  onClick={() => navigator.clipboard.writeText(answer)}
                >
                  Copy
                </button>
              </div>
              <pre className="output-text">{answer}</pre>
            </section>
          )}
        </main>
      )}

      {page === "about" && (
        <main className="about-wrap">
          <p className="eyebrow">THE STUDY SPACE</p>
          <h1>
            Learning, made more <span>focused.</span>
          </h1>
          <p className="hero-sub">
            AI Study Assistant helps students turn difficult questions into clear,
            useful explanations they can actually learn from.
          </p>

          <div className="meta-line">
            <span><i className="dot" /> BUILT FOR CURIOUS MINDS</span>
            <span>01 / ABOUT THE PROJECT</span>
          </div>

          <hr className="rule" />

          <div className="about-grid">
            <div>
              <p className="eyebrow">WHY IT EXISTS</p>
              <h2>A calmer way to get unstuck.</h2>
              <p className="muted">
                Ask a question, choose a subject, and get an answer that meets
                you at your level. The goal is not just to finish homework, but
                to make the next concept feel a little less intimidating.
              </p>
            </div>

            <div>
              <p className="eyebrow">THE TOOLKIT</p>
              <div className="toolkit-grid">
                {TOOLKIT.map((item) => (
                  <div className="tool-item" key={item.num}>
                    <span>{item.num}</span>
                    <strong>{item.name}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <footer className="footer">
            <div>
              <strong>AI.STUDY</strong>
              <p className="muted">Small steps. Clear answers. Better learning.</p>
            </div>
            <div className="footer-links">
              <button onClick={() => setPage("home")}>Home</button>
              <button onClick={() => setPage("assistant")}>Ask the assistant</button>
            </div>
            <span className="muted">© 2026 AI Study Assistant</span>
          </footer>
        </main>
      )}
    </div>
  );
}