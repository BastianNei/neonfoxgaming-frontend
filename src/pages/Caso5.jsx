import React from 'react';
import { Link } from 'react-router-dom';
import PlantillaBase from '../components/template/PlantillaBase';
import '../styles/pages/blogs.css';

export function Caso5({ totalItemsCount = 0 }) {
  return (
    <PlantillaBase totalItemsCount={totalItemsCount}>
      <div className="caso-detail-wrapper">
        <main className="caso-detail-container">
          <Link to="/blogs" className="btn-volver">
            &larr; Volver a Blogs
          </Link>

          <h2>Mouses de 8000 Hz y carcasas ultraligeras</h2>

          <div className="img-box">
            <img
              src="https://img.evetech.co.za/repository/ez/1000-hz-polling-rate-vs-4000-hz-polling-rate-in-ga-banner.webp"
              alt="Mouses gaming ultraligeros de 8000 Hz"
            />
          </div>

          <div className="contenido-texto">
            <p>
              En el hardware diseñado para los deportes electrónicos, la búsqueda por eliminar cualquier barrera física entre los reflejos del jugador y la pantalla ha alcanzado un nuevo estándar técnico. Mientras que hace apenas unos años el estándar competitivo se situaba en los 1000 Hz de tasa de sondeo (polling rate), los ratones de gama alta actuales han consolidado los 8000 Hz incluso en conexiones inalámbricas, reduciendo el intervalo de reporte de la señal a tan solo 0.125 milisegundos.
            </p>
            <p>
              Para sostener este flujo constante de datos sin penalizar la estabilidad de la señal ni disparar el consumo energético, los fabricantes han integrado microcontroladores de alto rendimiento y receptores dedicados con blindaje contra interferencias. Esta precisión se complementa con sensores ópticos capaces de superar los 35.000 DPI y switches ópticos que eliminan el desgaste mecánico y cualquier retardo por doble clic accidental.
            </p>
            <p>
              Paralelamente, el diseño estructural ha abandonado las antiguas carcasas perforadas tipo panal. Gracias al moldeo por inyección de paredes ultrafinas y refuerzos internos de alta rigidez, los modelos competitivos actuales logran situarse por debajo de los 50 gramos con una estructura completamente sólida, ofreciendo una combinación de ligereza extrema, durabilidad y respuesta instantánea pensada para monitores de alta tasa de refresco.
            </p>
          </div>
        </main>
      </div>
    </PlantillaBase>
  );
}

export default Caso5;