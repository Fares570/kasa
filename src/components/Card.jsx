import { Link } from "react-router-dom";

function Card({ id, title, cover }) {
  return (
    <Link to={`/housing/${id}`} className="card">
      <article className="card__item" style={{ backgroundImage: `url(${cover})` }}>
        <h2 className="card__title">{title}</h2>
      </article>
    </Link>
  );
}

export default Card;