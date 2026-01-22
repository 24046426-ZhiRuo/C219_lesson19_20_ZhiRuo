import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CardForm from "../components/CardForm";

function EditCard() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [card, setCard] = useState(null);

  useEffect(() => {
    fetch(process.env.REACT_APP_API_URL + "/allcards")
      .then(res => res.json())
      .then(data => {
        const found = data.find(c => c.id === Number(id));
        setCard(found);
      });
  }, [id]);

  const updateCard = async (data) => {
    await fetch(process.env.REACT_APP_API_URL + "/updatecard/" + id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    navigate("/cards");
  };

  if (!card) return <p>Loading...</p>;

  return <CardForm onSubmit={updateCard} initialData={card} />;
}

export default EditCard;
