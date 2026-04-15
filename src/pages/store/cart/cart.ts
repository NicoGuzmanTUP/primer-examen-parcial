import { createNavbar, updateCartBadge } from "../../../components/navbar";
import { getUSer, getCart, getCartTotals, updateCartItemQuantity, removeCartItem } from "../../../utils/localStorage";
import { requireAuth } from "../../../utils/auth";
import type { IUser } from "../../../types/IUser";
import type { ICartItem } from "../../../types/ICartItem";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);

const refs = {
  cartContainer: document.getElementById("cart-container") as HTMLElement | null,
  cartItems: document.getElementById("cart-items") as HTMLElement | null,
  cartTotal: document.getElementById("cart-total") as HTMLElement | null,
  emptyCart: document.getElementById("empty-cart") as HTMLElement | null,
};

const renderCartItem = (item: ICartItem) => {
  const itemDiv = document.createElement("div");
  itemDiv.className = "cart-item";
  itemDiv.innerHTML = `
    <img src="${item.producto.imagen}" alt="${item.producto.nombre}" class="cart-item__image" />
    <div class="cart-item__details">
      <h3 class="cart-item__name">${item.producto.nombre}</h3>
      <p class="cart-item__price">Precio: $${formatPrice(item.producto.precio)}</p>
      <div class="cart-item__controls">
        <button class="cart-item__btn cart-item__btn--decrease" data-product-id="${item.producto.id}">-</button>
        <span class="cart-item__quantity">${item.cantidad}</span>
        <button class="cart-item__btn cart-item__btn--increase" data-product-id="${item.producto.id}">+</button>
        <button class="cart-item__btn cart-item__btn--remove" data-product-id="${item.producto.id}">Eliminar</button>
      </div>
      <p class="cart-item__subtotal">Subtotal: $${formatPrice(item.subtotal)}</p>
    </div>
  `;
  return itemDiv;
};

const renderCart = (userEmail: string) => {
  const cart = getCart(userEmail);
  if (!refs.cartItems || !refs.cartTotal || !refs.emptyCart || !refs.cartContainer) return;

  if (cart.length === 0) {
    refs.cartContainer.style.display = "none";
    refs.emptyCart.style.display = "block";
    return;
  }

  refs.cartContainer.style.display = "block";
  refs.emptyCart.style.display = "none";

  const fragment = document.createDocumentFragment();
  cart.forEach((item) => {
    fragment.appendChild(renderCartItem(item));
  });
  refs.cartItems.replaceChildren(fragment);

  const { total } = getCartTotals(userEmail);
  refs.cartTotal.innerHTML = `<h2>Total: $${formatPrice(total)}</h2>`;
};

const handleCartAction = (event: Event) => {
  const target = event.target as HTMLElement;
  const button = target.closest<HTMLButtonElement>(".cart-item__btn");
  if (!button) return;

  const userData = getUSer();
  if (!userData) return;
  const user: IUser = JSON.parse(userData);
  const productId = parseInt(button.dataset.productId || "0");

  if (button.classList.contains("cart-item__btn--increase")) {
    const cart = getCart(user.email);
    const item = cart.find((i) => i.producto.id === productId);
    if (item) {
      updateCartItemQuantity(user.email, productId, item.cantidad + 1);
    }
  } else if (button.classList.contains("cart-item__btn--decrease")) {
    const cart = getCart(user.email);
    const item = cart.find((i) => i.producto.id === productId);
    if (item && item.cantidad > 1) {
      updateCartItemQuantity(user.email, productId, item.cantidad - 1);
    }
  } else if (button.classList.contains("cart-item__btn--remove")) {
    removeCartItem(user.email, productId);
  }

  renderCart(user.email);
  updateCartBadge();
};

const initPage = () => {
  if (!requireAuth()) return;

  const user: IUser = JSON.parse(getUSer()!);

  const navbarContainer = document.getElementById("navbar-container");
  if (navbarContainer) {
    navbarContainer.appendChild(createNavbar());
    updateCartBadge();
  }

  renderCart(user.email);

  refs.cartItems?.addEventListener("click", handleCartAction);
};

initPage();