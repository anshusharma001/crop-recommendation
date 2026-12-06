import { Link } from "react-router-dom";

const INPUTS = [
  { name: "Nitrogen (N)", text: "Supports leaf and stem growth." },
  { name: "Phosphorus (P)", text: "Helps roots and flowering." },
  { name: "Potassium (K)", text: "Improves overall plant health." },
  { name: "Temperature", text: "Average temperature in °C." },
  { name: "Humidity", text: "Relative humidity in percent." },
  { name: "Soil pH", text: "How acidic or alkaline the soil is." },
  { name: "Rainfall", text: "Rainfall in millimetres." },
];

const STEPS = [
  { no: "STEP 1", title: "React website", text: "The form and pages you see." },
  { no: "STEP 2", title: "Node + Express", text: "Checks login and passes your data on." },
  { no: "STEP 3", title: "Python AI model", text: "A Random Forest ranks the best crops." },
  { no: "STEP 4", title: "MongoDB", text: "Saves your history to your profile." },
];

const STATS = [
  { value: "7", label: "Input values" },
  { value: "22", label: "Crops covered" },
  { value: "2,200", label: "Training samples" },
  { value: "3", label: "Ranked results" },
];

export default function About() {
  return (
    <>
      <section className="hero about-hero">
        <div className="about-hero-inner">
          <p className="eyebrow">About CropAI</p>
          <h1>Smarter crop choices, backed by data.</h1>
          <p className="hero-sub">
            CropAI studies your soil nutrients and local weather to suggest the crops
            most likely to grow well on your land.
          </p>
        </div>
      </section>

      <section className="section why">
        <div className="why-text">
          <h2>Why we built it</h2>
          <p>
            Choosing what to plant is a big decision. A wrong guess costs a season.
            CropAI turns seven simple measurements into a clear, ranked suggestion so
            the choice rests on evidence.
          </p>
          <p>
            It is a decision aid, not a replacement for local farming knowledge. Use it
            alongside advice from your local agriculture office.
          </p>
        </div>
        <div className="why-stats">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="stat">{s.value}</div>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>What we look at</h2>
        <p className="section-sub">The seven inputs the model uses.</p>
        <div className="input-grid">
          {INPUTS.map((i) => (
            <div className="input-card" key={i.name}>
              <p className="input-name">{i.name}</p>
              <p>{i.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>How the system works</h2>
        <p className="section-sub">From your form to your result, in four connected parts.</p>
        <div className="flow">
          {STEPS.map((s, idx) => (
            <div className="flow-item" key={s.no}>
              <div className="flow-card">
                <p className="flow-no">{s.no}</p>
                <p className="flow-title">{s.title}</p>
                <p>{s.text}</p>
              </div>
              {idx < STEPS.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="note-box">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8a6a1c"
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
            <circle cx="12" cy="12" r="10" /><path d="M12 8v5" /><path d="M12 16.5h.01" />
          </svg>
          <div>
            <h3>Good to know</h3>
            <p>
              Results come from patterns in a fixed dataset of 22 crops. Local factors
              such as seed variety, pests, irrigation and market prices are not included.
              Treat the output as a starting point.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="cta">
          <div>
            <h2>Try it with your own soil</h2>
            <p>Get your top three crops in under a minute.</p>
          </div>
          <Link to="/recommend" className="btn-green">Start Recommendation</Link>
        </div>
      </section>
    </>
  );
}