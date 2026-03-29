export const findCartItem = (cartItems, foodId) => {
  return cartItems.find((item) => item.id === foodId);
};

export const calcTotalPrice = (cartItems) => {
  return cartItems.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);
};

export const calcTotalCount = (cartItems) => {
  return cartItems.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);
};