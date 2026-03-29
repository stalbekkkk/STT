import { useEffect, useMemo, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import FoodCard from "../Components/FoodCard";
import CartSidebar from "../Components/CartSidebar";
import HeroSection from "../Components/HeroSection";

function OrderPage() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  const fetchFoods = async () => {
    try {
      const snapshot = await getDocs(collection(db, "foods"));
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setFoods(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleAddToCart = (food) => {
    console.log("Add to cart:", food);
  };

  const filteredFoods = useMemo(() => {
    let result = [...foods];

    if (category !== "all") {
      result = result.filter((f) => f.category === category);
    }

    if (search.trim()) {
      result = result.filter((f) =>
        f.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    return result;
  }, [foods, search, category]);

  return (
    <>
      <HeroSection />

      <div className="container page" id="menu">
        <h1 className="menu-title">Меню</h1>

        {/* 🔥 ФИЛЬТР */}
        <div className="category-filter">
          <button onClick={() => setCategory("all")}>Все</button>
          <button onClick={() => setCategory("burger")}>🍔 Бургеры</button>
          <button onClick={() => setCategory("pizza")}>🍕 Пицца</button>
          <button onClick={() => setCategory("sushi")}>🍣 Суши</button>
          <button onClick={() => setCategory("drink")}>🥤 Напитки</button>
          <button onClick={() => setCategory("dessert")}>🍩 Десерты</button>
        </div>

        {/* 🔍 ПОИСК */}
        <input
          type="text"
          placeholder="Поиск еды..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="menu-search"
        />

        <div className="order-layout">
          <div>
            {loading ? (
              <p>Загрузка...</p>
            ) : filteredFoods.length === 0 ? (
              <p>Ничего не найдено</p>
            ) : (
              <div className="foods-grid">
                {filteredFoods.map((food) => (
                  <FoodCard
                    key={food.id}
                    food={food}
                    onAdd={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </div>

          <CartSidebar />
        </div>
      </div>
    </>
  );
}

export default OrderPage;