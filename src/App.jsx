import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import MainLayout from "./layout/MainLayout"
import { CartProvider } from "./context/CartContext";

// Home se carga de inmediato (es la ruta de entrada / LCP).
import Home from "./pages/Home"

// El resto de páginas se cargan bajo demanda (code splitting por ruta).
const Events        = lazy(() => import("./pages/Events"));
const Products      = lazy(() => import("./pages/Products"));
const Login         = lazy(() => import("./pages/Login"));
const Register      = lazy(() => import("./pages/Register"));
const Cart          = lazy(() => import("./pages/Cart"));
const Profile       = lazy(() => import("./pages/UserProfile"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const AdminPanel    = lazy(() => import("./pages/AdminPanel"));

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <MainLayout>
          <Suspense fallback={<div className="route-fallback" aria-busy="true" />}>
            <Routes>
              <Route path="/" element={<Home />}/>
              <Route path="/Eventos" element={<Events />}/>
              <Route path="/Productos" element={<Products />}/>
              <Route path="/login"      element={<Login />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/register"   element={<Register />} />
              <Route path="/Cart" element={<Cart />}/>
              <Route path="/Productos/:id" element={<ProductDetail />} />
              <Route path="/profile" element={<Profile />}/>
            </Routes>
          </Suspense>
        </MainLayout>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App


// ┌──────────────────────────────────────────────────────────┐
// │                                                          │
// │  ____                  _                                 │
// │ |  _ \ _ __ _   _  ___| |__   __ _ ___                   │
// │ | |_) | '__| | | |/ _ \ '_ \ / _` / __|                  │
// │ |  __/| |  | |_| |  __/ |_) | (_| \__ \                  │
// │ |_| _ |_|   \__,_|\___|_.__/ \__,_|___/                  │
// │    / \   _ __  _ __                                      │
// │   / _ \ | '_ \| '_ \                                     │
// │  / ___ \| |_) | |_) |                                    │
// │ /_/__ \_\ .__/| .__/ _           _              _        │
// │ |  _ \ _|_|_ _|_| __| | ___ _ __(_)______ _  __| | ___   │
// │ | |_) / _ \ '_ \ / _` |/ _ \ '__| |_  / _` |/ _` |/ _ \  │
// │ |  _ <  __/ | | | (_| |  __/ |  | |/ / (_| | (_| | (_) | │
// │ |_| \_\___|_| |_|\__,_|\___|_|  |_/___\__,_|\__,_|\___/  │
// │                                                          │
// └──────────────────────────────────────────────────────────┘

//------------------------------------Formato Prueba caso de perder el render
// function App() {
//   return (
//     <div style={{ background: 'red', color: 'white', fontSize: '40px' }}>
//       PRUEBA TOTAL
//     </div>
//   )
// }
// export default App

//------------------------------------Formato Prueba caso de perder el layout
// import MainLayout from './layout/MainLayout'
// import Home from './pages/Home'
// function App() {
//   return (
//     <MainLayout>
//       <Home />
//     </MainLayout>
//   )
// }
// export default App

//------------------------------------Formato Prueba para tailwind
// function App() {
//   return (
//     <div className="min-h-screen bg-black text-white flex items-center justify-center">
//       <h1 className="text-5xl font-bold text-cyan-400">TAILWIND FUNCIONA</h1>
//     </div>
//   )
// }
// export default App