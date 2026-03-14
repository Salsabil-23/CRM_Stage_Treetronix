import React, { useState } from 'react';
import AddProductForm from '../components/AddProductForm';
import ProductTable from '../components/ProductTable';

const Produits = () => {
  const [refresh, setRefresh] = useState(false);
  const toggleRefresh = () => setRefresh(!refresh);

  return (
    <div>
      <h1>Gestion des Produits</h1>
      {/* ✅ Ceci est obligatoire */}
      <AddProductForm onProduitAjoute={toggleRefresh} />
      <ProductTable key={refresh} />
    </div>
  );
};

export default Produits;
