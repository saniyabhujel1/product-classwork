import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products/133"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }

        const data = await response.json();

        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, []);

  if (loading) {
    return (
      <h2 className="loading">
        Loading Samsung product...
      </h2>
    );
  }

  if (error) {
    return <h2 className="error">{error}</h2>;
  }

  return (
    <div className="app">
      <h1>Samsung Product Details</h1>

      <p className="subtitle">
        Product information fetched using DummyJSON API
      </p>

      <ProductCard product={product} />
    </div>
  );
}

export default App;