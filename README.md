# Proyecto: Protección de Rutas (Educativo)

## ✍️ Descripción

## Uso

La aplicación cuenta con las siguientes páginas:

- `index.html`: Esta es la página de entrada principal de la aplicación. Redirige al usuario a la página de inicio de sesión.

- `src/pages/auth/login/login.html`: Esta es la página de inicio de sesión.

- `src/pages/auth/registro/registro.html`: Esta es la página de registro.

- `src/pages/store/home/home.html`: Esta es la página principal de la tienda.

- `src/pages/store/cart/cart.html`: Esta es la página del carrito de compras.

La aplicación utiliza las siguientes tecnologías:

- Vite: Una herramienta de compilación rápida y moderna para aplicaciones web.

- TypeScript: Un superconjunto de JavaScript que añade tipado estático.

- HTML, CSS y JavaScript: Las tecnologías fundamentales del desarrollo web.

La aplicación también incluye las siguientes funcionalidades:

- Autenticación y autorización de usuarios.

- Listado y filtrado de productos.

- Funcionalidad de carrito de compras. Diseño adaptable.

Para usar la aplicación, simplemente navegue a la página correspondiente e interactúe con la interfaz de usuario.

---

## ⚠️ ¡Importante! Nivel de Seguridad

La protección de rutas implementada en este proyecto **NO ES SEGURA** y no debe utilizarse en un entorno de producción.

- **Razón**: La lógica de autenticación se basa en datos guardados en `localStorage` en el navegador del usuario.
- **Riesgo**: Cualquier usuario con conocimientos técnicos básicos puede abrir las herramientas de desarrollador del navegador para inspeccionar, modificar o eliminar los datos de `localStorage`, obteniendo así acceso no autorizado a rutas protegidas.

Este enfoque es útil únicamente para fines de aprendizaje y para prototipos de bajo riesgo. La seguridad real debe implementarse en el **backend**.

---

## 🚀 Instalación y Uso

Se recomienda usar `pnpm` como gestor de paquetes para mayor eficiencia en el manejo de dependencias.

### 1. Instalar pnpm

Si no tienes `pnpm` instalado, puedes hacerlo fácilmente a través de `npm` (que viene con Node.js) ejecutando el siguiente comando en tu terminal:

```bash
npm install -g pnpm
```

### 2. Instalar Dependencias del Proyecto

Una vez en la carpeta raíz del proyecto, instala las dependencias necesarias con `pnpm`:

```bash
pnpm install
```

### 3. Ejecutar el Proyecto

Para iniciar el servidor de desarrollo de Vite, ejecuta:

```bash
pnpm dev
```

La aplicación estará disponible en la URL que aparezca en la terminal (generalmente `http://localhost:5173`).

---

## 📁 Estructura del Proyecto

```
└── 📁src
    └── 📁assets
        ├── cart-shopping-svgrepo-com.svg
        ├── hamburguesa-triple.webp
        ├── pizza-muzarella.webp
    └── 📁components
        ├── navbar.ts
    └── 📁data
        ├── data.ts
    └── 📁pages
        └── 📁admin
        └── 📁auth
            └── 📁login
                ├── login.css
                ├── login.html
                ├── login.ts
            └── 📁registro
                ├── registro.css
                ├── registro.html
                ├── registro.ts
        └── 📁client
        └── 📁store
            └── 📁cart
                ├── cart.css
                ├── cart.html
                ├── cart.ts
            └── 📁home
                ├── home.css
                ├── home.html
                ├── home.ts
    └── 📁types
        ├── ICartItem.ts
        ├── ICategory.ts
        ├── IProduct.ts
        ├── IUser.ts
        ├── Rol.ts
    └── 📁utils
        ├── auth.ts
        ├── localStorage.ts
        ├── navigate.ts
    ├── main.ts
    ├── style.css
    └── vite-env.d.ts
```
