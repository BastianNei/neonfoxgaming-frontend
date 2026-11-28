import React from 'react';
import { Link } from 'react-router-dom';
import PlantillaBase from '../components/template/PlantillaBase';
import '../styles/pages/blogs.css';

export function Caso4({ totalItemsCount = 0 }) {
  return (
    <PlantillaBase totalItemsCount={totalItemsCount}>
      <div className="caso-detail-wrapper">
        <main className="caso-detail-container">
          <Link to="/blogs" className="btn-volver">
            &larr; Volver a Blogs
          </Link>

          <h2>El alza de precios en RAM y SSD para PC Gamer</h2>

          <div className="img-box">
            <img
              src="https://www.pcworld.com/wp-content/uploads/2026/10/2489675-0-72748200-1791896416-Man-holding-Samsung-990-PRO-SSD-between-fingers-over-exposed-laptop-hero.jpg?quality=50&strip=all"
              alt="Alza de precios en memorias RAM DDR5 y SSD NVMe"
            />
          </div>

          <div className="contenido-texto">
            <p>
              Para los entusiastas del hardware y quienes planean armar o actualizar su computadora para juegos, el costo de los componentes clave vuelve a estar en el centro de atención. Durante los últimos meses, el mercado de semiconductores ha experimentado una fuerte presión en los precios de los módulos de memoria RAM DDR5 y las unidades de estado sólido NVMe, impulsada por la masiva asignación de obleas de silicio hacia servidores de inteligencia artificial.
            </p>
            <p>
              Los principales fabricantes de chips NAND y DRAM han priorizado la producción de memorias de alto ancho de banda (HBM) para centros de datos, reduciendo la oferta disponible para el segmento de consumo tradicional. Como resultado, armar una configuración estándar de 32 GB de RAM y 2 TB de almacenamiento PCIe Gen 4 representa hoy un porcentaje significativamente mayor del presupuesto total frente a trimestres anteriores.
            </p>
            <p>
              Ante este escenario, los expertos en ensamblaje recomiendan comparar precios por gigabyte antes de dar el salto a capacidades extremas y aprovechar ofertas puntuales en kits de doble canal con latencias equilibradas. Aunque la industria proyecta una estabilización progresiva hacia mediados del próximo año, optimizar cada componente se ha vuelto indispensable para mantener el mejor rendimiento por dólar en gaming.
            </p>
          </div>
        </main>
      </div>
    </PlantillaBase>
  );
}

export default Caso4;