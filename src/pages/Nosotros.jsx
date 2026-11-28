import React, { useState } from 'react';
import PlantillaBase from '../components/template/PlantillaBase';
import '../styles/pages/nosotros.css';

const PILARES = [
  {
    id: 'garantia',
    titulo: 'Garantías',
    detalle: 'Si un teclado, mouse o audífono falla de fábrica, te respondemos directo y sin darte mil vueltas.',
  },
  {
    id: 'envios',
    titulo: 'Envíos bien protegidos',
    detalle: 'Empacamos cada pedido con cuidado para que las cajas y los equipos lleguen enteros.',
  },
  {
    id: 'asesoria',
    titulo: 'Te ayudamos a elegir',
    detalle: 'Si dudas entre un switch, un peso de mouse o un modelo en concreto, te decimos cuál conviene de verdad.',
  },
];

const CONTENIDO_TABS = {
  quienes: {
    titulo: 'De dónde sale Neon Fox Gaming',
    texto:
      'Partimos armando setups y probando periféricos por cuenta propia. Con el tiempo vimos que muchas tiendas venden cosas genéricas sin explicar qué cambia realmente en el día a día al jugar o trabajar en el PC, así que quisimos armar nuestro propio espacio con productos que sí nos gustaría usar.',
  },
  mision: {
    titulo: 'Qué buscamos con la tienda',
    texto:
      'Que armar o mejorar tu escritorio sea fácil y confiable: buenos periféricos o juegos, precios claros y atención humana cuando tengas alguna duda antes o después de comprar.',
  },
  enfoque: {
    titulo: 'Cómo elegimos lo que vendemos',
    texto:
      'Nos fijamos en la comodidad, el rendimiento y qué tan bien aguanta el uso diario. Preferimos tener un catálogo más cuidado antes que llenar la tienda de cosas de mala calidad.',
  },
};

export function Nosotros({ totalItemsCount = 0 }) {
  const [tabActiva, setTabActiva] = useState('quienes');
  const actual = CONTENIDO_TABS[tabActiva];

  return (
    <PlantillaBase totalItemsCount={totalItemsCount}>
      <div className="nosotros-page-wrapper">
        <main className="nosotros-main-container">
          <section className="nf-banner">
            <div className="nf-banner-texto">
              <h2>El Siguiente Nivel de Tu Setup Empieza Aquí</h2>
              <p>
                En Neon Fox Gaming reunimos teclados, mouses, audio y accesorios
                para jugar cómodo, responder bien y darle estilo a tu escritorio.
              </p>
              <div className="nf-tags">
                <span>Teclados y mouses</span>
                <span>Audifonos gamer</span>
                <span>Setup y accesorios</span>
                <span>Consolas y Juegos</span>
              </div>
            </div>

            <div className="nf-banner-visual">
              <img
                src="https://media-front.elmostrador.cl/2022/08/Gamer-1-700x467.png"
                alt="Escritorio y setup gamer"
                className="responsive-img Pokedex"
              />
            </div>
          </section>

          <section className="nf-pilares-grid">
            {PILARES.map((pilar) => (
              <article key={pilar.id} className="nf-pilar-card">
                <h3>{pilar.titulo}</h3>
                <p>{pilar.detalle}</p>
              </article>
            ))}
          </section>

          <section className="nf-split-bottom">
            <div className="nf-tabs-panel">
              <div className="nf-tabs-header">
                <button
                  type="button"
                  className={`nf-tab-btn ${tabActiva === 'quienes' ? 'is-active' : ''}`}
                  onClick={() => setTabActiva('quienes')}
                >
                  Quiénes somos
                </button>
                <button
                  type="button"
                  className={`nf-tab-btn ${tabActiva === 'mision' ? 'is-active' : ''}`}
                  onClick={() => setTabActiva('mision')}
                >
                  Qué buscamos
                </button>
                <button
                  type="button"
                  className={`nf-tab-btn ${tabActiva === 'enfoque' ? 'is-active' : ''}`}
                  onClick={() => setTabActiva('enfoque')}
                >
                  Nuestro criterio
                </button>
              </div>

              <div className="nf-tab-body">
                <h3>{actual.titulo}</h3>
                <p>{actual.texto}</p>
              </div>
            </div>

            <aside className="nf-vortex-box">
              <h3>A darle con todo</h3>
              <p>Un buen setup se nota desde el primer rato.</p>
              <img
                src="https://images.squarespace-cdn.com/content/v1/5a04ada3fe54ef9d6db19bc8/e0e33d4c-1dff-41c6-abc3-90172cec4cad/portal_vortex_purple_blue.gif"
                alt="Animación de portal morado"
                className="responsive-img"
              />
            </aside>
          </section>
        </main>
      </div>
    </PlantillaBase>
  );
}

export default Nosotros;