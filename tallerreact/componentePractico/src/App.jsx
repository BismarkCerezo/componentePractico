import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from "./components/Footer";
function App() {
  const coffeeData = [
    {
      id: 1,
      title: "Origen del Café",
      description:
        "El café tiene sus orígenes en Etiopía y actualmente es una de las bebidas más consumidas del mundo."
    },
    {
      id: 2,
      title: "Tipos de Café",
      description:
        "Los tipos más conocidos son Arábica y Robusta, cada uno con sabores y características diferentes."
    },
    {
      id: 3,
      title: "Métodos de Preparación",
      description:
        "Existen métodos como espresso, prensa francesa, filtrado y moka."
    },
    {
      id: 4,
      title: "Importancia Cultural",
      description:
        "Las cafeterías son espacios de reunión, estudio y socialización."
    }
  ];

  const cards = [];

  for (let i = 0; i < coffeeData.length; i++) {
    cards.push(
      <Card
        key={coffeeData[i].id}
        title={coffeeData[i].title}
        description={coffeeData[i].description}
      />
    );
  }

  return (
    <>
      <Navbar />
      <Hero />

      <section className="section">
        <h2>Conceptos sobre Café</h2>
        <div className="cards-container">{cards}</div>
      </section>

      <Footer />
    </>
  );
}

export default App;