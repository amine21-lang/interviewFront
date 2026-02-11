import React from "react";
import useProducts from "../hooks/useGetAllprods";

const ProductList: React.FC = () => {
  const { products, loading, error } = useProducts();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Liste des Produits</h2>

      {products.length === 0 ? (
        <p>Aucun produit disponible</p>
      ) : (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              <strong>{product.name}</strong>
              <p>{product.description}</p>
              <p>Price: {product.price} $</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductList;
