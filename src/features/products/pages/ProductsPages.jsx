import { useEffect, useState } from "react";
import { getProducts } from "../services/products.js";
import { CardProducts } from "../components/CardProducts.jsx";
import { Link } from "react-router-dom";
import "./estilo.css";

export const ProductsPage = () => {
  const [products, setProducts] = useState([]);

  const getData = async () => {
    const data = await getProducts();
    setProducts(data);
 };
  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="products-view">
      <h2 className="view-title">Productos de la tienda</h2>
      <div className="products-grid">
        {products.map((product) => (
          <Link to={`/producto/${product.id}`} key={product.id} className="product-link">
            <CardProducts product={product} />
          </Link>
        ))}
      </div>
    </div>
  );
};