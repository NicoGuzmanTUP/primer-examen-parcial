import { logout } from "../utils/auth";
import { getUSer, getCartItemCount } from "../utils/localStorage";
import type { IUser } from "../types/IUser";

export const updateCartBadge = () => {
  const badge = document.getElementById("cart-badge");
  const user: IUser | null = getUSer() ? JSON.parse(getUSer()!) : null;
  if (!badge) return;
  badge.textContent = user ? getCartItemCount(user.email).toString() : "0";
};

export const createNavbar = (): HTMLElement => {
  const header = document.createElement("header");
  header.className = "header";

  const logo = document.createElement("h1");
  logo.className = "header__logo";
  logo.textContent = "Food Store";

  const nav = document.createElement("nav");
  nav.className = "header__nav";

  // Botones de navegación
  const inicio = document.createElement("a");
  inicio.href = "/src/pages/store/home/home.html";
  inicio.className = "header__enlace";
  inicio.textContent = "Inicio";

  const misResultados = document.createElement("a");
  misResultados.href = "#";
  misResultados.className = "header__enlace";
  misResultados.textContent = "Mis Pedidos";

  const carrito = document.createElement("a");
  carrito.href = "/src/pages/store/cart/cart.html";
  carrito.className = "header__enlace header__carrito";
  carrito.textContent = "Carrito";  

  const cartBadge = document.createElement("span");
  cartBadge.id = "cart-badge";
  cartBadge.className = "header__badge";
  const currentUser: IUser | null = getUSer() ? JSON.parse(getUSer()!) : null;
  cartBadge.textContent = currentUser ? getCartItemCount(currentUser.email).toString() : "0";
  carrito.appendChild(cartBadge);

  const panelAdmin = document.createElement("a");
  panelAdmin.href = "#";
  panelAdmin.className = "header__enlace";
  panelAdmin.textContent = "Panel Admin";

  nav.appendChild(inicio);
  nav.appendChild(misResultados);
  nav.appendChild(carrito);
  nav.appendChild(panelAdmin);

  // Botón logout (solo si está autenticado)
  const user: IUser | null = getUSer() ? JSON.parse(getUSer()!) : null;
  
  if (user) {
    const logoutButton = document.createElement("button");
    logoutButton.id = "logoutButton";
    logoutButton.className = "header__enlace header__boton";
    logoutButton.textContent = "Logout";
    logoutButton.addEventListener("click", logout);
    nav.appendChild(logoutButton);
  }

  header.appendChild(logo);
  header.appendChild(nav);

  return header;
};