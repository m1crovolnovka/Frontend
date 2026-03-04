import { tokenService } from '../api/tokenService';

export const addToCart = (item: any) => {
  const user = tokenService.getUserData();
  if (!user) return;
  
  const cartKey = `cart_${user.user_id}`;
  const currentCart = JSON.parse(localStorage.getItem(cartKey) || '[]');

  const existingIndex = currentCart.findIndex((i: any) => i.id === item.id);
  if (existingIndex > -1) {
    currentCart[existingIndex].quantity += 1;
  } else {
    currentCart.push({ ...item, quantity: 1 });
  }
  
  localStorage.setItem(cartKey, JSON.stringify(currentCart));
};