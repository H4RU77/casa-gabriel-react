import React, { useEffect, useState } from 'react';
import { ninos } from '../contenido.js';
import { Portada, Video } from '../componentes/Bloques.jsx';

function Ficha({ lista, i, cambiar, cerrar }) {
  const n = lista[i];
  const mover = (d) => cambiar((i + d + lista.length) % lista.length);
  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'Escape') cerrar();
      if (e.key === 'ArrowLeft') mover(-1);
      if (e.key === 'ArrowRight') mover(1);
    };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  });
  return (
    <div className="fondo-ficha" onClick={cerrar}>
      <button className="flecha" aria-label="Anterior" onClick={(e) => { e.stopPropagation(); mover(-1); }}>←</button>
      <div className="ficha" role="dialog" onClick={(e) => e.stopPropagation()}>
        <button className="cerrar" aria-label="Cerrar" onClick={cerrar}>×</button>
        <img src={n.foto} alt={n.nombre} />
        <h3>{n.nombre}</h3>
        <p>{n.texto}</p>
      </div>
      <button className="flecha" aria-label="Siguiente" onClick={(e) => { e.stopPropagation(); mover(1); }}>→</button>
    </div>
  );
}

export default function Ninos() {
  const [abierto, setAbierto] = useState(null);
  const conPerfil = ninos.perfiles.filter((n) => n.nombre);
  return (
    <>
      <Portada {...ninos.portada} onClick={() => document.getElementById('perfiles').scrollIntoView({ behavior: 'smooth' })} />
      <section id="perfiles" className="seccion">
        <p><b>{ninos.intro}</b></p>
        <div className="rejilla-3">
          {ninos.perfiles.map((n, idx) => (
            <button key={idx} className="perfil" disabled={!n.nombre} onClick={() => setAbierto(conPerfil.indexOf(n))}>
              <img src={n.foto} alt={n.nombre || 'Perfil pendiente'} />
              {n.nombre && <span>{n.nombre}</span>}
            </button>
          ))}
        </div>
      </section>
      <section id="recuerdos" className="seccion">
        <h2 className="grande">{ninos.video.titulo}</h2>
        <h3>{ninos.video.subtitulo}</h3>
        <Video url={ninos.video.url} />
      </section>
      {abierto !== null && <Ficha lista={conPerfil} i={abierto} cambiar={setAbierto} cerrar={() => setAbierto(null)} />}
    </>
  );
}
