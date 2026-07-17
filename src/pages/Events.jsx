import React, { useState } from 'react';
import Calendar from 'react-calendar';
import SEO from '../components/SEO';

// IMPORTANTE: Estilos base de la librería + tus estilos
import 'react-calendar/dist/Calendar.css';
import '../style/Events.css';

const eventosData = [
  { 
    fecha: '2026-04-15', 
    tipo: 'aventura', 
    titulo: 'Búsqueda del Dragón', 
    hora: '19:00',
    descripcion: 'Una campaña épica de rol para aventureros nivel 5.',
    imagen: 'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=400' 
  },
  { 
    fecha: '2026-04-22', 
    tipo: 'torneo', 
    titulo: 'Torneo de Cartas', 
    hora: '14:00',
    descripcion: 'Demuestra tu mazo más poderoso en este torneo TCG.',
    imagen: 'https://images.unsplash.com/photo-1605870445919-838d190e8e1b?q=80&w=400'
  },
];

const Events = () => {
  const [fechaSeleccionada, setFechaSeleccionada] = useState(new Date());

  // Función para renderizar contenido en los días del calendario
  const renderTileContent = ({ date, view }) => {
    if (view === 'month') {
      const fechaStr = date.toLocaleDateString('en-CA'); // Formato YYYY-MM-DD
      const tieneEvento = eventosData.some(e => e.fecha === fechaStr);
      return tieneEvento ? <div className="dot-evento"></div> : null;
    }
    return null;
  };

  return (
    <div className="page-wrapper">
      <SEO
        title="Eventos | La Bóveda de Valinor"
        description="Calendario de torneos y noches de rol en Cartago."
        path="/Eventos"
      />

      <header className="events-header pt-50px md:pt-14.25">
        <h1>CALENDARIO DE EVENTOS MENSUAL</h1>
      </header>

      <main className="layout-eventos p-0 md:p-20">
        {/* Lado Izquierdo: Calendario */}
        <section className="col-calendario">
          <div className="glass-container p-3 md:p-6">
            <Calendar 
              onChange={setFechaSeleccionada} 
              value={fechaSeleccionada} 
              tileContent={renderTileContent}
              locale="es-ES"
              navigationLabel={({ label }) => label.toUpperCase()}
            />
          </div>
        </section>

        {/* Lado Derecho: Sidebar */}
        <aside className="col-sidebar">
          <h2 className="sidebar-title">Destacados del Mes</h2>
          <div className="lista-scroll-eventos">
            {eventosData.map((ev, idx) => (
              <div key={idx} className="card-evento">
                <div className="card-img" style={{ backgroundImage: `url(${ev.imagen})` }}></div>
                <div className="card-body">
                  <h3>{ev.titulo}</h3>
                  <span className="badge-fecha">{ev.fecha} | {ev.hora}</span>
                  <p>{ev.descripcion}</p>
                  <button className="btn-valinor">VER MÁS Y RESERVAR</button>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
};

export default Events;