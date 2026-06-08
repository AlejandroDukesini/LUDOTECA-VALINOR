import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import './App.css'
import MainLayout from "./layout/MainLayout"
import Home from "./pages/Home"
import Events from "./pages/Events"
import Login    from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products"
import Cart from "./pages/Cart"
import Profile from "./pages/UserProfile"
// 1. Importa el Provider
import { CartProvider } from "./context/CartContext"; 
import ProductDetail from "./pages/ProductDetail";
import AdminPanel from "./pages/AdminPanel";

function App() {
  return (
    <HelmetProvider>
      <CartProvider> 
        <BrowserRouter>
          <MainLayout>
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
            </Routes >
          </MainLayout>
        </BrowserRouter>
      </CartProvider>
    </HelmetProvider>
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