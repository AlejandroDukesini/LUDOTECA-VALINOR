import { Link } from 'react-router-dom'
import '../assets/fonts/Font.css';
import '../style/Footer.css';

function Footer(){
    return(
        <footer className=''>
            <ul className='flex justify-between w-full px-5'>
                {/*NOMBRE COMERCIAL*/}
                <li className='max-w-[50%] px-3'>
                    <div className='flex justify-between items-center'>
                        <div className='flex items-center justify-center max-w-15 md:max-w-20 py-2'> 
                            <img src="/company/logotipocolor.webp" alt="Logotipo de Valinor Ludoteca en Cartago" width={80} height={80} loading="lazy" decoding="async" />
                        </div>
                        <div>
                            <p>VALINOR LUDOTECA | CARTAGO</p>
                        </div>
                    </div>
                    <div className='max-w-full'>
                        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Inventore quod accusantium facere quasi. Illum delectus minus, aperiam expedita nulla doloribus eveniet magnam pariatur quia id eum corporis, cumque alias doloremque!</p>
                    </div>
                </li>
                <li>
                    <hr className="w-px h-full bg-[#cc9e6192] border-none" />
                </li>
                {/*INFORMACIÓN*/}
                <li className='md:flex md:justify-around'>
                    <div className='max-w-full flex items-center'> {/*ENLACES*/}
                        <ul className='w-full linkeos'>
                            <li className=''>
                                <p>INFORMACIÓN</p>
                            </li>
                            <li className=''>
                                <Link to="/Novedad">Novedad</Link>
                            </li>
                            <li className=''>
                                <Link to="/Productos">Productos</Link>
                            </li>
                            <li className=''>
                                <Link to="/Eventos">Calendario</Link>
                            </li>
                        </ul>
                    </div>
                    {/*CONTACTO*/}
                    <div className='max-w-full flex items-center mr-10 py-10 sm:py-1 sm:px-5'> {/*CARRITO CÓDIGO BACKEND*/}
                        <ul className='w-full linkeos'>
                            <li className=''>
                                <p>CONTACTO</p>
                            </li>
                            <li className=''>
                                <Link to="/">Instagram</Link>
                            </li>
                            <li className=''>
                                <Link to="/">Tik tok</Link>
                            </li>
                            <li className=''>
                                <Link to="/">Youtube</Link>
                            </li>
                        </ul>
                    </div>
                </li>
            </ul>
            <hr className='my-8' />
            {/*Copyright y T&C*/}
            <div className='flex justify-center py-2'>
                <p>© 2026 Valinor Shop - Todos los derechos reservados bajo la ley del reino.</p>
            </div>
        </footer>
    )
}
export default Footer