import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

import ProductHero from "../components/products/ProductHero";
import ProductCategories from "../components/products/ProductCategories";
import ProductCollection from "../components/products/ProductCollection";
import { resolveCategoryId } from "../data/productCategories";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = resolveCategoryId(searchParams.get("category"));

  const handleCategoryChange = useCallback(
    (categoryId) => {
      const nextParams = new URLSearchParams(searchParams);
      if (!categoryId || categoryId === "all") {
        nextParams.delete("category");
      } else {
        nextParams.set("category", categoryId);
      }
      setSearchParams(nextParams, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  return (
    <main className="min-h-screen bg-white">
      <ProductHero />

      <ProductCategories
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategoryChange}
      />

      <ProductCollection
        id="product-collection"
        selectedCategory={selectedCategory}
      />
    </main>
  );
};

export default Products;
