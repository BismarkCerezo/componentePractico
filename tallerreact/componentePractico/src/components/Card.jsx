import { useState } from "react";

function Card({ title, description }) {
  const [showInfo, setShowInfo] = useState(false);

  function toggleInfo() {
    if (showInfo === true) {
      setShowInfo(false);
    } else {
      setShowInfo(true);
    }
  }

  return (
    <div className="card">
      <h3>{title}</h3>

      <button onClick={toggleInfo}>
        {showInfo ? "Ocultar" : "Ver más"}
      </button>

      {showInfo && <p>{description}</p>}
    </div>
  );
}

export default Card;