import { useState } from "react";
import { addDoc, collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { initialFoods } from "../data/foods";

function AdminPage() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !price || !imageUrl || !category) {
      alert("Бардык талааларды толтур");
      return;
    }

    try {
      const newFood = {
        name,
        price: Number(price),
        imageUrl,
        category,
      };

      await addDoc(collection(db, "foods"), newFood);

      alert("Жаңы тамак кошулду");

      setName("");
      setPrice("");
      setImageUrl("");
      setCategory("");
    } catch (error) {
      console.error(error);
      alert("Ошибка при добавлении");
    }
  };

  const seedFoods = async () => {
    try {
      const snapshot = await getDocs(collection(db, "foods"));

      if (!snapshot.empty) {
        alert("foods уже заполнен");
        return;
      }

      for (const food of initialFoods) {
        await addDoc(collection(db, "foods"), food);
      }

      alert("20 товаров загружены");
    } catch (error) {
      console.error(error);
      alert("Ошибка seed");
    }
  };

  return (
    <div className="container page">
      <h1>Admin Panel</h1>

      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Название"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Цена"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="text"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <input
          type="text"
          placeholder="Категория (burger, sushi...)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <button type="submit">Добавить</button>
      </form>

      <button className="seed-btn" onClick={seedFoods}>
        Загрузить 20 товаров
      </button>
    </div>
  );
}

export default AdminPage;