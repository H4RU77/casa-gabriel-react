import React, { useEffect, useState } from 'react';
import { Nav, Pie } from './componentes/Estructura.jsx';
import Inicio from './paginas/Inicio.jsx';
import QuienesSomos from './paginas/QuienesSomos.jsx';
import Ninos from './paginas/Ninos.jsx';
import { QuieroAyudar, Dona, Voluntario, Participa } from './paginas/Ayudar.jsx';

const paginas = {
  inicio: Inicio,
  'quienes-somos': QuienesSomos,
  ninos: Ninos,
  'quiero-ayudar': QuieroAyudar,
  dona: Dona,
  voluntario: Voluntario,
  participa: Participa,
};

// Rutas con #: "#/dona" o "#/quienes-somos/fundadores" (página/sección)
const leer = () => window.location.hash.replace(/^#\/?/, '').split('/');

export default function App() {
  const [[pagina, seccion], setRuta] = useState(leer);

  useEffect(() => {
    const cambiar = () => setRuta(leer());
    window.addEventListener('hashchange', cambiar);
    return () => window.removeEventListener('hashchange', cambiar);
  }, []);

  useEffect(() => {
    const destino = seccion && document.getElementById(seccion);
    if (destino) destino.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo(0, 0);
  }, [pagina, seccion]);

  const actual = paginas[pagina] ? pagina : 'inicio';
  const Pagina = paginas[actual];
  return (
    <>
      <Nav actual={actual} />
      <main><Pagina /></main>
      <Pie />
    </>
  );
}
