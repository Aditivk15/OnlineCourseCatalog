/*export default function RatingStars({ rating = 0 }) {
  return (
    <div>
      {[1,2,3,4,5].map(star => (
        <span
          key={star}
          style={{
            color: star <= rating ? "#facc15" : "#d1d5db"
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}*/

export default function RatingStars({ rating = 0 }) {
  return (
    <div style={{ fontSize: "14px", color: "#facc15" }}>
      {"★".repeat(Math.round(rating))}
      <span style={{ color: "#d1d5db" }}>
        {"★".repeat(5 - Math.round(rating))}
      </span>
    </div>
  );
}
