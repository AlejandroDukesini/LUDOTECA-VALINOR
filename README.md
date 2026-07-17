# 🏰 FRONTEND — Valinor Ludoteca

Aplicación web para la tienda de cartas TCG **Valinor Ludoteca** (Cartago, Costa Rica).  
Construida en **React + Vite**, se conecta al backend Spring Boot en `http://localhost:8080`.

---

## 🚀 Tecnologías

| Tecnología         | Uso                      |
| ------------------ | ------------------------ |
| React 19           | Framework principal      |
| Vite               | Bundler y dev server     |
| React Router DOM   | Navegación entre páginas |
| Axios              | Llamadas a la API REST   |
| Tailwind CSS       | Estilos utilitarios      |
| React Helmet Async | SEO por página           |

---

## ⚡ Performance & Scalability

> Métricas **medidas con Google Lighthouse** sobre el build de producción (`vite build` + `vite preview`), en Chrome headless. No son estimaciones: son reproducibles con los comandos del final de esta sección.

### Google Lighthouse

| Categoría        | 📱 Mobile | 🖥️ Desktop |
| ---------------- | :-------: | :---------: |
| **Performance**  |    87     |   **100**   |
| **Accessibility**|  **100**  |     96      |
| **Best Practices**| **100**  |   **100**   |
| **SEO**          |  **100**  |   **100**   |

### Core Web Vitals

| Métrica                              | 📱 Mobile | 🖥️ Desktop | Umbral "Good" |
| ------------------------------------ | :-------: | :---------: | :-----------: |
| **LCP** — Largest Contentful Paint   |   3.2 s   |    0.7 s    |   < 2.5 s     |
| **TBT** — Total Blocking Time        |  260 ms   |    20 ms    |   < 200 ms    |
| **CLS** — Cumulative Layout Shift    |  **0**    |   **0**     |   < 0.1       |
| **FCP** — First Contentful Paint     |   1.9 s   |    0.4 s    |   < 1.8 s     |

> **CLS = 0** en ambos dispositivos: cero saltos de layout, gracias a que todas las imágenes declaran `width`/`height` explícitos y las fuentes reservan su espacio.

### Optimizaciones aplicadas

- **Imágenes modernas (WebP + resize):** los assets pesados se convirtieron de PNG a WebP redimensionado con `sharp`. La imagen de fondo principal (`medievalpage`) pasó de **4.8 MB → 170 KB** y el logo de **412 KB → 83 KB**.
- **Code splitting por ruta:** cada página se carga bajo demanda con `React.lazy()` + `<Suspense>`, de modo que la ruta de entrada (`Home`) no arrastra el peso del catálogo, el carrito ni el panel admin.
- **Vendor chunks cacheables:** React, React Router y las librerías de UI se separan en chunks independientes (`react-vendor`, `ui-vendor`) para maximizar el cache del navegador entre despliegues.
- **Lazy loading de imágenes:** las cartas del catálogo y del footer usan `loading="lazy"` + `decoding="async"`, difiriendo todo lo que está bajo el _fold_.
- **Prioridad de LCP:** el logo del _hero_ marca `fetchpriority="high"` para pintar antes el elemento más grande visible.
- **Accesibilidad (100 en mobile):** nombres accesibles (`aria-label`) en enlaces con solo icono, jerarquía de encabezados corregida y áreas táctiles ≥ 24 px.

### Optimización de peso — Antes / Después

| Asset                | Antes (PNG) | Después (WebP) | Reducción |
| -------------------- | ----------: | -------------: | :-------: |
| Fondo `medievalpage` |    4880 KB  |       170 KB   | **−96.5 %** |
| `logotipocolor`      |     412 KB  |        83 KB   | **−79.9 %** |
| `logotipobn`         |     475 KB  |        25 KB   | **−94.7 %** |

Cálculo del ahorro en el asset crítico:

```
Reducción(%) = (4880 − 170) / 4880 × 100 = 96.5 %
```

### SEO on-page

- `title`, `meta description`, **Open Graph** y **Twitter Card** en `index.html` + inyección dinámica por página con `react-helmet-async` (canonical incluido).
- **Datos estructurados JSON-LD** (`schema.org/Store`) para búsquedas de negocio local en Cartago.
- `robots.txt` y `sitemap.xml` con las rutas públicas indexables.

> **Nota honesta:** el SEO on-page está en 100/100, lo que le da a los buscadores todo lo necesario para indexar bien el sitio. El posicionamiento final (ranking) depende además de factores externos (autoridad del dominio, competencia, backlinks) que ninguna optimización de código garantiza por sí sola.

### 🔁 Reproducir estas métricas

```bash
npm run build
npm run preview          # sirve el build en http://localhost:4173

# En otra terminal (Chrome instalado):
npx lighthouse http://localhost:4173/ --view                    # desktop
npx lighthouse http://localhost:4173/ --form-factor=mobile --view   # mobile
```

<sub>Medido en build de producción, Chrome headless. Los números pueden variar ±3 según la máquina; ejecuta el comando y verás resultados equivalentes.</sub>

---

## 📁 Estructura del proyecto

```
src/
├── api/               # Llamadas a la API del back
│   ├── axios.js       # Instancia de Axios con baseURL y token
│   ├── authApi.js     # Login, register, logout
│   ├── productApi.js  # CRUD de productos
│   ├── salesApi.js    # Ventas y órdenes
│   └── usersApi.js    # Usuarios
├── context/
│   ├── AuthContext.jsx  # Manejo de sesión y JWT
│   └── CartContext.jsx  # Carrito de compras
├── hooks/
│   └── useProducts.js   # Hook para traer productos del back
├── pages/
│   ├── Home.jsx
│   ├── Products.jsx     # Catálogo con búsqueda por nombre
│   ├── ProductDetail.jsx
│   ├── AdminPanel.jsx   # Panel de administración (solo ADMIN)
│   ├── UserProfile.jsx  # Perfil del cliente
│   ├── Cart.jsx
│   ├── Events.jsx
│   ├── Login.jsx
│   └── Register.jsx
├── components/
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   ├── FilterBar.jsx    # Barra de filtros (preparada para back)
│   ├── ColorFilter.jsx
│   ├── FilterDropdown.jsx
│   ├── EmptyState.jsx
│   ├── CartIcon.jsx
│   └── SEO.jsx
├── layout/
│   └── MainLayout.jsx
└── style/               # CSS por módulo
```

---

## ⚙️ Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-org/FRONTEND-LUDOTECA.git
cd FRONTEND-LUDOTECA

# 2. Instalar dependencias
npm install

# 3. Correr en desarrollo
npm run dev
```

El front corre en `http://localhost:5173` por defecto.

> ⚠️ El backend debe estar corriendo en `http://localhost:8080` antes de iniciar el front.

---

## 🔐 Autenticación

El sistema usa **JWT**. Al hacer login, el token se guarda en `localStorage` bajo la clave `access_token` y se envía automáticamente en cada petición via el interceptor de Axios.

El `AuthContext` decodifica el token para extraer:

```javascript
{
  id:       payload.userId,
  email:    payload.sub,
  username: payload.username,
  role:     payload.role       // "ADMIN" o "CUSTOMER"
}
```

> ⚠️ **Requiere del back:** El JWT debe incluir los claims `userId`, `role` y `username`. Sin ellos el perfil de cliente y el panel admin no funcionan correctamente.

---

## 🗺️ Rutas

| Ruta             | Componente      | Acceso              |
| ---------------- | --------------- | ------------------- |
| `/`              | `Home`          | Público             |
| `/Productos`     | `Products`      | Público             |
| `/Productos/:id` | `ProductDetail` | Público             |
| `/Eventos`       | `Events`        | Público             |
| `/login`         | `Login`         | Público             |
| `/register`      | `Register`      | Público             |
| `/Cart`          | `Cart`          | Público             |
| `/profile`       | `UserProfile`   | Cliente autenticado |
| `/admin`         | `AdminPanel`    | Solo ADMIN          |

---

## 🛍️ Funcionalidades implementadas

### Catálogo de productos

- Carga productos desde `GET /api/products` con paginación
- Búsqueda por nombre en tiempo real (server-side)
- Filtros de tipo, rareza y color preparados en la UI — **pendientes de activar cuando el back agregue esos campos al modelo `Product`**

### Panel Admin (`/admin`)

- Accesible solo para usuarios con `role === "ADMIN"`
- Tabla de todos los productos con búsqueda
- Crear producto → `POST /api/products`
- Editar producto → `PUT /api/products/{id}`
- Eliminar producto → `DELETE /api/products/{id}` (con confirmación)

### Perfil de cliente (`/profile`)

- Carga datos del usuario → `GET /api/users/{id}`
- Editar username y dirección → `PATCH /api/users/{id}`
- Historial de compras → `GET /api/sales?userId={id}`
- Si el usuario es ADMIN, redirige automáticamente a `/admin`

### Navbar dinámico

- Muestra enlace **"Admin"** solo si `role === "ADMIN"`
- Muestra **"Salir"** si hay sesión activa
- Muestra **"Perfil"** si no hay sesión

---

## 🔌 Endpoints del back que consume el front

| Método | Endpoint                | Uso                 | Auth  |
| ------ | ----------------------- | ------------------- | ----- |
| POST   | `/api/v1/auth/register` | Registro            | No    |
| POST   | `/api/v1/auth/login`    | Login               | No    |
| POST   | `/api/v1/auth/logout`   | Logout              | Sí    |
| GET    | `/api/products`         | Listar productos    | No    |
| GET    | `/api/products/:id`     | Detalle de producto | No    |
| POST   | `/api/products`         | Crear producto      | ADMIN |
| PUT    | `/api/products/:id`     | Editar producto     | ADMIN |
| DELETE | `/api/products/:id`     | Eliminar producto   | ADMIN |
| GET    | `/api/users/:id`        | Perfil de usuario   | Sí    |
| PATCH  | `/api/users/:id`        | Editar perfil       | Sí    |
| GET    | `/api/sales`            | Historial de ventas | Sí    |
| POST   | `/api/sales`            | Crear venta         | Sí    |

---

## 🔴 Pendientes del back para completar el front

| Pendiente                                                        | Impacto en el front                                                 |
| ---------------------------------------------------------------- | ------------------------------------------------------------------- |
| Agregar `userId`, `role`, `username` al JWT en `JwtService.java` | Perfil de cliente, panel admin y navbar admin no funcionan sin esto |
| Agregar campos `rareza` y `color` al modelo `Product`            | Activar filtros de rareza y color en el catálogo                    |

---

## 👥 Equipo

- **Frontend:** [Tu nombre]
- **Backend:** [Nombre compañero]

---

## 📄 Licencia

Proyecto académico — Valinor Ludoteca © 2026
