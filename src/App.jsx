import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './index.css';

import HeroBackground from './HeroBackground';

// Components (will be moved to separate files later if needed)
const Navbar = () => (
  <nav style={{
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    padding: '1.5rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 100,
    mixBlendMode: 'difference',
    color: 'white'
  }}>
    <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '-1px' }}>BLOG IHC</Link>
    <div style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem' }}>
      <Link to="/intro-ihc">INTRO</Link>
      <Link to="/factor-humano">HUMANO</Link>
      <Link to="/herramientas">TOOLS</Link>
    </div>
  </nav>
);

const PageTransition = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

// Pages
const Home = () => (
  <PageTransition>
    <div className="container section" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{ marginBottom: '2rem' }}
      >
        {/* Placeholder for a central "hero" element if needed, or just the text */}
      </motion.div>

      <motion.h1
        className="title"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        style={{ fontSize: '5rem', textShadow: '0 0 20px rgba(255,255,255,0.3)' }}
      >
        Interacción <br /> Humano Computador
      </motion.h1>
      <motion.p
        className="subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        style={{ margin: '0 auto', maxWidth: '600px' }}
      >
        Explorando la conexión entre la mente humana y la tecnología digital.
      </motion.p>

      <div style={{ marginTop: '6rem', width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
        {['Palma Apaza, Santiago Enrique', 'Hilacondo Begazo, Emanuel David', 'Layme Salas, Rodrigo Fabricio', 'Sullca Mamani, Mauro Snayder'].map((member, i) => (
          <motion.div
            key={i}
            style={{ borderTop: '1px solid #333', paddingTop: '1rem', textAlign: 'left' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + (i * 0.1) }}
          >
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{member}</h3>
            <p style={{ color: '#666', fontSize: '0.9rem' }}>Estudiante IHC</p>
          </motion.div>
        ))}
      </div>
    </div>
  </PageTransition>
);

const TopicPage = ({ title, content, imageSrc }) => (
  <PageTransition>
    <div className="container section" style={{ flexDirection: 'row', alignItems: 'center', gap: '4rem' }}>
      <div style={{ flex: 1 }}>
        <h1 className="title" style={{ fontSize: '3.5rem' }}>{title}</h1>
        <div style={{ lineHeight: '1.8', fontSize: '1.1rem', color: '#ccc' }}>
          {content}
        </div>
      </div>
      <motion.div
        style={{ flex: 1, display: 'flex', justifyContent: 'center' }}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <img src={imageSrc} alt={title} style={{ maxWidth: '100%', height: 'auto', filter: 'invert(0)', mixBlendMode: 'screen' }} />
      </motion.div>
    </div>
  </PageTransition>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/intro-ihc" element={<TopicPage
          title="Introducción a la IHC"
          imageSrc="/assets/intro.png"
          content={
            <>
              <p>La Interacción Humano-Computadora (IHC) es mucho más que simplemente hacer clic en botones o deslizar pantallas. Es la ciencia y el arte de crear puentes entre el mundo digital y la experiencia humana. Desde el momento en que desbloqueamos nuestro teléfono por la mañana hasta cuando apagamos nuestro ordenador por la noche, estamos constantemente interactuando con interfaces diseñadas para facilitarnos la vida.</p>
              <br />
              <p>Esta disciplina nació en los años 80, cuando las computadoras comenzaron a salir de los laboratorios científicos para entrar en oficinas y hogares. De repente, ya no eran solo los ingenieros quienes las usaban, sino personas comunes que necesitaban que estos sistemas fueran comprensibles y útiles. Así surgió la necesidad de pensar en el diseño desde la perspectiva del usuario.</p>
              <br />
              <p>La IHC es inherentemente multidisciplinaria. Combina principios de informática para entender las capacidades técnicas, psicología cognitiva para comprender cómo procesamos información, diseño para crear interfaces visuales atractivas, ergonomía para asegurar comodidad física, y sociología para considerar el contexto social del uso tecnológico.</p>
              <br />
              <p>Hoy, cuando hablamos de IHC, no solo pensamos en pantallas y teclados. Incluimos interfaces de voz como Alexa, realidad virtual que nos sumerge en mundos digitales, y hasta dispositivos wearables que monitorizan nuestra salud. El campo continúa evolucionando, siempre con el mismo objetivo: hacer que la tecnología sea más humana.</p>
            </>
          } />} />
        <Route path="/factor-humano" element={<TopicPage
          title="Factor Humano"
          imageSrc="/assets/human.png"
          content={
            <>
              <p>Cuando diseñamos tecnología, es fácil caer en la trampa de pensar que todos los usuarios son expertos, tienen reflejos perfectos y nunca cometen errores. Pero la realidad es muy diferente. El factor humano nos recuerda que estamos diseñando para personas reales, con todas sus maravillosas capacidades y sus naturales limitaciones.</p>
              <br />
              <p>Nuestro cerebro, por ejemplo, tiene una memoria de trabajo limitada. Solo podemos mantener en mente alrededor de 7 elementos a la vez (algunos estudios sugieren que incluso menos). Esto significa que interfaces sobrecargadas de información dificultan el procesamiento y aumentan la probabilidad de errores. Es por eso que los buenos diseños organizan la información en grupos lógicos y presentan solo lo esencial en cada momento.</p>
              <br />
              <p>La percepción visual también juega un papel crucial. Nuestros ojos son atraídos naturalmente hacia el contraste, el movimiento y ciertos colores. Un diseñador consciente del factor humano usa estos principios para guiar la atención del usuario hacia los elementos importantes. Por ejemplo, los botones de acción principal suelen tener colores más llamativos, mientras que las opciones secundarias se presentan de forma más sutil.</p>
              <br />
              <p>No podemos olvidar las limitaciones físicas. Nuestros dedos tienen un cierto tamaño, lo que determina qué tan grandes deben ser los botones táctiles. Nuestros ojos se cansan después de mirar pantallas brillantes por mucho tiempo, lo que ha llevado al desarrollo de modos oscuros y lectores nocturnos. Incluso el tiempo de reacción humano (típicamente 200-300 milisegundos) influye en cuán rápido debe responder una interfaz para sentirse fluida.</p>
              <br />
              <p>Al final, entender el factor humano es reconocer que el error humano rara vez es culpa del usuario. Más bien, es una señal de que el diseño no consideró adecuadamente las capacidades y limitaciones de las personas que lo usarían. Un buen diseño trabaja con la naturaleza humana, no contra ella.</p>
            </>
          } />} />
        <Route path="/herramientas" element={<TopicPage
          title="Herramientas y Lenguajes"
          imageSrc="/assets/tools.png"
          content={
            <>
              <p>El mundo del desarrollo de interfaces ha experimentado una revolución en las últimas décadas. Lo que antes requería equipos enormes y meses de trabajo, ahora puede ser prototipado en horas gracias a herramientas modernas. Pero con tantas opciones disponibles, ¿cómo sabemos cuáles usar?</p>
              <br />
              <p>En la fase de diseño, herramientas como Figma y Adobe XD se han convertido en estándares de la industria. Permiten a los diseñadores crear prototipos interactivos que se sienten casi como aplicaciones reales, sin escribir una sola línea de código. Esto es fundamental porque permite probar ideas con usuarios reales antes de invertir en desarrollo. Sketch fue pionero en este espacio en Mac, mientras que Framer ofrece capacidades más avanzadas para animaciones y micro-interacciones.</p>
              <br />
              <p>Cuando pasamos al desarrollo, el panorama se vuelve aún más diverso. HTML, CSS y JavaScript siguen siendo los pilares del desarrollo web, pero rara vez se usan "puros" hoy en día. Frameworks como React, Vue y Angular han transformado cómo construimos interfaces, permitiendo crear componentes reutilizables y mantener aplicaciones complejas de manera más organizada.</p>
              <br />
              <p>Para el desarrollo móvil, tenemos opciones nativas como Swift para iOS y Kotlin para Android, que ofrecen el máximo rendimiento y acceso a todas las características del sistema. Pero también existen alternativas cross-platform como Flutter y React Native, que permiten escribir el código una vez y desplegarlo en múltiples plataformas. La elección depende de las prioridades del proyecto: rendimiento versus eficiencia de desarrollo.</p>
              <br />
              <p>Las herramientas de prototipado rápido como Webflow y Bubble han democratizado el desarrollo, permitiendo que personas sin conocimientos profundos de programación puedan crear interfaces funcionales. Esto ha acelerado la innovación, aunque los desarrolladores experimentados siguen siendo necesarios para proyectos complejos y escalables.</p>
              <br />
              <p>Al final, la mejor herramienta es la que se ajusta a las necesidades específicas de tu proyecto y a las habilidades de tu equipo. La tecnología cambia rápidamente, pero los principios de buen diseño centrado en el usuario permanecen constantes.</p>
            </>
          } />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <HeroBackground />
      <Navbar />
      <AnimatedRoutes />
    </Router>
  );
}

export default App;
