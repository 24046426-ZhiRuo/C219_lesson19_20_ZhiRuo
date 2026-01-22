import { useNavigate } from "react-router-dom";
import CardForm from "../components/CardForm";

function AddCard() {
  const navigate = useNavigate();

  const addCard = async (data) => {
    await fetch(process.env.REACT_APP_API_URL + "/addcard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    navigate("/cards");
  };

  return <CardForm onSubmit={addCard} />;
}

export default AddCard;
