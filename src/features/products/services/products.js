import axios from "axios";

export const getProducts = async () => {
    const response = await axios.get("https://api.escuelajs.co/api/v1/products");
    return response.data;
}
export const getProductUnico = async (id) => {
    const response = await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`);
    return response.data;
}