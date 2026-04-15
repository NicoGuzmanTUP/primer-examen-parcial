import type { IProduct } from "../types/IProduct";
import type { IUser } from "../types/IUser";
import type { ICartItem } from "../types/ICartItem";

const cartKey = (email: string) => `cart_${email}`;

export const addToCart = (userEmail: string, product: IProduct) => {
  const cart = getCart(userEmail);
  const item = cart.find((cartItem) => cartItem.producto.id === product.id);

  if (item) {
    item.cantidad += 1;
    item.subtotal = item.cantidad * item.producto.precio;
  } else {
    cart.push({
      producto: product,
      cantidad: 1,
      subtotal: product.precio,
    });
  }

  localStorage.setItem(cartKey(userEmail), JSON.stringify(cart));
};

export const getCart = (userEmail: string) => {
  return JSON.parse(localStorage.getItem(cartKey(userEmail)) || "[]") as ICartItem[];
};

export const getCartTotals = (userEmail: string) => {
  const cart = getCart(userEmail);
  const total = cart.reduce((sum, item) => sum + item.subtotal, 0);
  return { items: cart, total };
};

export const getCartItemCount = (userEmail: string) => {
  const cart = getCart(userEmail);
  return cart.reduce((sum, item) => sum + item.cantidad, 0);
};

export const updateCartItemQuantity = (userEmail: string, productId: number, newQuantity: number) => {
  const cart = getCart(userEmail);
  const item = cart.find((cartItem) => cartItem.producto.id === productId);
  if (item) {
    item.cantidad = Math.max(0, newQuantity);
    item.subtotal = item.cantidad * item.producto.precio;
    if (item.cantidad === 0) {
      cart.splice(cart.indexOf(item), 1);
    }
    localStorage.setItem(cartKey(userEmail), JSON.stringify(cart));
  }
};

export const removeCartItem = (userEmail: string, productId: number) => {
  const cart = getCart(userEmail);
  const filteredCart = cart.filter((item) => item.producto.id !== productId);
  localStorage.setItem(cartKey(userEmail), JSON.stringify(filteredCart));
};

export const saveUser = (user: IUser) => {
  localStorage.setItem("userData", JSON.stringify(user));
};

export const getUSer = () => {
  return localStorage.getItem("userData");
};

export const removeUser = () => {
  localStorage.removeItem("userData");
};

export const clearCart = (userEmail: string) => {
  localStorage.removeItem(cartKey(userEmail));
};