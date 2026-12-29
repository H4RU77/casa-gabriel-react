// TODOS los textos, fotos y enlaces del sitio. Edita aquí sin tocar los componentes.
import logo from './assets/logo.png';
import inicioPortada from './assets/inicio-portada.webp';
import historiaPortada from './assets/historia-portada.webp';
import ninosPortada from './assets/ninos-portada.webp';
import ayudarPortada from './assets/ayudar-portada.webp';
import donaArticulos from './assets/dona-articulos.webp';
import voluntarioFoto from './assets/voluntario.webp';
import cartelPosada from './assets/cartel-posada.webp';
import cartelNino from './assets/cartel-nino.webp';
import accesoDona from './assets/acceso-dona.webp';
import accesoVoluntario from './assets/acceso-voluntario.webp';
import accesoParticipa from './assets/acceso-participa.webp';
import noticia1 from './assets/noticia-1.webp';
import noticia2 from './assets/noticia-2.webp';
import noticia3 from './assets/noticia-3.webp';
import mapa from './assets/mapa.webp';
import mapaDonativos from './assets/mapa-donativos.webp';
import franja from './assets/franja.webp';
import fundadores from './assets/fundadores.webp';
import gabriel from './assets/gabriel.webp';
import casa from './assets/casa.webp';
import comunidadAncha from './assets/comunidad-ancha.webp';
import historiaNino from './assets/historia-nino.webp';
import tComunidad from './assets/tarjeta-comunidad.webp';
import tLugar from './assets/tarjeta-lugar.webp';
import tHistoria from './assets/tarjeta-historia.webp';
import tHogar from './assets/tarjeta-hogar.webp';
import n1 from './assets/nino-1.webp';
import n2 from './assets/nino-2.webp';
import n3 from './assets/nino-3.webp';
import n4 from './assets/nino-4.webp';
import n5 from './assets/nino-5.webp';
import n6 from './assets/nino-6.webp';
import ilustracion from './assets/ilustracion.webp';

export { logo, franja };

export const menu = [
  { texto: 'Inicio', ruta: 'inicio' },
  { texto: 'Quiénes somos', ruta: 'quienes-somos' },
  { texto: 'Quiero ayudar', ruta: 'quiero-ayudar', submenu: [
    { texto: 'Dona', ruta: 'dona' },
    { texto: 'Sé voluntario', ruta: 'voluntario' },
    { texto: 'Participa', ruta: 'participa' },
  ] },
  { texto: 'Conoce a los niños', ruta: 'ninos' },
];

export const contacto = {
  telefono: '+52 646 226 7386',
  direccion: 'Luis Echeverría Álvarez, #292, Maneadero, Parte Alta, Ensenada, Baja California',
  facebook: 'https://www.facebook.com/casagabrielmexico',
  instagram: 'https://www.instagram.com/casagabrielmx',
};

export const inicio = {
  portada: { foto: inicioPortada, titulo: 'Casa Gabriel', subtitulo: 'Una comunidad cuidando vida', boton: 'Conoce más...' },
  carrusel: [
    { foto: tHogar, titulo: 'Más que una casa, un hogar', texto: 'En Casa Gabriel somos una comunidad dedicada al cuidado y acompañamiento de niñas, niños y jóvenes con discapacidad y en situación de vulnerabilidad desde hace más de 30 años.' },
    { foto: tLugar, titulo: 'Un lugar único en Baja California', texto: 'Somos una de las pocas casas en la península de Baja California que brinda atención integral a esta población, construyendo día a día un espacio de cuidado, respeto, inclusión y dignidad.' },
    { foto: tHistoria, titulo: 'Cada persona tiene una historia', texto: 'Aquí, cada persona tiene una historia, una voz, sueños y la oportunidad de crecer acompañada.' },
    { foto: tComunidad, titulo: 'Somos una comunidad', texto: 'Casa Gabriel es una comunidad que se construye con las niñas y niños que viven aquí, con sus cuidadoras, voluntarios, colaboradores, creadores de contenido y con todas las personas que hacen posible que este proyecto continúe.' },
  ],
  noticias: [
    { foto: noticia1, titulo: 'Corren por Casa Gabriel', resumen: 'Participantes locales se reunieron...', url: 'https://www.elvigia.net/vida/2026/4/22/corren-por-casa-gabriel-466620.html' },
    { foto: noticia2, titulo: 'Perdura trabajo loable dentro de Casa Gabriel', url: 'https://www.elvigia.net/general/2026/8/10/perdura-trabajo-loable-dentro-de-casa-gabriel-473175.html' },
    { foto: noticia3, titulo: 'Celebró Casa Gabriel fiesta del Día del Niño', url: 'https://www.elvigia.net/general/2026/5/8/celebro-casa-gabriel-fiesta-del-dia-del-nino-467517.html' },
  ],
  video: '', // pon aquí la ruta o URL del video (.mp4)
  mapa,
  testimonios: [
    { texto: '“Un lugar muy hermoso, lleno de esperanza para los niños que ahí habitan”' },
    { texto: '“Considero que es una comunidad en la cual los niños realmente se sienten queridos y felices”' },
    { texto: '“Es maravilloso ver el apoyo que Casa Gabriel recibe y ser parte de ello”' },
  ],
};

export const historia = {
  portada: { foto: historiaPortada, titulo: 'Conoce nuestra historia' },
  titulo: 'Historia de Casa Gabriel',
  llegada: { titulo: 'La llegada a Ensenada', parrafos: [
    'Todo comenzó con una niña estadounidense llamada Irene, que tenía apenas 8 años. Al ver la labor de una enfermera misionera en una presentación de su iglesia, hizo una promesa silenciosa: "Algún día yo seré esa enfermera". Años después, tras graduarse como enfermera registrada y ejercer durante 23 años, ella y su esposo, Ted Favor, sintieron el llamado de servir más allá de sus fronteras.',
    'En 1990 viajaron a Ensenada en una misión de apoyo y se enamoraron profundamente de su gente. Un año después, en octubre de 1991, dejaron atrás todas sus pertenencias para mudarse de forma permanente a México. Aunque al principio no hablaban español, su deseo de servir fue más fuerte: se integraron a la comunidad junto a los pastores Luis y Mimi Ojeda en la iglesia Monte Sion, mientras Irene colaboraba como voluntaria en una clínica comunitaria y aprendían el idioma y la cultura local.',
  ] },
  fundadores: { titulo: 'Irene & Ted: Los fundadores de Casa Gabriel', foto: fundadores },
  encuentro: { titulo: 'El encuentro con Gabriel', foto: gabriel, texto: 'Tras cuatro años de oración, llegó el momento que cambiaría sus vidas para siempre. En lo alto de los cerros conocieron a una pareja de adultos mayores dedicados al pastoreo que cuidaban a un niño de ocho años llamado Gabriel. El pequeño tenía discapacidad intelectual y epilepsia; por temor a que se lastimara durante sus crisis nocturnas o se extraviara mientras ellos trabajaban, lo mantenían resguardado en condiciones precarias. Al verlo, Ted dijo con firmeza: "Él definitivamente no puede vivir aquí". Ese día nació Casa Gabriel.' },
  hogar: { titulo: 'Un hogar permanente y una visión a futuro', foto: casa, parrafos: [
    'Lo que empezó rescatando a un solo niño creció hasta convertirse en un refugio que ha llegado a albergar a más de 30 niños simultáneamente —y hasta 50 en sus momentos de mayor demanda—, brindándoles atención médica, terapias, educación y, sobre todo, una familia.',
    'Con el apoyo de donantes generosos, el proyecto fue echando raíces en su callejón en Maneadero: en 2007 se adquirió la casa principal y en 2008 la propiedad contigua, consolidando el sueño de ofrecerles un hogar estable y seguro para toda la vida.',
  ] },
  fotoAncha: comunidadAncha,
  generacion: { titulo: 'La nueva generación: Marisol & Scott', parrafos: [
    'Hoy, la misión sigue latiendo con la misma fuerza gracias a Marisol Flores y su esposo Scott. Marisol conoció a "Mamá Irene" y "Papi Ted" cuando tenía apenas 10 años, y a los 16 decidió entregar su vida al servicio dentro de Casa Gabriel.',
    'Fue precisamente ahí donde conoció a Scott, con quien comparte 29 años de matrimonio y cuatro hijos. Juntos, honran los pasos de Irene y Ted con un compromiso intacto: seguir brindando amor, protección y dignidad a cada niño que forma parte de esta gran familia.',
  ] },
  cierre: { titulo: 'Conoce a los niños', boton: 'Conoce más...', foto: historiaNino },
};

export const ninos = {
  portada: { foto: ninosPortada, titulo: 'Conoce a los niños', boton: 'Conoce más' },
  intro: 'Cada niño de Casa Gabriel es especial. En este espacio podrás conocerlos un poco mejor :)',
  perfiles: [
    { foto: n1, nombre: 'Emily', texto: 'Emily es muy tranquila; le gusta estar cerca de los otros niños y cerca de la televisión. Si le hablas y le haces cosquillas, se abre; ¡quizás hasta logres sacarle una sonrisa!' },
    { foto: n2, nombre: 'Giovanni', texto: 'Ahora tiene 12 años (es el hermano menor de Emily); es más extrovertido que su hermana, le encanta ver caricaturas y le gusta mucho jugar.' },
    { foto: n3, nombre: 'Sergio', texto: 'Sergio tiene 27 años y le encantan los peluches y todo lo relacionado con la música: ¡canta y baila todo el día, todos los días!' },
    { foto: n4, nombre: 'Juanito', texto: 'Juanito tiene ahora 20 años y es uno de los chicos más felices de Casa Gabriel. ¡Las únicas veces que llora es cuando quiere una ración extra de comida, o cuando otros están jugando afuera mientras él está en su cama!' },
    // Sin nombre ni texto en Figma: complétalos para que se puedan abrir.
    { foto: n5 }, { foto: n6 },
    { foto: ilustracion }, { foto: ilustracion }, { foto: ilustracion },
    { foto: ilustracion }, { foto: ilustracion }, { foto: ilustracion },
  ],
  video: { titulo: 'Entre risas y recuerdos', subtitulo: 'Los Gabrielitos en la posada 2024', url: '' },
};

export const ayudar = {
  foto: ayudarPortada,
  texto: 'Casa Gabriel es un espacio donde cada día se cuida, se acompaña y se defiende la dignidad de niñas y niños con discapacidad. Nada de esto sería posible sin las personas que se acercan, preguntan, participan y deciden sumar desde el corazón.',
  accesos: [
    { texto: 'Dona', ruta: 'dona', foto: accesoDona },
    { texto: 'Sé voluntario', ruta: 'voluntario', foto: accesoVoluntario },
    { texto: 'Participa', ruta: 'participa', foto: accesoParticipa },
  ],
};

export const dona = {
  titulo: 'Dona',
  lema: 'Cuando una comunidad se une, los niños lo sienten.',
  texto: 'En Casa Gabriel, cada apoyo se convierte en cuidado, en estabilidad y en sonrisas.',
  foto: donaArticulos,
  intro: 'Si tienes posibilidad de apoyarnos, estos son algunos de los artículos que más necesitamos en este momento',
  articulos: ['Pañales etapa 4–5', 'Carnes y quesos', 'Arroz', 'Aceite de cocina', 'Fruta y verdura', 'Frijol y lenteja', 'Totopos', 'Champú', 'Suavitel', 'Leche deslactosada', 'Crema de maní', 'Peluches suaves', 'Pelotas', 'Muñecas'],
  tituloLugares: 'Locaciones donde puedes dejar tus donativos:',
  // En Figma los tres usan el mismo mapa y enlace: cambia el de CETYS y Cafe Tercia.
  lugares: ['CETYS', 'Casa Gabriel', 'Cafe Tercia'].map((nombre) => ({ nombre, foto: mapaDonativos, url: 'https://maps.app.goo.gl/nZPa3bNguvLxg3r97' })),
};

export const voluntario = {
  titulo: 'Sé voluntario',
  intro: 'No todas las acciones se miden en artículos o donaciones. Muchas de las más valiosas llegaron en forma de tiempo compartido, de una mano tomada, de una risa, de una tarde dedicada a estar presentes. Eso también sostiene, eso también sana.',
  foto: voluntarioFoto,
  boton: 'Conoce los requisitos',
  urlRequisitos: '',
  parrafos: ['En Casa Gabriel, los Gabrielitos somos todos.', 'Gabrielito es el niño, pero también es la mano que sirve, el corazón que se compromete y la presencia que no se va cuando hace falta.', 'Aquí nadie viene solo a ayudar: viene a formar parte.'],
};

export const participa = {
  titulo: 'Participa',
  intro: 'Tenemos espacios de encuentros entre corazones diversos que anhelan lo mismo: que cada niño sea visto, escuchado y abrazado como parte esencial de su comunidad',
  tituloEventos: 'Próximos eventos:',
  eventos: [{ cartel: cartelPosada, nombre: 'Posada Navideña', url: '' }, { cartel: cartelNino, nombre: 'Fiesta del Día del Niño', url: '' }],
  boton: 'Más información',
  tituloTestimonios: '¿Cómo es vivir un evento en Casa Gabriel?',
  testimonios: [
    { texto: 'Es maravilloso ver el apoyo que Casa Gabriel recibe y ser parte de ello. Bendiciones para los niños, el personal y los líderes que los apoyan', nombre: 'Selena K.', detalle: 'Hace 2 años.' },
    { texto: '10/10 Todos fueron amables, atentos y cariñosos. Gracias Dios por su vidas, espero ir otra vez si Dios me lo permite :D💗', nombre: 'Jose E.', detalle: '' },
    { texto: 'Gran oportunidad de ver a un Cristo vivo y vivir en el alma de los que asisten. Gracias al trabajo arduo los organizadores.', nombre: 'Roberto G.', detalle: '' },
  ],
};
