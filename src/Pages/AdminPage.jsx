import { useState } from "react";
import { addDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { initialFoods } from "../data/foods";

function AdminPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !price || !imageUrl) {
      alert("Бардык талааларды толтур");
      return;
    }

    const newFood = {
      name,
      price: Number(price),
      imageUrl,
    };

    await addDoc(collection(db, "foods"), newFood);

    alert("Жаңы тамак кошулду");
    setName("");
    setPrice("");
    setImageUrl("");
  };

  const seedFoods = async () => {
    const snapshot = await getDocs(collection(db, "foods"));

    if (!snapshot.empty) {
      alert("foods уже заполнен");
      return;
    }

    for (const food of initialFoods) {
      await addDoc(collection(db, "foods"), food);
    }

    alert("20 товаров загружены в Firebase");
  };

  return (
    <div className="container page">
      <h1>Менюга тамак кошуу</h1>

      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Тамактын аталышы"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Баасы"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="Сүрөт URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <button type="submit">Кошуу</button>
      </form>

      <button className="seed-btn" onClick={seedFoods}>
        Загрузить 20 стартовых товаров
      </button>
    </div>
  );
}

export default AdminPage;