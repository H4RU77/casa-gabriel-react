import React from 'react';
import { ayudar, dona, voluntario, participa } from '../contenido.js';
import { Accesos, Testimonios } from '../componentes/Bloques.jsx';

// Botón que solo enlaza cuando ya pusiste la URL en contenido.js
const Boton = ({ url, children, className = 'boton' }) =>
  url ? <a className={className} href={url} target="_blank" rel="noreferrer">{children}</a>
      : <button className={className}>{children}</button>;

export function QuieroAyudar() {
  return (
    <>
      <section className="ayudar">
        <img src={ayudar.foto} alt="" />
        <p>{ayudar.texto}</p>
      </section>
      <Accesos />
    </>
  );
}

export function Dona() {
  return (
    <>
      <section className="seccion suave dos-columnas">
        <div>
          <h1 className="titulo-pagina">{dona.titulo}</h1>
          <p className="texto-grande">{dona.lema}</p>
          <p className="texto-grande">{dona.texto}</p>
        </div>
        <img src={dona.foto} alt="Artículos donados" />
      </section>
      <section className="seccion angosta">
        <p className="texto-medio">{dona.intro}</p>
        <ul className="articulos">{dona.articulos.map((a) => <li key={a}>{a}</li>)}</ul>
        <p className="texto-medio">{dona.tituloLugares}</p>
        <div className="rejilla-3 lugares centrado">
          {dona.lugares.map((l) => (
            <a key={l.nombre} href={l.url} target="_blank" rel="noreferrer"><img src={l.foto} alt="" /><span>{l.nombre}</span></a>
          ))}
        </div>
      </section>
      <Accesos />
    </>
  );
}

export function Voluntario() {
  return (
    <>
      <div className="banda"><h1 className="titulo-pagina">{voluntario.titulo}</h1></div>
      <section className="seccion angosta centrado">
        <p className="texto-medio">{voluntario.intro}</p>
        <img className="foto-voluntario" src={voluntario.foto} alt="Voluntaria jugando con un niño" />
        <Boton url={voluntario.urlRequisitos} className="boton ancho">{voluntario.boton}</Boton>
        {voluntario.parrafos.map((p) => <p className="texto-medio" key={p}>{p}</p>)}
      </section>
      <Accesos />
    </>
  );
}

export function Participa() {
  return (
    <>
      <div className="banda">
        <h1 className="titulo-pagina">{participa.titulo}</h1>
        <p className="texto-medio">{participa.intro}</p>
      </div>
      <section className="seccion centrado">
        <h2>{participa.tituloEventos}</h2>
        <div className="eventos">
          {participa.eventos.map((e) => (
            <div key={e.nombre}><img src={e.cartel} alt={e.nombre} /><Boton url={e.url}>{participa.boton}</Boton></div>
          ))}
        </div>
      </section>
      <Testimonios titulo={participa.tituloTestimonios} lista={participa.testimonios} flechas />
      <Accesos />
    </>
  );
}
