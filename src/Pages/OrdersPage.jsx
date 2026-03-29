import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

function OrdersPage() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const querySnapshot = await getDocs(collection(db, "orders"));
    const ordersData = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setOrders(ordersData);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="container page">
      <h1>Заказдар</h1>

      <div className="orders-list">
        {orders.length === 0 ? (
          <p>Азырынча заказ жок</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="order-card-box">
              <p><strong>Дата:</strong> {order.createdAt}</p>
              <p><strong>Статус:</strong> {order.status}</p>
              <p><strong>Сумма:</strong> {order.totalPrice} сом</p>

              <div className="order-items">
                <strong>Тамактар:</strong>
                {order.items?.map((item, index) => (
                  <div key={index} className="order-item-line">
                    {item.name} — {item.quantity} x {item.price} сом
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default OrdersPage;