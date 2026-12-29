import React from 'react';
import { historia as h } from '../contenido.js';
import { Portada } from '../componentes/Bloques.jsx';

const Parrafos = ({ lista }) => lista.map((p) => <p key={p}>{p}</p>);

export default function QuienesSomos() {
  return (
    <>
      <Portada {...h.portada} />
      <div className="historia">
        <h2 className="enorme centrado">{h.titulo}</h2>

        <section>
          <h2 className="grande">{h.llegada.titulo}</h2>
          <Parrafos lista={h.llegada.parrafos} />
        </section>

        <section id="fundadores" className="dos-columnas">
          <h2 className="enorme">{h.fundadores.titulo}</h2>
          <img className="enmarcada" src={h.fundadores.foto} alt="Irene y Ted" />
        </section>

        <h2 className="grande derecha">{h.encuentro.titulo}</h2>
        <section className="dos-columnas">
          <img className="redondeada" src={h.encuentro.foto} alt="Gabriel" />
          <p className="derecha">{h.encuentro.texto}</p>
        </section>

        <section className="dos-columnas">
          <div><h2 className="grande">{h.hogar.titulo}</h2><Parrafos lista={h.hogar.parrafos} /></div>
          <img className="enmarcada" src={h.hogar.foto} alt="Fachada de Casa Gabriel" />
        </section>
      </div>

      <img className="ancha" src={h.fotoAncha} alt="" />

      <div className="historia">
        <section id="generacion">
          <h2 className="grande">{h.generacion.titulo}</h2>
          <Parrafos lista={h.generacion.parrafos} />
        </section>
        <section className="dos-columnas">
          <div><h2 className="enorme">{h.cierre.titulo}</h2><a className="boton" href="#/ninos">{h.cierre.boton}</a></div>
          <img src={h.cierre.foto} alt="" />
        </section>
      </div>
    </>
  );
}
