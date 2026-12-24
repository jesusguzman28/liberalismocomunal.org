import React, { useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import './styles.css'
import MiDistrito from './MiDistrito.jsx'
import HomeMap from './HomeMap.jsx'
import './casa.css'
import Marca from './Marca.jsx'

// Tres historias que ya están contadas completas en la página de su distrito.
const historias = [
  ['Ismael, 17 años', 'El bote salió tarde. Cuando llegó, la puerta del examen ya estaba cerrada. Recogió una hoja de preguntas del suelo y la contestó completa, sentado en la vereda.', 'Río Santiago, Amazonas', '/mi-distrito/amazonas/condorcanqui/rio-santiago/soluciones/educacion/'],
  ['Milena, 10 años', 'Conoce las goteras de su salón por su nombre. La suya se llama Pancho. Cuando llueve, pone el codo donde cae y escribe con la otra mano.', 'Cahuapanas, Loreto', '/mi-distrito/loreto/datem-del-maranon/cahuapanas/soluciones/educacion/'],
  ['Irene, mamá', 'Mira el agua que queda en la olla y hace la cuenta de siempre. Un poco para el desayuno, un poco para la comida, algo para lavarse las manos.', 'Pacaipampa, Piura', '/mi-distrito/piura/ayabaca/pacaipampa/soluciones/agua/'],
]

const topicPages = {
  '/liberalismo-peruano/': ['Liberalismo peruano', 'Historia, ideas y futuro', 'El liberalismo peruano reúne libertad individual, Estado de derecho, propiedad, economía abierta y límites al poder. Liberalismo Comunal propone actualizar esa tradición desde el territorio, la comunidad y el autogobierno local.'],
  '/liberalismo-comunal/': ['Liberalismo Comunal', 'Libertad desde abajo', 'Una propuesta peruana que integra libertad individual, propiedad, mercado, comunidad, reciprocidad andina y autogobierno local.'],
  '/libertarismo-peru/': ['Libertarismo en el Perú', 'Libertad y límites al poder', 'El libertarismo plantea una pregunta esencial: ¿hasta dónde puede llegar el poder sobre la vida de una persona? En el Perú, ese debate incluye libertad económica, propiedad, responsabilidad y democracia constitucional.'],
  '/descentralizacion-peru/': ['Descentralización del Perú', 'El poder debe volver al territorio', 'Descentralizar el Perú significa que las personas y sus gobiernos locales puedan decidir sobre problemas concretos, con recursos, competencias y responsabilidad.'],
  '/liberalismo-economico-peru/': ['Liberalismo económico en el Perú', 'Mercado, propiedad y emprendimiento', 'El liberalismo económico defiende la libertad de producir, intercambiar, contratar y emprender, con propiedad segura, competencia, contratos y justicia.'],
}

function AuthorRoute() {
  document.title = 'Pedro Jesús Guzmán Ramos | Ingeniero, escritor e ideólogo ayacuchano'
  return <div className="route-page author-landing-route"><header className="author-route-nav"><a className="brand" href="/"><Marca/></a><div><a href="#perfil">Perfil</a><a href="#libro">El libro</a><a href="#investigacion">Investigación</a><a href="https://x.com/pjguzmanr" target="_blank" rel="noreferrer">X ↗</a><a href="https://www.linkedin.com/in/jesusguzman01/" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></header><section className="author-route-hero"><div><p className="eyebrow">Ingeniero · escritor · ideólogo</p><h1>Pedro Jesús<br /><i>Guzmán Ramos.</i></h1><p className="route-lead">Escritor ayacuchano e ideólogo de Liberalismo Comunal.</p><p>Ingeniero de Tecnologías de la Información y Sistemas por la Universidad ESAN, con tres años de experiencia docente.</p><div className="route-actions"><a className="route-button" href="#perfil">Conocer su trabajo ↓</a><a className="route-link" href="https://x.com/pjguzmanr" target="_blank" rel="noreferrer">Seguir en X ↗</a></div></div><div className="author-route-photo"><img src="/autor-pedro.jpg" alt="Pedro Jesús Guzmán Ramos" /></div></section><section id="perfil" className="author-route-section profile-route"><div><p className="eyebrow">Perfil</p><h2>Una mirada ayacuchana<br /><i>sobre el Perú.</i></h2></div><div><p>Pedro Jesús Guzmán Ramos es ingeniero de Tecnologías de la Información y Sistemas por la Universidad ESAN, escritor ayacuchano e ideólogo de Liberalismo Comunal.</p><p>Cuenta con tres años de experiencia docente y desarrolla su trabajo en la formación tecnológica, la investigación aplicada y la reflexión sobre el Perú, sus regiones y sus formas de organización.</p></div></section><section id="investigacion" className="author-route-section research-route"><p className="eyebrow">Formación e investigación</p><h2>Ingeniería, docencia<br /><i>y tecnología educativa.</i></h2><div className="research-grid"><article><b>Ingeniero de Tecnologías de la Información y Sistemas</b><p>Título profesional registrado por la Universidad ESAN en 2024.</p><a className="source-link" href="https://transparenciauniversitaria.esan.edu.pe/wp-content/uploads/2025/03/Acta-Ses.Ord_.01_07.02.2024_extracto.pdf" target="_blank" rel="noreferrer">Abrir fuente ESAN ↗</a></article><article><b>Docencia y coordinación académica</b><p>Tres años de experiencia docente. Coordinador del área académica de Desarrollo de Sistemas de Información en el IESTP Páucar del Sarasara.</p><a className="source-link" href="https://iestpsarasara.edu.pe/autoridades/" target="_blank" rel="noreferrer">Abrir fuente institucional ↗</a></article><article><b>Investigación y robótica educativa</b><p>Participó en trabajos sobre SumajGAN y TiniScript, una propuesta de lenguaje para robótica educativa.</p><a className="source-link" href="https://arxiv.org/abs/2411.06303" target="_blank" rel="noreferrer">Leer investigación TiniScript ↗</a></article></div></section><section id="libro" className="author-route-section book-route"><div className="book-route-cover"><img src="/tapa-libertad.png" alt="Portada de Libertad en los Andes" /></div><div><p className="eyebrow">El libro</p><h2>Libertad<br /><i>en los Andes.</i></h2><p>Un libro sobre libertad, reciprocidad, comunidad y descentralización en el Perú.</p><p className="book-route-facts">ISBN 978-612-03-2813-2 · Impreso: 224 págs. · Digital: 216 págs. · 2026</p><a className="route-button" href="https://www.amazon.com/Libertad-en-los-Andes-Spanish-ebook/dp/B0HCXB894L/" target="_blank" rel="noreferrer">Comprar en Amazon ↗</a></div></section><section className="author-route-project"><p className="eyebrow">El proyecto</p><h2>Liberalismo <i>Comunal.</i></h2><p>Una plataforma para desarrollar estas ideas en el debate público: libertad individual, propiedad, mercado, comunidad, descentralización y autogobierno local.</p><div className="route-socials"><a href="https://x.com/pjguzmanr" target="_blank" rel="noreferrer">X / @pjguzmanr ↗</a><a href="https://www.linkedin.com/in/jesusguzman01/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/jesusguzman28" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.tiktok.com/@jesusguzman264" target="_blank" rel="noreferrer">TikTok ↗</a><a href="https://jesusguzman28.github.io/">Sitio personal ↗</a><a href="/">Ir a la plataforma →</a></div></section><footer className="author-route-footer"><span>© 2026 Pedro Jesús Guzmán Ramos</span><a href="mailto:hola@liberalismocomunal.org">hola@liberalismocomunal.org</a><a href="mailto:pedrojesusguzmanramos@gmail.com">pedrojesusguzmanramos@gmail.com</a><a className="sello-bitone" href="https://bitone.pe/" title="BIT-ONE: fábrica de software y desarrollo a medida en Perú"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#121632"/><rect x="10" y="14" width="44" height="5" rx="2.5" fill="#E9E3D2"/><rect x="17" y="17" width="5" height="34" rx="2.5" fill="#D91023"/><rect x="30" y="17" width="5" height="26" rx="2.5" fill="#E9E3D2"/><rect x="43" y="17" width="5" height="38" rx="2.5" fill="#E8A317"/><ellipse cx="19.5" cy="30" rx="5" ry="3.6" fill="#E8A317"/><ellipse cx="19.5" cy="40" rx="5" ry="3.6" fill="#E8A317"/><ellipse cx="32.5" cy="33" rx="5" ry="3.6" fill="#D91023"/><ellipse cx="45.5" cy="28" rx="5" ry="3.6" fill="#E9E3D2"/><ellipse cx="45.5" cy="38" rx="5" ry="3.6" fill="#E9E3D2"/><ellipse cx="45.5" cy="48" rx="5" ry="3.6" fill="#E9E3D2"/></svg><span className="sb-a"><span className="sb-k">Hecho por</span><strong>BIT-ONE</strong></span><span className="sb-b">Software a medida<br />en Perú</span></a></footer></div>
}

function TopicRoute({data}) {
  const isComunal = data[0] === 'Liberalismo Comunal'
  return <div className="route-page topic-page"><header className="topic-nav"><a className="brand" href="/"><Marca/></a><a className="route-back" href="/">← Volver al inicio</a></header><section className="topic-hero"><div><p className="eyebrow">Biblioteca · Liberalismo Peruano</p><h1>{data[0]}</h1><h2>{data[1]}</h2><p className="route-lead">{data[2]}</p></div><div className="topic-image"><img src={isComunal ? '/tapa-libertad.png' : '/dibujo-andes.png'} alt="Libertad en los Andes" /></div></section><section className="topic-content"><article><h3>La idea central</h3><p>La libertad debe estudiarse desde la realidad peruana. No como una fórmula importada, sino a partir de la persona, la propiedad, la comunidad, el trabajo y el territorio.</p><h3>Una propuesta desde abajo</h3><p>El Liberalismo Comunal reúne libertad individual, propiedad, mercado, reciprocidad, comunidad y descentralización. Su punto de partida es que el poder debe estar cerca de quienes viven sus consecuencias.</p><h3>Lecturas relacionadas</h3><div className="topic-links"><a href="/liberalismo-peruano/">Liberalismo Peruano <span>→</span></a><a href="/libertarismo-peru/">Libertarismo en el Perú <span>→</span></a><a href="/descentralizacion-peru/">Descentralización <span>→</span></a><a href="/pedro-jesus-guzman-ramos/">Pedro Jesús Guzmán Ramos <span>→</span></a></div></article><aside><p className="eyebrow">El libro</p><b>Libertad en los Andes</b><p>Pedro Jesús Guzmán Ramos</p><a className="route-button" href="https://www.amazon.com/Libertad-en-los-Andes-Spanish-ebook/dp/B0HCXB894L/" target="_blank" rel="noreferrer">Ver en Amazon ↗</a><a className="route-link" href="/libertad-en-los-andes/">Conocer el libro →</a></aside></section></div>
}

function Router() {
  // Antes de pintar: el texto previo del HTML ya no está, se quita su estilo.
  useLayoutEffect(() => document.body.classList.remove('previa'), [])
  const path = window.location.pathname.endsWith('/') ? window.location.pathname : `${window.location.pathname}/`
  if (path.startsWith('/mi-distrito/')) return <MiDistrito />
  if (path === '/pedro-jesus-guzman-ramos/') return <AuthorRoute />
  if (topicPages[path]) return <TopicRoute data={topicPages[path]} />
  return <App />
}

function App() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return <>
    <header className="nav-wrap">
      <nav className="nav container">
        <a className="brand" href="#inicio" onClick={close}><Marca/></a>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        <div className={`nav-links ${open ? 'is-open' : ''}`}>
          <a href="/mi-distrito/" onClick={close}>Mi distrito</a>
          <a href="/liberalismo-comunal/" onClick={close}>Qué proponemos</a>
          <a href="/libertad-en-los-andes/" onClick={close}>El libro</a>
          <a href="/contacto/" onClick={close}>Escríbenos</a>
        </div>
      </nav>
    </header>

    <main id="inicio">
      <section className="hero container">
        <div className="hero-copy">
          <h1>Tu distrito<br /><i>tiene arreglo.</i></h1>
          <p className="hero-lead">Busca el lugar donde vives. Mira qué le falta a su gente y qué se puede hacer para cambiarlo.</p>
          <a className="hero-historia" href="/mi-distrito/loreto/datem-del-maranon/morona/soluciones/agua/"><span>A los setenta y un años, Leoncio aprendió a escribir su nombre para firmar por el agua de su pueblo. El agua no llegó.</span><b>Leer su historia <ArrowUpRight size={16}/></b><small>Leoncio es un personaje. La espera es real.</small></a>
        </div>
        <HomeMap />
      </section>

      <section id="historias" className="casa-historias"><div className="container">
        <h2>Detrás de cada número <i>hay alguien.</i></h2>
        <div className="casa-tarjetas">{historias.map(([nombre, texto, lugar, href]) => <a href={href} key={nombre}><h3>{nombre}</h3><p>{texto}</p><small>{lugar}</small><b>Leer y ver soluciones <ArrowUpRight size={16}/></b></a>)}</div>
        <p className="casa-nota">Las personas son inventadas. Los problemas son reales.</p>
      </div></section>

      <section id="doctrina" className="casa-idea"><div className="container">
        <blockquote>No venimos a importar la libertad. Venimos a reconocerla donde ya estaba.</blockquote>
        <div>
          <p>Está en el ayni, en la feria y en la ronda. La gente se organiza bien cuando puede decidir cerca. Por eso proponemos que la plata y las decisiones bajen al distrito.</p>
          <p className="casa-enlaces"><a className="light-link" href="/liberalismo-comunal/">Qué proponemos <ArrowUpRight size={16}/></a><a className="light-link" href="/manifiesto/">Leer el manifiesto <ArrowUpRight size={16}/></a></p>
        </div>
      </div></section>

      <section id="libro" className="casa-libro"><div className="container">
        <img className="casa-tapa" src="/tapa-libertad.webp" alt="Portada de Libertad en los Andes, de Pedro Jesús Guzmán Ramos" width="559" height="794" loading="lazy" />
        <div>
          <h2>Libertad <i>en los Andes.</i></h2>
          <p>Nos dijeron que la libertad llegó en barco, de afuera. Mentira. Ya estaba aquí, en el ayni que techa la casa sin contrato y en la feria que se ordena sin amo.</p>
          <p className="casa-enlaces"><a className="button button-dark" href="/libertad-en-los-andes-muestra.pdf" download>Leer una muestra gratis</a><a className="text-link" href="https://www.amazon.com/Libertad-en-los-Andes-Spanish-ebook/dp/B0HCXB894L/" target="_blank" rel="noreferrer">Comprar en Amazon <ArrowUpRight size={16}/></a></p>
          <a id="autor" className="casa-autor" href="/pedro-jesus-guzman-ramos/"><img src="/autor-pedro.jpg" alt="" width="64" height="64" loading="lazy" /><span><b>Pedro Jesús Guzmán Ramos</b>Ayacuchano, ingeniero, docente y autor del libro.</span></a>
        </div>
      </div></section>
    </main>
    <footer><div id="participa" className="container casa-pie">
      <div><a className="brand footer-brand" href="#inicio"><Marca/></a><p>¿Qué le falta a tu distrito? Cuéntanos.<br /><a className="casa-correo" href="mailto:hola@liberalismocomunal.org?subject=Mi%20distrito">hola@liberalismocomunal.org</a></p></div>
      <nav aria-label="Ideas"><b>Ideas</b><a href="/liberalismo-comunal/">Qué proponemos</a><a href="/manifiesto/">Manifiesto</a><a href="/descentralizacion-peru/">Descentralización</a><a href="/ensayos/">Ensayos</a></nav>
      <nav aria-label="Para leer más"><b>Para leer más</b><a href="/liberalismo-peruano/">Liberalismo peruano</a><a href="/genealogia-liberalismo-comunal/">Genealogía</a><a href="/libertarismo-peru/">Libertarismo</a><a href="/liberalismo-economico-peru/">Liberalismo económico</a></nav>
      <nav aria-label="Proyecto"><b>Proyecto</b><a href="/proyecto/">Quiénes somos</a><a href="/prensa/">Prensa</a><a href="/privacidad/">Privacidad</a><a href="/aviso-legal/">Aviso legal</a></nav>
    </div><div className="container footer-sello"><a className="sello-bitone" href="https://bitone.pe/" title="BIT-ONE: fábrica de software y desarrollo a medida en Perú"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#121632"/><rect x="10" y="14" width="44" height="5" rx="2.5" fill="#E9E3D2"/><rect x="17" y="17" width="5" height="34" rx="2.5" fill="#D91023"/><rect x="30" y="17" width="5" height="26" rx="2.5" fill="#E9E3D2"/><rect x="43" y="17" width="5" height="38" rx="2.5" fill="#E8A317"/><ellipse cx="19.5" cy="30" rx="5" ry="3.6" fill="#E8A317"/><ellipse cx="19.5" cy="40" rx="5" ry="3.6" fill="#E8A317"/><ellipse cx="32.5" cy="33" rx="5" ry="3.6" fill="#D91023"/><ellipse cx="45.5" cy="28" rx="5" ry="3.6" fill="#E9E3D2"/><ellipse cx="45.5" cy="38" rx="5" ry="3.6" fill="#E9E3D2"/><ellipse cx="45.5" cy="48" rx="5" ry="3.6" fill="#E9E3D2"/></svg><span className="sb-a"><span className="sb-k">Hecho por</span><strong>BIT-ONE</strong></span><span className="sb-b">Software a medida<br />en Perú</span></a></div></footer>
  </>
}

createRoot(document.getElementById('root')).render(<Router />)
