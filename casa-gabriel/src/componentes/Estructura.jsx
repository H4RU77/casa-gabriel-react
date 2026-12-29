import React from 'react';
import { logo, franja, menu, contacto } from '../contenido.js';

export function Nav({ actual }) {
  const activo = (item) => item.ruta === actual || item.submenu?.some((s) => s.ruta === actual);
  return (
    <header className="nav">
      <a href="#/inicio" className="nav-logo"><img src={logo} alt="Casa Gabriel" /></a>
      <span className="nav-linea" />
      <nav>
        {menu.map((item) => (
          <div className="nav-item" key={item.ruta}>
            <a href={`#/${item.ruta}`} className={activo(item) ? 'activo' : ''}>{item.texto}</a>
            {item.submenu && (
              <div className="submenu">
                {item.submenu.map((s) => <a key={s.ruta} href={`#/${s.ruta}`}>{s.texto}</a>)}
              </div>
            )}
          </div>
        ))}
      </nav>
    </header>
  );
}

const columnas = [
  { titulo: 'Quiénes somos', ruta: 'quienes-somos', enlaces: [['Historia de Casa Gabriel', 'quienes-somos'], ['Irene & Ted', 'quienes-somos/fundadores'], ['La nueva generación: Marisol & Scott', 'quienes-somos/generacion']] },
  { titulo: 'Quiero ayudar', ruta: 'quiero-ayudar', enlaces: [['Dona', 'dona'], ['Sé voluntario', 'voluntario'], ['Participa', 'participa']] },
  { titulo: 'Conoce a los niños', ruta: 'ninos', enlaces: [['Conócelos', 'ninos/perfiles'], ['Entre risas y recuerdos', 'ninos/recuerdos']] },
];

export function Pie() {
  return (
    <footer>
      <img className="franja" src={franja} alt="Eventos en Casa Gabriel" />
      <div className="pie">
        <h3>Casa Gabriel</h3>
        <div className="pie-columnas">
          <div>
            <h4>Contáctanos</h4>
            <p>{contacto.telefono}</p>
            <p>{contacto.direccion}</p>
            <p className="redes">
              <a href={contacto.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
              <a href={contacto.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>
            </p>
          </div>
          {columnas.map((c) => (
            <div key={c.ruta}>
              <h4><a href={`#/${c.ruta}`}>{c.titulo}</a></h4>
              {c.enlaces.map(([texto, ruta]) => <a key={texto} href={`#/${ruta}`}>{texto}</a>)}
            </div>
          ))}
        </div>
        <small>Copyright © 2026. All rights reserved.</small>
      </div>
    </footer>
  );
}
