import { useState, useEffect } from "react";
import productsData from "../assets/data/products.json";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProducts(productsData.products);
      setLoading(false);
    }, 500);
  }, []);

  const featuredProducts = products.filter((product) => product.featured);

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const categories = ["all", "rings", "necklaces", "earrings", "bracelets"];

  return {
    products: filteredProducts,
    featuredProducts,
    loading,
    categories,
    selectedCategory,
    setSelectedCategory,
  };
};
