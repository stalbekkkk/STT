function FoodCard({ food, onAdd }) {
  return (
    <div className="food-card">
      <img src={food.imageUrl} alt={food.name} />
      <h3>{food.name}</h3>
      <p>{food.price} сом</p>
      <button onClick={() => onAdd(food)}>Кошуу</button>
    </div>
  );
}

export default FoodCard;