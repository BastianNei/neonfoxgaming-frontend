import React from 'react';
import { Link } from 'react-router-dom';
import PlantillaBase from '../components/template/PlantillaBase';
import '../styles/pages/blogs.css';

export function Caso1({ totalItemsCount = 0 }) {
  return (
    <PlantillaBase totalItemsCount={totalItemsCount}>
      <div className="caso-detail-wrapper">
        <main className="caso-detail-container">
          <Link to="/blogs" className="btn-volver">
            &larr; Volver a Blogs
          </Link>

          <h2>El fenómeno histórico de GTA VI en consolas</h2>

          <div className="img-box">
            <img
              src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/913679f5-80cd-4cbd-91ce-45b58fe0e213/dgjf7ih-e0c5e2ed-903c-4f4e-ab03-650aa016c4ac.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi85MTM2NzlmNS04MGNkLTRjYmQtOTFjZS00NWI1OGZlMGUyMTMvZGdqZjdpaC1lMGM1ZTJlZC05MDNjLTRmNGUtYWIwMy02NTBhYTAxNmM0YWMuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.oRJ0bFseG6l0hwNAC7DXVSEcBRP29jQGD0c9YIR6gME"
              alt="El fenómeno histórico de GTA VI en consolas"
            />
          </div>

          <div className="contenido-texto">
            <p>
              En la industria del entretenimiento digital, pocos lanzamientos logran paralizar por completo el ecosistema gaming, pero Rockstar Games lo ha vuelto a hacer con la llegada de Grand Theft Auto VI el pasado 19 de noviembre. Para los jugadores de nueva generación y analistas del sector, el regreso al estado de Leonida y a la vibrante Vice City no solo representaba el título más esperado de la década, sino una prueba de fuego para la infraestructura de servidores y el rendimiento de las consolas actuales.
            </p>
            <p>
              Los números registrados durante sus primeros cuatro días en el mercado confirman un impacto sin precedentes. Según datos oficiales de Sony, más de 39 millones de usuarios únicos en PlayStation 5 se conectaron para explorar el mapa, acumulando un total aproximado de 683 millones de horas de juego y superando el récord histórico de jugadores simultáneos de la plataforma. Mientras tanto, Rockstar ya ha desplegado sus primeras actualizaciones para pulir errores menores en el clima dinámico y el autoguardado.
            </p>
            <p>
              Además del impacto comercial, el apartado técnico del juego ha marcado un nuevo estándar en la simulación de mundos abiertos gracias a la última evolución del motor RAGE, destacando por su densidad de tráfico, iluminación global en tiempo real y físicas avanzadas. Mientras los usuarios de consola disfrutan de la experiencia completa, la comunidad de PC permanece a la expectativa de un anuncio oficial sobre su futura adaptación, consolidando a GTA VI como el mayor hito tecnológico de esta generación.
            </p>
          </div>
        </main>
      </div>
    </PlantillaBase>
  );
}

export default Caso1;