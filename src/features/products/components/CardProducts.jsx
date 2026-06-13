import {getProducts} from "../services/products.js";
import { useEffect, useState } from "react";
import "./estilo.css";

export const CardProducts = ({product}) => {
    return (
        <div className="card-product">
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <img className="imagen-producto" src={product.images[0]} alt={product.title} />
            <p>${product.price.toFixed(2)}</p>
        </div>
    )
}