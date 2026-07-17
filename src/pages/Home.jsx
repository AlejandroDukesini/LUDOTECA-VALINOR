import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import '../assets/fonts/Font.css';
import '../style/Home.css';

function Home() {
    const [showSidebar, setShowSidebar] = useState(false);

    return(
        <>
            <SEO 
                title="Mesa Principal"
                description="Página principal de Valinor Ludoteca en Cartago, descubrirás los eventos más espetaculares de juegos de mesa, TCG y mucho más en Cartago"
            />
            <div className="w-full">
                {/* HERO-SECTION */}
                <section className="max-w-full py-16">
                    <article className='flex flex-col justify-center items-center min-h-[30dvh] md:min-h-[40dvh] space-y-6 px-4'>
                        {/*Titulo y subtitulo*/}
                        <div className='text-center space-y-3'>
                            <h1 className='titulohero tracking-widest'>LA BÓVEDA DE VALINOR</h1>
                            <h2 className='subtitulohero'>Tesoros antiguos y juegos legendarios para el aventurero moderno.</h2>
                        </div>
                        {/*Links del herosection*/}
                        <div className='gambetta-regular flex gap-4'>
                            <Link to="/News" className='novedadesbutton px-5 py-2 sm:px-10 sm:py-4 border border-[#C5A059] rounded items-center hover:bg-[#C5A059] hover:text-white transition-colors'>
                                <p>Novedades</p>
                            </Link>
                            <Link to="/Products" className='px-5 py-2 sm:px-10 sm:py-4 border border-gray rounded items-center hover:bg-white hover:text-black transition-colors'>
                                <p>Ver catálogo</p>
                            </Link>
                        </div>
                    </article>
                </section>

                {/* CATEGORÍAS PRODUCTOS (4 Bloques iguales) */}
                <section className='mb-4 px-2 py-3 md:px-4 max-w-8x2 mx-auto'>
                    <ul className='grid grid-cols-2 md:grid-cols-4 gap-4 w-full'>
                        <li className='cards-father'>
                            <Link to="" className="card-child">
                                <div className='cards-category'>
                                    <p className="category-text-major">Colección</p>
                                    <h3 className="category-text-menor">MITOS DEL GUR</h3>
                                </div>
                            </Link>
                        </li>
                        <li className='cards-father'>
                            <Link to="" className="card-child">
                                <div className='cards-category'>
                                    <p className="category-text-major">Accesorios</p>
                                    <h3 className="category-text-menor">DADOS RÚNICOS</h3>
                                </div>
                            </Link>
                        </li>
                        <li className='cards-father'>
                            <Link to="" className="card-child">
                                <div className='cards-category'>
                                    <p className="category-text-major">Novedad</p>
                                    <h3 className="category-text-menor">EXPANSION CAOS</h3>
                                </div>
                            </Link>
                        </li>
                        <li className='cards-father'>
                            <Link to="" className="card-child">
                                <div className='cards-category'>
                                    <p className="category-text-major">Premium</p>
                                    <h3 className="category-text-menor">Tapetes de cuero</h3>
                                </div>
                            </Link>
                        </li>
                    </ul>
                </section>

                {/* ZONA DE COMERCIO */}
                <section className='gambetta-regular px-2 py-2 md:px-4 max-w-8x2 mx-auto grid grid-cols-1 md:grid-cols-[30%_minmax(0,1fr)] gap-6'>
                    <aside className={`events-sidebar ${showSidebar ? 'block' : 'hidden'} md:block`}>
                        <div className="p-4 rounded-lg h-full">
                            <h3 className="text-[#C5A059] text-xl font-bold mb-4 tracking-wider">EL TABLÓN</h3>
                            
                            {/* Noticias */}
                            <div className="mb-6">
                                <h4 className="text-white font-semibold mb-2 pb-1">Noticias</h4>
                                <ul className="space-y-3 text-sm text-gray-300">
                                    <li className="hover:text-[#C5A059] transition-colors cursor-pointer">
                                        <p className="font-bold">Nueva colección disponible</p>
                                        <p className="text-xs text-gray-500">Hace 2 días</p>
                                    </li>
                                    <li className="hover:text-[#C5A059] transition-colors cursor-pointer">
                                        <p className="font-bold">Torneo de Mágia</p>
                                        <p className="text-xs text-gray-500">Hace 1 semana</p>
                                    </li>
                                </ul>
                            </div>

                            {/* Eventos Próximos */}
                            <div className="mb-6">
                                <h4 className="text-white font-semibold mb-2 border-b border-gray-700 pb-1">Eventos Próximos</h4>
                                <ul className="space-y-3 text-sm text-gray-300">
                                    <li className="flex items-center gap-2 hover:text-[#C5A059] transition-colors cursor-pointer">
                                        <div className="bg-[#C5A059] text-black text-xs font-bold px-2 py-1 rounded text-center w-12">
                                            <span>15</span><br/><span>MAY</span>
                                        </div>
                                        <div>
                                            <p className="font-bold">Noche de Juegos de Mesa</p>
                                            <p className="text-xs text-gray-500">19:00 - 23:00</p>
                                        </div>
                                    </li>
                                    <li className="flex items-center gap-2 hover:text-[#C5A059] transition-colors cursor-pointer">
                                        <div className="bg-[#C5A059] text-black text-xs font-bold px-2 py-1 rounded text-center w-12">
                                            <span>22</span><br/><span>MAY</span>
                                        </div>
                                        <div>
                                            <p className="font-bold">Torneo TCG Clasificatorio</p>
                                            <p className="text-xs text-gray-500">10:00 - 18:00</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>

                            {/* Novedades */}
                            <div>
                                <h4 className="text-white font-semibold mb-2 border-b border-gray-700 pb-1">Novedades</h4>
                                <div className="text-sm text-gray-300 space-y-2">
                                    <p className="italic">"Los nuevos tapetes de cuero premium ya están en exhibición. ¡Ven a probarlos!"</p>
                                    <Link to="/News" className="text-[#C5A059] hover:text-white text-xs font-bold uppercase underline">Leer más boletines</Link>
                                </div>
                            </div>
                        </div>
                    </aside>
                    <div>
                        {/* Botón para mostrar/ocultar sidebar en móviles */}
                        <div className="md:hidden flex justify-start mb-4">
                            <button 
                                onClick={() => setShowSidebar(!showSidebar)}
                                className="bg-[#1C1917] text-[#C5A059] px-4 py-2 rounded border border-gray-700 hover:border-[#C5A059] transition flex items-center gap-2 font-semibold text-sm"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                </svg>
                                {showSidebar ? 'Ocultar Tablón' : 'Ver Tablón de Novedades'}
                            </button>
                        </div>


                        {/* PRODUCTOS | RELIQUIAS ----- Aquí hay código back*/}
                        <article className='py-7'>
                            <div className='pl-5 py-5'>
                                <p className='text-[#C5A059] text-lg'>LO MÁS DESTACADO</p>
                            </div>
                            <ul className='grid grid-cols-3'>
                                <li className='w-[80%] border rounded-lg p-3'>
                                    <div>
                                        <img className='producto-imagen' src="/company/ejemplo4x5.png" alt="Imagen del producto" width={320} height={400} loading="lazy" decoding="async" />
                                    </div>
                                    <div className='py-5'>
                                        <p>Titulo producto</p>
                                        <p>Descripción</p>
                                    </div>
                                    <div className='flex justify-between'>
                                        <div>
                                            {/*PRECIO*/}
                                            <p>$50.000 COP</p>
                                        </div>
                                        <div className='border-amber-600 rounded flex items-center'>
                                            {/*Añadir producto*/}
                                            <p>Añadir producto</p>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </article>
                        
                        {/* OFERTAS DESTACADAS (2 Bloques iguales) */}
                        <article className='grid grid-cols-1 md:grid-cols-2 gap-2 gambetta-regular mt-8'>
                            {/*OFerta Uno*/}
                            <div className='promo-card promo-card-uno border rounded-lg max-w-full max-h-500px flex items-center'>
                                <div className='p-6 bg-#1C1917 flex flex-col justify-between'>
                                    <div className='w-20px h-20px'>
                                        <div className='space-y-3'>
                                            <p className="text-xs font-bold text-amber-700 tracking-widest uppercase">Exclusivo</p>
                                            <h3 className="text-xl font-bold">MITOS DEL NORTE</h3>
                                            <p className="text-gray-600">Mitos de las historias que perduran en el tiempo.</p>
                                        </div>
                                        <Link to="/" className='buttonofertas mt-4 inline-block text-center w-32 py-2 border border-black rounded'>
                                            Ver más...
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            {/*OFerta Dos*/}
                            <div className='promo-card promo-card-uno border rounded-lg max-w-full max-h-500px flex items-center'>
                                <div className='p-6 bg-#1C1917 flex flex-col justify-between'>
                                    <div className='w-20px h-20px'>
                                        <div className='space-y-3'>
                                            <p className="text-xs font-bold text-amber-700 tracking-widest uppercase">Novedades</p>
                                            <h3 className="text-xl font-bold">TESOROS OCULTOS</h3>
                                            <p className="text-gray-600">Descubre piezas únicas encontradas en las profundidades.</p>
                                        </div>
                                        <Link to="/" className='buttonofertas mt-4 inline-block text-center w-32 py-2'>
                                            Ver más...
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </article>
                    </div>
                </section>

                {/* SECCIÓN GREMIO (Repetición de estructura proporcional) */}
                <section className='gambetta-regular px-4 py-12 flex justify-center'>
                    <article className='w-full bg-[#b29b88] text-black border rounded-lg p-6 shadow-sm flex items-center'>
                        <form className='w-full'>
                            <div className='flex justify-center py-4'>
                                <h4 className='text-[20px]'>¡Únete al Gremio!</h4>
                            </div>
                            <hr />
                            <p className='py-2 flex justify-center'>Recibe cuervos con noticias sobre lanzamientos limitados y preventas exclusivas.</p>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6 w-full'>
                                <div className='py-3 px-3'>
                                    <input type="email" placeholder="Tu correo" className="w-full p-2 border rounded" />
                                </div>
                                <div className='flex justify-center'>
                                    <button className="buttonunirse px-4 py-2 rounded">Unirse</button>
                                </div>
                            </div>
                        </form>
                    </article>
                </section>
            </div>
        </>
    );
}

export default Home;
