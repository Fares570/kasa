import { useParams, Navigate } from "react-router-dom";
import logements from "../data/logement.json";
import Carousel from "../components/Carousel";
import Collapse from "../components/Collapse";
import Tag from "../components/Tag";
import Rating from "../components/Rating";

function Housing() {
  const { id } = useParams();
  const logement = logements.find((l) => l.id === id);

  // 404 si id inconnu (exigence OC)
  if (!logement) return <Navigate to="/404" replace />;

  const [firstName, lastName] = logement.host.name.split(" ");

  return (
    <main className="housing">
      <Carousel pictures={logement.pictures} />

      <section className="housing__top">
        <div className="housing__left">
          <h1 className="housing__title">{logement.title}</h1>
          <p className="housing__location">{logement.location}</p>

          <div className="housing__tags">
            {logement.tags.map((t) => (
              <Tag key={t} label={t} />
            ))}
          </div>
        </div>

        <div className="housing__right">
          <div className="host">
            <div className="host__name">
              <span>{firstName}</span>
              <span>{lastName}</span>
            </div>
            <img className="host__avatar" src={logement.host.picture} alt={logement.host.name} />
          </div>

          <Rating value={logement.rating} />
        </div>
      </section>

      <section className="housing__bottom">
        <Collapse title="Description" content={logement.description} />
        <Collapse title="Équipements" content={logement.equipments} />
      </section>
    </main>
  );
}

export default Housing;