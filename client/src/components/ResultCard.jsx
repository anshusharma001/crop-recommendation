export default function ResultCard({ result }) {
  if (!result) return null;

  return (
    <div className="result">
      <h2>Recommended Crop: {result.recommended}</h2>
      <h3>Top 3 Suggestions</h3>
      {result.top3.map((item) => (
        <div key={item.crop} className="bar-row">
          <span>{item.crop}</span>
          <div className="bar">
            <div className="fill" style={{ width: `${item.confidence}%` }} />
          </div>
          <span>{item.confidence}%</span>
        </div>
      ))}
    </div>
  );
}