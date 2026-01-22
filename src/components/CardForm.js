import { useState, useEffect } from "react";
import "./CardForm.css";

function CardForm({ onSubmit, initialData }) {
  const [name, setName] = useState("");
  const [pic, setPic] = useState("");

  useEffect(() => {
    if (initialData) {
      setName(initialData.card_name);
      setPic(initialData.card_pic);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      card_name: name,
      card_pic: pic
    });
  };

  return (
    <div className="form-wrapper">
      <form className="card-form" onSubmit={handleSubmit}>
        <h2>{initialData ? "Edit Card" : "Add Card"}</h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Card Name"
          required
        />

        <input
          value={pic}
          onChange={(e) => setPic(e.target.value)}
          placeholder="Image URL"
          required
        />

        <button type="submit">
          Save
        </button>
      </form>
    </div>
  );
}

export default CardForm;
