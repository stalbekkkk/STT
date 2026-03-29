function FoodCard({ food, onAdd }) {
  return (
    <div className="food-card">
      <div className="food-image-wrap">
        <img src={food.imageUrl} alt={food.name} />
        <span className="food-badge">Популярное</span>
      </div>

      <div className="food-card-body">
        <h3>{food.name}</h3>
        <p>{food.price} сом</p>

        <div className="food-card-footer">
          <button onClick={() => onAdd(food)}>Кошуу</button>
          <span className="food-small-text">Fast order</span>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;