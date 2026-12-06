import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const SAMPLE = [
  { crop: "Rice", pct: 93.5, main: true },
  { crop: "Jute", pct: 6.5 },
  { crop: "Apple", pct: 0.0 },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <p className="eyebrow">AI crop recommendation</p>
            <h1>Hello, {user.name}.<br />Find the right crop for your land.</h1>
            <p className="hero-sub">
              Enter your soil nutrients and weather details. Our model suggests the three
              most suitable crops with a confidence score.
            </p>
            <div className="hero-actions">
              <Link to="/recommend" className="btn-gold">Get Crop Recommendation</Link>
              <Link to="/about" className="btn-ghost">Learn how it works</Link>
            </div>
          </div>

          <div className="preview-card">
            <p className="preview-title">Quick preview</p>
            <p className="preview-sub">Sample result for one set of inputs</p>
            {SAMPLE.map((s) => (
              <div className="preview-row" key={s.crop}>
                <span className={s.main ? "bold" : ""}>{s.crop}</span>
                <div className="track">
                  <div className={s.main ? "fill main" : "fill"} style={{ width: `${Math.max(s.pct, 1)}%` }} />
                </div>
                <span className={s.main ? "bold" : ""}>{s.pct.toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Built on real data</h2>
        <p className="section-sub">Everything you need to know before you plant.</p>
        <div className="grid3">
          <div className="stat-card"><div className="stat">7</div><h3>Simple inputs</h3>
            <p>Nitrogen, phosphorus, potassium, temperature, humidity, pH and rainfall.</p></div>
          <div className="stat-card"><div className="stat">22</div><h3>Crops covered</h3>
            <p>From rice and maize to cotton, mango and coffee.</p></div>
          <div className="stat-card"><div className="stat">3</div><h3>Ranked suggestions</h3>
            <p>Top three crops, each with a confidence percentage.</p></div>
        </div>
      </section>

      <section className="section">
        <h2>How it works</h2>
        <div className="grid3 steps">
          <div><span className="step-no">1</span><h3>Enter your details</h3><p>Fill the soil and weather form.</p></div>
          <div><span className="step-no">2</span><h3>AI analyses</h3><p>The Random Forest model compares them with its training data.</p></div>
          <div><span className="step-no">3</span><h3>Get your crop</h3><p>See the best match and save it to your history.</p></div>
        </div>
      </section>

      <section className="section">
        <div className="cta">
          <div>
            <h2>Ready to check your soil?</h2>
            <p>It takes less than a minute.</p>
          </div>
          <Link to="/recommend" className="btn-green">Start Recommendation</Link>
        </div>
      </section>
    </>
  );
}