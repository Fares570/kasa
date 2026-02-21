import logements from "../data/logement.json";
import Card from "../components/Card";

function Home() {
  return (
    <main className="home">
      <section className="home__banner">
        <h1>Chez vous, partout et ailleurs</h1>
      </section>

      <section className="cards-container">
        {logements.map((l) => (
          <Card key={l.id} id={l.id} title={l.title} cover={l.cover} />
        ))}
      </section>
    </main>
  );
}

export default Home;