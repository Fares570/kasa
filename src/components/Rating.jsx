function Rating({ value }) {
  const rating = Number(value);
  return (
    <div className="rating">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= rating ? "star active" : "star"}>
          ★
        </span>
      ))}
    </div>
  );
}
export default Rating;