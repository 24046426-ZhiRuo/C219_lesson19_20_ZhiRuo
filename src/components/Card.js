import { Link } from "react-router-dom";

function Card({ card, onDelete }) {
  const handleDelete = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this card?"
    );

    if (confirmed) {
      onDelete(card.id);
    }
  };

  return (
    <div className="card">
      <img src={card.card_pic} alt={card.card_name} />
      <h3>{card.card_name}</h3>

      <Link className="button" to={`/cards/${card.id}/edit`}>
        Edit
      </Link>

      <button className="button danger" onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
}

export default Card;

