import React from 'react';
import { Link } from 'react-router-dom';
import PlantillaBase from '../components/template/PlantillaBase';
import '../styles/pages/blogs.css';

export function Caso3({ totalItemsCount = 0 }) {
  return (
    <PlantillaBase totalItemsCount={totalItemsCount}>
      <div className="caso-detail-wrapper">
        <main className="caso-detail-container">
          <Link to="/blogs" className="btn-volver">
            &larr; Volver a Blogs
          </Link>

          <h2>Polémica tras la final de Worlds 2026</h2>

          <div className="img-box">
            <img
              src="https://cdn.sanity.io/images/dsfx7636/news_live/a14484a2e855c1aebf8e922f5eb4cae8a6431050-1920x1080.jpg"
              alt="Polémica en Worlds 2026 de League of Legends"
            />
          </div>

          <div className="contenido-texto">
            <p>
              En la escena competitiva de los deportes electrónicos, la rivalidad entre regiones suele ser uno de los mayores atractivos para los fanáticos. Tras la gran final de Worlds 2026 disputada el pasado 14 de noviembre, donde la escuadra china Bilibili Gaming logró imponerse ante Gen.G para devolverle la corona de League of Legends a la LPL, la celebración del equipo terminó escalando hacia una controversia inesperada en redes sociales.
            </p>
            <p>
              La polémica estalló luego de que se difundiera un video generado con inteligencia artificial en el que se utilizaba la imagen de jugadores rivales —particularmente de Doran y miembros de T1— en tono de burla tras los resultados del torneo. El clip rápidamente generó rechazo entre gran parte de la comunidad internacional y analistas del circuito, quienes señalaron el cruce de límites entre el trashtalk tradicional y el uso no autorizado de deepfakes contra otros profesionales.
            </p>
            <p>
              Este incidente ha reabierto el debate sobre la regulación de contenido generado por IA dentro de las organizaciones de esports y las normas de conducta exigidas por Riot Games. Mientras los seguidores exigen disculpas formales y lineamientos claros para evitar este tipo de prácticas en futuros torneos internacionales, el caso marca un precedente sobre el impacto de las herramientas generativas en la ética competitiva actual.
            </p>
          </div>
        </main>
      </div>
    </PlantillaBase>
  );
}

export default Caso3;