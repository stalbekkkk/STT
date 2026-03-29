import { useEffect, useMemo, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import FoodCard from "../Components/FoodCard";
import CartSidebar from "../Components/CartSidebar";
import HeroSection from "../Components/HeroSection";

function OrderPage() {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("default");
  const [loading, setLoading] = useState(true);

  const fetchFoods = async () => {
    try {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, "foods"));
      const foodsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setFoods(foodsData);
    } catch (error) {
      console.error("Ошибка при загрузке foods:", error);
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

    if (search.trim()) {
      result = result.filter((food) =>
        food.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sortType === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortType === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortType === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [foods, search, sortType]);

  return (
    <>
      <HeroSection />

      <div className="container page" id="menu">
        <div className="menu-header">
          <div>
            <p className="section-subtitle">Choose your favorite food</p>
            <h1 className="menu-title">Меню</h1>
          </div>
        </div>

        <div className="menu-toolbar">
          <input
            type="text"
            placeholder="Поиск еды..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="menu-search"
          />

          <select
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
            className="menu-select"
          >
            <option value="default">Без сортировки</option>
            <option value="price-asc">Сначала дешёвые</option>
            <option value="price-desc">Сначала дорогие</option>
            <option value="name">По названию</option>
          </select>
        </div>

        <div className="order-layout">
          <div>
            {loading ? (
              <p className="empty-text">Загрузка меню...</p>
            ) : filteredFoods.length === 0 ? (
              <p className="empty-text">Ничего не найдено</p>
            ) : (
              <div className="foods-grid">
                {filteredFoods.map((food) => (
                  <FoodCard key={food.id} food={food} onAdd={handleAddToCart} />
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