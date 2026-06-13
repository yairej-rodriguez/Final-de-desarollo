import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProductUnico } from "../services/products.js";
import "./estilo.css";

export const ProductUnico = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await getProductUnico(id);
        setProduct(data);
        if (data.images && data.images.length > 0) {
          setMainImage(data.images[0]); // Inicializa con la primera imagen
        }
      } catch (error) {
        console.error("Error cargando el producto", error);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, [id]);

  if (loading) return <div className="loading">Cargando producto...</div>;
  if (!product) return <div className="error">Producto no encontrado.</div>;

  return (
    <div className="meli-container">
      <div className="gallery-section">
        <div className="thumbnails">
          {product.images?.map((img, index) => (
            <div 
              key={index} 
              className={`thumb-box ${mainImage === img ? 'selected' : ''}`}
              onMouseEnter={() => setMainImage(img)} // Cambia al pasar el mouse como en MeLi
            >
              <img src={img} alt={`Vista ${index + 1}`} />
            </div>
          ))}
        </div>
        
        <div className="main-image-box">
          <img src={mainImage} alt={product.title} />
        </div>
      </div>

      <div className="info-section">
        <span className="product-condition">Nuevo | {product.category?.name}</span>
        <h1 className="product-title">{product.title}</h1>
        
        <div className="price-tag">
          <span className="currency">$</span>
          <span className="amount">{product.price}</span>
        </div>
        
        <p className="shipping-info">Envío gratis</p>

        <div className="purchase-actions">
          <button className="btn-primary">Comprar ahora</button>
          <button className="btn-secondary">Agregar al carrito</button>
        </div>

        <div className="description-section">
          <h3>Descripción</h3>
          <p>{product.description}</p>
        </div>
      </div>
    </div>
  );
};