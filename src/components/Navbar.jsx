import { Link, useLocation, useNavigate } from 'react-router-dom';
import valinorlogo from '/company/logotipocolor.webp';
import { useAuth } from "../context/AuthContext";
import CartIcon from "./icons/CartIcon";
import UserIcon from "./icons/UserIcon";
import HomeIcon from "./icons/HomeIcon";
import ItemIcon from "./icons/ItemIcon";
import '../assets/fonts/Font.css';
import '../style/Navbar.css';

function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, isAuth, logout } = useAuth();

  const navItems = [
    { label: 'Productos', path: '/Productos' },
    { label: 'Eventos', path: '/Eventos' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };


  return (
    <nav className='bg-transparent flex justify-between items-center w-full px-6 py-4'>
      {/* SECCIÓN IZQUIERDA: MENÚ */}
      <div className='flex-1 flex justify-start items-center'>
        <ul className='flex items-center gap-6 linkeos'>
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <li key={item.path} className='px-1'>
                <Link to={isActive ? '/' : item.path} className="group relative hover:text-amber-500 transition flex flex-col items-center">
                  <p className='hidden sm:block'>{isActive ? 'Home' : item.label}</p>
                  {isActive ? <HomeIcon className="sm:hidden" /> : <ItemIcon label={item.label} className="sm:hidden" />}
                  
                  {/* Tooltip de Tailwind */}
                  <span className="absolute top-full mt-1 left-1/2 -translate-x-1/2 w-max bg-neutral-800 text-[#C5A059] text-xs font-semibold px-2 py-1 rounded opacity-0 group-hover:opacity-100 group-focus:opacity-100 group-active:opacity-100 transition-opacity pointer-events-none sm:hidden z-50 shadow-lg">
                    {isActive ? 'Home' : item.label}
                  </span>
                </Link>
              </li>
            );
          })}

          {/* ADMIN — solo visible para admins */}
          {isAuth && user?.role === "ADMIN" && (
            <li className='px-1'>
              <Link to="/admin" className="text-amber-500 font-medium hover:text-amber-600 transition">
                Admin
              </Link>
            </li>
          )}
        </ul>
      </div>

      {/* SECCIÓN CENTRAL: LOGO */}
      <div className='section-logo flex justify-center shrink-0 mx-4'>
        <Link to="/">
          <img
            src={valinorlogo}
            alt="Logotipo de Valinor Ludoteca en Cartago"
            width={140}
            height={140}
            fetchpriority="high"
            className="object-contain cursor-pointer drop-shadow-md hover:scale-105 transition-transform"
          />
        </Link>
      </div>

      {/* SECCIÓN DERECHA: PERFIL Y CARRITO */}
      <div className='flex-1 flex justify-end items-center'>
        <ul className='flex items-center gap-6'>
          {/* PERFIL / LOGOUT */}
          <li>
            {isAuth ? (
              <div className="flex items-center gap-4">
                <Link to="/profile" className="hover:text-amber-500 transition font-medium">Perfil</Link>
                <button
                  onClick={handleLogout}
                  className="text-gray-400 hover:text-red-400 text-sm transition font-medium"
                >
                  Salir
                </button>
              </div>
            ) : (
              <Link to="/login" aria-label="Iniciar sesión" className="hover:text-amber-500 transition font-medium">
                <p className='hidden sm:block'>Iniciar Sesión</p>
                <UserIcon />
              </Link>
            )}
          </li>
          {/* CARRITO */}
          <li className='flex items-center'>
            <Link to="/Cart" aria-label="Carrito de compras" className="flex items-center gap-2 hover:text-amber-500 transition font-medium">
              <p className='hidden sm:block'>Carrito</p>
              <CartIcon />
            </Link>
          </li>
        </ul>
      </div>
      
    </nav>
  );
}

export default Navbar;