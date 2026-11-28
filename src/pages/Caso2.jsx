import React from 'react';
import { Link } from 'react-router-dom';
import PlantillaBase from '../components/template/PlantillaBase';
import '../styles/pages/blogs.css';

export function Caso2({ totalItemsCount = 0 }) {
  return (
    <PlantillaBase totalItemsCount={totalItemsCount}>
      <div className="caso-detail-wrapper">
        <main className="caso-detail-container">
          <Link to="/blogs" className="btn-volver">
            &larr; Volver a Blogs
          </Link>

          <h2>Premios Steam 2026 y el Salón de la Fama</h2>

          <div className="img-box">
            <img
              src="https://assetsio.gnwcdn.com/Screenshot-2026-11-24-at-18.32.30.png?width=570&quality=85&format=jpg&dpr=3&auto=webp"
              alt="Premios Steam 2026 y el Salón de la Fama"
            />
          </div>

          <div className="contenido-texto">
            <p>
              En el ecosistema del gaming en PC, las votaciones comunitarias se han consolidado como el termómetro más fiel de las preferencias de los jugadores. Esta semana, Valve dio inicio oficial al proceso de nominaciones para los Premios Steam 2026, permitiendo que millones de usuarios elijan a sus títulos favoritos en 14 categorías distintas hasta el próximo 30 de noviembre.
            </p>
            <p>
              La gran novedad de esta edición es la incorporación de una categoría histórica denominada Salón de la Fama, creada para conmemorar el décimo aniversario de la ceremonia. En este apartado especial, la comunidad deberá elegir el mejor juego de la década entre una lista cerrada compuesta exclusivamente por los ganadores históricos del galardón principal a Juego del Año en ediciones pasadas.
            </p>
            <p>
              Tras el cierre de esta primera ronda de nominaciones, la fase definitiva de votación permanecerá abierta hasta el 2 de enero de 2027, fecha en la que se revelarán los ganadores absolutos y el primer título en ingresar oficialmente al Salón de la Fama de Steam. Con esta iniciativa, la plataforma no solo premia los lanzamientos más destacados del último año, sino que rinde homenaje a las obras que definieron la evolución del gaming moderno.
            </p>
          </div>
        </main>
      </div>
    </PlantillaBase>
  );
}

export default Caso2;