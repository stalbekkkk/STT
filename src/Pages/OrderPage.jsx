import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import FoodCard from "../Components/FoodCard";
import CartSidebar from "../Components/CartSidebar";
import HeroSection from "../Components/HeroSection";

function OrderPage() {
  const [foods, setFoods] = useState([]);

  const fetchFoods = async () => {
    const querySnapshot = await getDocs(collection(db, "foods"));
    const foodsData = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setFoods(foodsData);
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const handleAddToCart = (food) => {
    console.log("Add to cart:", food);
  };

  return (
    <>
      <HeroSection />

      <div className="container page" id="menu">
        <h1 className="menu-title">Меню</h1>

        <div className="order-layout">
          <div className="foods-grid">
            {foods.map((food) => (
              <FoodCard key={food.id} food={food} onAdd={handleAddToCart} />
            ))}
          </div>

          <CartSidebar />
        </div>
      </div>
    </>
  );
}

export default OrderPage;