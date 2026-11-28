import React from 'react';
import { Link } from 'react-router-dom';
import PlantillaBase from '../components/template/PlantillaBase';
import '../styles/pages/blogs.css';

export function Blogs({ totalItemsCount = 0 }) {
  const blogsData = [
    {
      id: 1,
      titulo: 'El fenómeno histórico de GTA VI en consolas',
      descripcion:
        'Descubre cómo el lanzamiento de GTA VI acaba de romper todos los récords históricos de usuarios simultáneos y horas jugadas en consola.',
      imagen: 'https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/913679f5-80cd-4cbd-91ce-45b58fe0e213/dgjf7ih-e0c5e2ed-903c-4f4e-ab03-650aa016c4ac.gif?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi85MTM2NzlmNS04MGNkLTRjYmQtOTFjZS00NWI1OGZlMGUyMTMvZGdqZjdpaC1lMGM1ZTJlZC05MDNjLTRmNGUtYWIwMy02NTBhYTAxNmM0YWMuZ2lmIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.oRJ0bFseG6l0hwNAC7DXVSEcBRP29jQGD0c9YIR6gME',
      alt: 'El fenómeno histórico de GTA VI en consolas',
      link: '/caso1'
    },
    {
      id: 2,
      titulo: 'Premios Steam 2026 y el Salón de la Fama',
      descripcion:
        'Valve abre las votaciones de los Premios Steam 2026 e inaugura una categoría especial para elegir el mejor juego de la década.',
      imagen: 'https://media.unboxholics.com/media/source/Articles/139510/images/bigImage/steam-awards-2026.webp',
      alt: 'Premios Steam 2026 y el Salón de la Fama',
      link: '/caso2'
    },
    {
      id: 3,
      titulo: 'Polémica en Worlds 2026 de League of Legends',
      descripcion:
        'Tras coronarse campeón de Worlds 2026, Bilibili Gaming desata una fuerte polémica en la escena competitiva por un video generado con IA.',
      imagen: 'https://cdn.sanity.io/images/dsfx7636/news_live/a14484a2e855c1aebf8e922f5eb4cae8a6431050-1920x1080.jpg',
      alt: 'Polémica en Worlds 2026 de League of Legends',
      link: '/caso3'
    },
    {
      id: 4,
      titulo: 'El alza de precios en RAM y SSD golpea el armado de PC Gamer',
      descripcion:
        'La alta demanda de memoria por parte de los centros de datos de IA encarece los módulos DDR5 y unidades NVMe, obligando a los jugadores a replantear sus presupuestos.',
      imagen: 'https://www.legitreviews.com/wp-content/uploads/2020/07/addlink-x70-rgb-ssd-review.gif',
      alt: 'Alza de precios en memorias RAM DDR5 y SSD NVMe',
      link: '/caso4'
    },
    {
      id: 5,
      titulo: 'La revolución de los mouses de 8000 Hz y carcasas ultraligeras',
      descripcion:
        'Descubre cómo los sensores de última generación, las tasas de sondeo de 8K inalámbricas y el moldeo sólido por debajo de los 50 gramos dominan el gaming competitivo.',
      imagen: 'https://img.evetech.co.za/repository/ez/can-you-use-a-gaming-mouse-for-graphic-design-and--banner.webp',
      alt: 'Mouses gaming ultraligeros de 8000 Hz',
      link: '/caso5'
    }
  ];

  return (
    <PlantillaBase totalItemsCount={totalItemsCount}>
      <div className="blogs-page-wrapper">
        <main className="main-container">
          <h2 className="section-title">NOTICIAS GAMING IMPORTANTES</h2>

          <section className="blog-list">
            {blogsData.map((blog) => (
              <article key={blog.id} className="blog-card-horizontal">
                <div className="blog-info">
                  <h2>{blog.titulo}</h2>
                  <p>{blog.descripcion}</p>
                  <Link to={blog.link} className="ver-caso-btn">
                    VER NOTICIA
                  </Link>
                </div>
                <div className="blog-image-container">
                  <img src={blog.imagen} alt={blog.alt} className="blog-img" />
                </div>
              </article>
            ))}
          </section>
        </main>
      </div>
    </PlantillaBase>
  );
}

export default Blogs;