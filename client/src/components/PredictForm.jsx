import { useState } from "react";

const FIELDS = [
  { name: "N", label: "Nitrogen (N)", min: 0, max: 200 },
  { name: "P", label: "Phosphorus (P)", min: 0, max: 200 },
  { name: "K", label: "Potassium (K)", min: 0, max: 300 },
  { name: "temperature", label: "Temperature (°C)", min: 0, max: 60 },
  { name: "humidity", label: "Humidity (%)", min: 0, max: 100 },
  { name: "ph", label: "pH", min: 0, max: 14 },
  { name: "rainfall", label: "Rainfall (mm)", min: 0, max: 500 },
];

export default function PredictForm({ onSubmit, loading }) {
  const [values, setValues] = useState(
    Object.fromEntries(FIELDS.map((f) => [f.name, ""]))
  );

  const handleChange = (e) =>
    setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      {FIELDS.map((f) => (
        <label key={f.name}>
          {f.label}
          <input
            type="number"
            step="any"
            name={f.name}
            min={f.min}
            max={f.max}
            value={values[f.name]}
            onChange={handleChange}
            required
          />
        </label>
      ))}
      <button type="submit" disabled={loading}>
        {loading ? "Predicting..." : "Recommend Crop"}
      </button>
    </form>
  );
}