import { useState } from "react";

export default function Recommend() {
  const [formData, setFormData] = useState({
    N: "",
    P: "",
    K: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([
    { id: 1, crop: "Rice", date: "Oct 7, 2026 at 3:45 PM", confidence: 92.5 },
    { id: 2, crop: "Wheat", date: "Oct 6, 2026 at 2:15 PM", confidence: 81.2 },
    { id: 3, crop: "Cotton", date: "Oct 5, 2026 at 11:20 AM", confidence: 71.8 },
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const validateForm = () => {
    const { N, P, K, temperature, humidity, ph, rainfall } = formData;

    if (!N || !P || !K || !temperature || !humidity || !ph || !rainfall) {
      setError("❌ All fields are required");
      return false;
    }

    const nVal = parseFloat(N);
    const pVal = parseFloat(P);
    const kVal = parseFloat(K);
    const tempVal = parseFloat(temperature);
    const humVal = parseFloat(humidity);
    const phVal = parseFloat(ph);
    const rainVal = parseFloat(rainfall);

    if (nVal < 0 || nVal > 100) {
      setError("❌ Nitrogen must be between 0-100");
      return false;
    }
    if (pVal < 0 || pVal > 100) {
      setError("❌ Phosphorus must be between 0-100");
      return false;
    }
    if (kVal < 0 || kVal > 100) {
      setError("❌ Potassium must be between 0-100");
      return false;
    }
    if (tempVal < 0 || tempVal > 60) {
      setError("❌ Temperature must be between 0-60°C");
      return false;
    }
    if (humVal < 0 || humVal > 100) {
      setError("❌ Humidity must be between 0-100%");
      return false;
    }
    if (phVal < 0 || phVal > 14) {
      setError("❌ pH must be between 0-14");
      return false;
    }
    if (rainVal < 0 || rainVal > 5000) {
      setError("❌ Rainfall must be between 0-5000mm");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Simulate API call to backend
      // In real implementation, this would call:
      // const response = await predictCrop(formData);
      
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Mock result - in real app, this comes from ML model
      const mockResult = {
        recommended: "Rice",
        top3: [
          { crop: "Rice", confidence: 92.5 },
          { crop: "Wheat", confidence: 78.3 },
          { crop: "Maize", confidence: 65.1 },
        ],
      };

      setResult(mockResult);

      // Add to history
      const newHistory = {
        id: history.length + 1,
        crop: mockResult.recommended,
        date: new Date().toLocaleString(),
        confidence: mockResult.top3[0].confidence,
      };
      setHistory((prev) => [newHistory, ...prev.slice(0, 9)]);
    } catch (err) {
      setError("❌ Error getting recommendation. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const confidenceLevel = (confidence) => {
    if (confidence >= 85) return "High confidence";
    if (confidence >= 70) return "Good alternative";
    return "Moderate confidence";
  };

  const confidenceDescription = (confidence, position) => {
    if (position === 0) return "Best choice for your conditions";
    if (position === 1) return "Well-suited to your soil";
    return "Check local conditions";
  };

  return (
    <>
      <section className="recommend-hero">
        <div className="recommend-hero-inner">
          <p className="eyebrow">Crop Recommendation</p>
          <h1>Find your ideal crop in seconds.</h1>
          <p className="hero-sub">
            Enter your soil nutrients and local weather. Our AI will rank the best crops for your land.
          </p>
        </div>
      </section>

      <section className="recommend-container">
        {/* Left Column - Form */}
        <div className="recommend-left">
          <h2>Your soil & weather</h2>
          <form onSubmit={handleSubmit} className="recommend-form">
            {/* Row 1: N, P */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="N">Nitrogen (N)</label>
                <input
                  type="number"
                  id="N"
                  name="N"
                  placeholder="0-100"
                  min="0"
                  max="100"
                  step="0.1"
                  value={formData.N}
                  onChange={handleChange}
                />
                <p className="field-hint">Supports leaf and stem growth</p>
              </div>
              <div className="form-group">
                <label htmlFor="P">Phosphorus (P)</label>
                <input
                  type="number"
                  id="P"
                  name="P"
                  placeholder="0-100"
                  min="0"
                  max="100"
                  step="0.1"
                  value={formData.P}
                  onChange={handleChange}
                />
                <p className="field-hint">Helps roots and flowering</p>
              </div>
            </div>

            {/* Row 2: K, Temperature */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="K">Potassium (K)</label>
                <input
                  type="number"
                  id="K"
                  name="K"
                  placeholder="0-100"
                  min="0"
                  max="100"
                  step="0.1"
                  value={formData.K}
                  onChange={handleChange}
                />
                <p className="field-hint">Improves overall plant health</p>
              </div>
              <div className="form-group">
                <label htmlFor="temperature">Temperature (°C)</label>
                <input
                  type="number"
                  id="temperature"
                  name="temperature"
                  placeholder="15-45"
                  min="0"
                  max="60"
                  step="0.1"
                  value={formData.temperature}
                  onChange={handleChange}
                />
                <p className="field-hint">Average temperature</p>
              </div>
            </div>

            {/* Row 3: Humidity, pH */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="humidity">Humidity (%)</label>
                <input
                  type="number"
                  id="humidity"
                  name="humidity"
                  placeholder="0-100"
                  min="0"
                  max="100"
                  step="0.1"
                  value={formData.humidity}
                  onChange={handleChange}
                />
                <p className="field-hint">Relative humidity</p>
              </div>
              <div className="form-group">
                <label htmlFor="ph">Soil pH</label>
                <input
                  type="number"
                  id="ph"
                  name="ph"
                  placeholder="4-9"
                  min="0"
                  max="14"
                  step="0.1"
                  value={formData.ph}
                  onChange={handleChange}
                />
                <p className="field-hint">Acidic or alkaline</p>
              </div>
            </div>

            {/* Row 4: Rainfall */}
            <div className="form-group full-width">
              <label htmlFor="rainfall">Rainfall (mm)</label>
              <input
                type="number"
                id="rainfall"
                name="rainfall"
                placeholder="0-3000"
                min="0"
                max="5000"
                step="0.1"
                value={formData.rainfall}
                onChange={handleChange}
              />
              <p className="field-hint">Annual or seasonal rainfall</p>
            </div>

            {error && <p className="error-msg">{error}</p>}

            <button type="submit" className="btn-green" disabled={loading}>
              {loading ? "Analyzing..." : "Get Recommendation"}
            </button>
          </form>
        </div>

        {/* Right Column - Results */}
        <div className="recommend-right">
          <h2>Top 3 crops for you</h2>

          {result ? (
            <div className="results-section">
              {result.top3.map((item, idx) => (
                <div key={idx} className="result-card">
                  <div className="result-header">
                    <p className="result-crop">{idx + 1}. {item.crop}</p>
                    <p className="result-confidence">{item.confidence}%</p>
                  </div>
                  <div className="confidence-bar">
                    <div
                      className="confidence-fill"
                      style={{ width: `${item.confidence}%` }}
                    ></div>
                  </div>
                  <p className="confidence-level">
                    {confidenceLevel(item.confidence)} • {confidenceDescription(item.confidence, idx)}
                  </p>
                </div>
              ))}

              <p className="result-note">
                These results are based on your soil and weather data. Always consult local farming practices 
                and weather forecasts before planting.
              </p>
            </div>
          ) : (
            <div className="no-results">
              <p>Fill in the form and click "Get Recommendation" to see your top 3 crops.</p>
            </div>
          )}
        </div>
      </section>

      {/* History Section */}
      <section className="recommend-history">
        <h2>Your prediction history</h2>
        <p className="history-subtitle">Last 10 recommendations</p>

        <div className="history-list">
          {history.length > 0 ? (
            history.map((item) => (
              <div key={item.id} className="history-item">
                <div className="history-left">
                  <p className="history-crop">{item.crop}</p>
                  <p className="history-date">{item.date}</p>
                </div>
                <p className="history-confidence">{item.confidence}%</p>
              </div>
            ))
          ) : (
            <p className="no-history">No predictions yet. Start with the form above!</p>
          )}
        </div>

        {history.length > 3 && (
          <p className="history-more">
            Showing {Math.min(history.length, 10)} of {history.length} predictions.
          </p>
        )}
      </section>
    </>
  );
}