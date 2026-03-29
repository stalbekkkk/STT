function CartSidebar() {
  return (
    <aside className="cart-box">
      <div className="cart-head">
        <h2>Корзина</h2>
        <span className="cart-pill">0 items</span>
      </div>

      <p className="empty-text">Логика корзины будет добавлена позже</p>

      <div className="cart-placeholder">
        <div className="cart-line"></div>
        <div className="cart-line short"></div>
        <div className="cart-line"></div>
      </div>
    </aside>
  );
}

export default CartSidebar;