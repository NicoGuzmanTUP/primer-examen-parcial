import { logout } from "../../../utils/auth";
import { PRODUCTS, getCategories } from '../../../data/data';
import { addToCart, getCartTotals, getUSer } from "../../../utils/localStorage";

import { createNavbar, updateCartBadge } from "../../../components/navbar";

import type { IProduct } from "../../../types/IProduct";
import type { ICategory } from "../../../types/ICategory";
import type { IUser } from "../../../types/IUser";


const refs = {
  categoriesList: document.getElementById("lista-categorias") as HTMLUListElement | null,
  productsContainer: document.getElementById("contenedor-productos") as HTMLElement | null,
  logoutButton: document.getElementById("logoutButton") as HTMLButtonElement | null,
  searchInput: document.getElementById("buscador_input") as HTMLInputElement | null,
  searchForm: document.getElementById("buscador_form") as HTMLFormElement | null,
  clearFiltersButton: document.getElementById("limpiarFiltros") as HTMLButtonElement | null,  
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);


let activeCategory = "";
let activeSearchTerm = "";

// Render functions

const createCategoryItem = (category: ICategory) => {
  const li = document.createElement("li");
  li.className = "categorias__item";

  const link = document.createElement("a");
  link.href = "#";
  link.className = "categorias__enlace";
  link.textContent = category.nombre;
  link.dataset.category = category.nombre.toLocaleLowerCase();

  li.appendChild(link)
  return li;
};

const createProductCard = (product: IProduct) => {
  const article = document.createElement("article");
  article.className = "tarjeta";
  article.dataset.productoId = product.id.toString();

  article.innerHTML = `
    <img 
    src="${product.imagen}" 
    alt="${product.nombre}" 
    class="tarjeta__imagen" 
    onerror="this.onerror=null; this.src='/not-found.webp';"
 />
    <div class="tarjeta__cuerpo">
      <span class="tarjeta__id">ID: ${product.id}</span>
      <h3 class="tarjeta__titulo">${product.nombre}</h3>
      <p class="tarjeta__descripcion">${product.descripcion}</p>
      <p class="tarjeta__precio">${formatPrice(product.precio)}</p>
      <button type="button" class="tarjeta__boton btn-agregar">Agregar</button>
    </div>
  `;

  
  return article;
};

const renderCategories = () => {
  if (!refs.categoriesList) return;
  const fragment = document.createDocumentFragment();

  getCategories()
  .filter((c) => !c.eliminado)
  .forEach((c) => fragment.appendChild(createCategoryItem(c)));

  refs.categoriesList.replaceChildren(fragment);
};

const renderProducts = () => {
  if (!refs.productsContainer) return;
  const fragment = document.createDocumentFragment();

  PRODUCTS.forEach((product) =>
    fragment.appendChild(createProductCard(product)),
  );
  refs.productsContainer.replaceChildren(fragment);
};

const renderFilteredProducts = (products: IProduct[]) => {
  if (!refs.productsContainer) return;
  const fragment = document.createDocumentFragment();

  if (products.length === 0) {
    const message = document.createElement("p");
    message.style.gridColumn = "1 / -1";
    message.style.textAlign = "center";
    message.textContent = "No se encontraron productos";
    fragment.appendChild(message);
  } else {
    products.forEach((product) =>
      fragment.appendChild(createProductCard(product)),
    );
  }
  refs.productsContainer.replaceChildren(fragment);
};


const updateProducts = () => {
  const filtered = PRODUCTS.filter((product) => {
    const matchSearch = activeSearchTerm 
    ? product.nombre.toLocaleLowerCase().includes(activeSearchTerm) || product.descripcion.toLocaleLowerCase().includes(activeSearchTerm)
    : true;

    const matchCategory = activeCategory 
    ? product.categorias.some(cat => cat.nombre.toLocaleLowerCase() === activeCategory)
    : true;

    return matchSearch && matchCategory;
  })

  renderFilteredProducts(filtered);
}

// Handles

const handleSearch = (event: Event) => {
  event.preventDefault(); //evita que recargue la pagina al enviar el formulario
  
  const searchTerm = refs.searchInput?.value.toLowerCase().trim() || "";
  activeSearchTerm = searchTerm;
  updateProducts();
};

const handleProductClick = (event: MouseEvent) => {
  const target = event.target as HTMLElement;
  const button = target.closest<HTMLButtonElement>(".btn-agregar");
  if (!button) return;

  const card = button.closest<HTMLElement>(".tarjeta");
  const productId = card?.dataset.productoId;
  if (!productId) return;

  const userData = getUSer();
  if (!userData) {
    alert("Debes iniciar sesión para agregar productos al carrito");
    return;
  }

  const user: IUser = JSON.parse(userData);
  const product = PRODUCTS.find((item) => item.id.toString() === productId);

  if (!product) {
    alert("Producto no encontrado");
    return;
  }

  addToCart(user.email, product);
  updateCartBadge();

  const { items, total } = getCartTotals(user.email);
  const cartItem = items.find((item) => item.producto.id === product.id);
  const quantity = cartItem?.cantidad ?? 1;

  alert(`"${product.nombre}" agregado al carrito. Cantidad en carrito: ${quantity}. Total: $${formatPrice(total)}`);
};

const handleCategoryClick = (event: MouseEvent) => {
  const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(".categorias__enlace");

  if (!link) return;

  const selectedCategory = link.dataset.category;
  if (!selectedCategory) return;

  activeCategory = selectedCategory;
  updateProducts();
}


const handleClearFilters = () => {
  activeCategory = "";
  activeSearchTerm = "";
  
  if (refs.searchInput) {
    refs.searchInput.value = "";
  };

  updateProducts();
}


const initPage = () => {
  console.log("inicio de pagina");

  const navbarContainer = document.getElementById("navbar-container");
  if (navbarContainer) {
    navbarContainer.appendChild(createNavbar());
    updateCartBadge();
  }

  renderCategories();
  renderProducts();

  refs.productsContainer?.addEventListener("click", handleProductClick);
  refs.logoutButton?.addEventListener("click", logout);
  refs.searchForm?.addEventListener("submit", handleSearch);
  refs.categoriesList?.addEventListener("click", handleCategoryClick);
  refs.clearFiltersButton?.addEventListener("click", handleClearFilters);
};

initPage();
