import React from 'react';
import { inicio, contacto } from '../contenido.js';
import { Portada, Carrusel, Video, Testimonios } from '../componentes/Bloques.jsx';

const irA = (id) => document.getElementById(id).scrollIntoView({ behavior: 'smooth' });

function Noticias() {
  return (
    <section className="seccion centrado">
      <h3>Noticias y eventos</h3>
      <div className="rejilla-3">
        {inicio.noticias.map((n) => (
          <article className="noticia" key={n.url}>
            <img src={n.foto} alt="" />
            <div>
              <h4>{n.titulo}</h4>
              {n.resumen && <small>{n.resumen}</small>}
              <a className="boton chico" href={n.url} target="_blank" rel="noreferrer">Leer más</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Inicio() {
  // Cambia el ORDEN de estas líneas para mover las secciones.
  return (
    <>
      <Portada {...inicio.portada} onClick={() => irA('presentacion')} />
      <div id="presentacion"><Carrusel tarjetas={inicio.carrusel} /></div>
      <Noticias />
      <section className="seccion centrado">
        <h3>Unas palabras de nuestra directora...</h3>
        <Video url={inicio.video} />
      </section>
      <section className="seccion centrado suave">
        <h3>Ubicación</h3>
        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contacto.direccion)}`} target="_blank" rel="noreferrer">
          <img className="mapa" src={inicio.mapa} alt="Mapa de Casa Gabriel" />
        </a>
      </section>
      <Testimonios titulo="Voluntarios" lista={inicio.testimonios} />
    </>
  );
}
