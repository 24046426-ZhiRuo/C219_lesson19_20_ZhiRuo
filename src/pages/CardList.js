import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";

function CardList() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    fetch(process.env.REACT_APP_API_URL + "/allcards")
      .then(res => res.json())
      .then(data => setCards(data));
  }, []);

  const deleteCard = async (id) => {
    await fetch(process.env.REACT_APP_API_URL + "/deletecard/" + id, {
      method: "DELETE"
    });

    setCards(cards.filter(card => card.id !== id));
  };

  return (
    <div className="app">
      <h1>Cards</h1>

      <Link className="button" to="/cards/new">
        Add Card
      </Link>

      <div className="card-grid">
        {cards.map(card => (
          <Card
            key={card.id}
            card={card}
            onDelete={deleteCard}
          />
        ))}
      </div>
    </div>
  );
}

export default CardList;
