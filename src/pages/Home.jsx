import React from 'react';
import { Carousel } from 'react-bootstrap';
import PlantillaBase from '../components/template/PlantillaBase';
import ProductCard from '../components/organisms/ProductCard';
import Text from '../components/atoms/Text';
import { getProductos } from '../services/adminData';
import '../styles/pages/home.css';

function Home({ alAgregarAlCarrito, totalItemsCount = 0 }) {
  const todosLosProductos = getProductos();

  const productosDestacados = todosLosProductos.filter(
    (product) =>
      product.id === 4 ||
      product.id === 2 ||
      product.id === 3 ||
      product.id === 9 ||
      product.id === 7 ||
      product.id === 1 ||
      product.id === 14
  );
  
  const regalosNavidad = todosLosProductos.filter(
    (product) => ![4, 2, 3, 7, 1, 14, 10, 11, 12, 1, 6, 8, 9].includes(product.id)
  );
  const listaRegalosNavidad =
    regalosNavidad.length > 0 ? regalosNavidad.slice(0, 14) : productosDestacados;

  return (
    <PlantillaBase totalItemsCount={totalItemsCount}>
      <main className="main-container">
        <Carousel id="carouselExampleIndicators" className="home-carousel" fade={false}>
          <Carousel.Item className="d-item">
            <img
              className="d-block w-100 d-img"
              src="/slide1.webp"
              alt="slide1"
            />
          </Carousel.Item>
          <Carousel.Item className="d-item">
            <img
              className="d-block w-100 d-img"
              src="/slide2.webp"
              alt="slide2"
            />
          </Carousel.Item>
          <Carousel.Item className="d-item">
            <img
              className="d-block w-100 d-img"
              src="/slide3.webp"
              alt="slide3"
            />
          </Carousel.Item>
        </Carousel>

        <div className="text-destacados text-navidad">
          <Text variant="h2">REGALOS PARA NAVIDAD</Text>
        </div>

        <div className="contenedor-caja">
          {listaRegalosNavidad.map((product) => (
            <ProductCard
              key={`navidad-${product.id}`}
              product={product}
              hoverImage={product.images?.[1]}
              alAgregarAlCarrito={alAgregarAlCarrito}
            />
          ))}
        </div>

        <div className="text-destacados">
          <Text variant="h2">PRODUCTOS DESTACADOS</Text>
        </div>

        <div className="contenedor-caja">
          {productosDestacados.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              hoverImage={product.images?.[1]}
              alAgregarAlCarrito={alAgregarAlCarrito}
            />
          ))}
        </div>
      </main>
    </PlantillaBase>
  );
}

export default Home;