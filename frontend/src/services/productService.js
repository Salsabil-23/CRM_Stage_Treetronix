import axios from 'axios';
const API_URL = "http://localhost:5000/api/produits";

export const getProduits = () => axios.get(API_URL);
export const addProduit = (data) => axios.post(API_URL, data);
export const updateProduit = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteProduit = (id) => axios.delete(`${API_URL}/${id}`);