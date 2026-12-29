import React, { useState } from 'react';
import { logo, ayudar } from '../contenido.js';

export function Portada({ foto, titulo, subtitulo, boton, onClick }) {
  return (
    <section className="portada">
      <img src={foto} alt="" />
      <div className="portada-texto">
        <h1>{titulo}</h1>
        {subtitulo && <h2>{subtitulo}</h2>}
        {boton && <button className="boton" onClick={onClick}>{boton}</button>}
      </div>
    </section>
  );
}

export function Carrusel({ tarjetas }) {
  const [i, setI] = useState(0);
  const t = tarjetas[i];
  return (
    <section className="carrusel">
      <div className="dos-columnas" onClick={() => setI((i + 1) % tarjetas.length)}>
        <img className="redondeada" src={t.foto} alt="" />
        <div><h2 className="grande">{t.titulo}</h2><p>{t.texto}</p></div>
      </div>
      <div className="puntos">
        {tarjetas.map((x, n) => <button key={x.titulo} aria-label={`Tarjeta ${n + 1}`} className={n === i ? 'activo' : ''} onClick={() => setI(n)} />)}
      </div>
    </section>
  );
}

export function Video({ url }) {
  if (url) return <video className="video" src={url} controls />;
  return (
    <div className="video vacio">
      <img src={logo} alt="Casa Gabriel" />
      <span>Video pendiente</span>
    </div>
  );
}

export function Testimonios({ titulo, lista, flechas }) {
  const [inicio, setInicio] = useState(0);
  const orden = lista.map((_, n) => lista[(inicio + n) % lista.length]);
  const mover = (d) => setInicio((inicio + d + lista.length) % lista.length);
  return (
    <section className="seccion centrado">
      <p className="antetitulo">Testimonios</p>
      <h3>{titulo}</h3>
      <div className="fila-flechas">
        {flechas && <button className="flecha" aria-label="Anterior" onClick={() => mover(-1)}>←</button>}
        <div className="rejilla-3">
          {orden.map((t) => (
            <blockquote key={t.texto}>
              <p>{t.texto}</p>
              <div className="autor">
                <span className="avatar" />
                {t.nombre && <span><b>{t.nombre}</b><small>{t.detalle}</small></span>}
              </div>
            </blockquote>
          ))}
        </div>
        {flechas && <button className="flecha" aria-label="Siguiente" onClick={() => mover(1)}>→</button>}
      </div>
    </section>
  );
}

export function Accesos() {
  return (
    <section className="seccion rejilla-3 accesos">
      {ayudar.accesos.map((a) => (
        <a key={a.ruta} href={`#/${a.ruta}`}><img src={a.foto} alt="" /><span>{a.texto}</span></a>
      ))}
    </section>
  );
}
