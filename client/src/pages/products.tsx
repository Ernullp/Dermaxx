import React from "react";
import { useRoute } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { ProductCard } from "@/components/ui/product-card";
import { products, categories } from "@/lib/data";

export default function Products() {
  const [match, params] = useRoute("/products/:categoryId");
  const categoryId = params?.categoryId ? parseInt(params.categoryId) : null;
  const category = categories.find(c => c.id === categoryId);

  // Simple mapping for demo purposes
  // In a real app, this would be a database query
  const getCategoryFilter = (id: number) => {
    switch(id) {
      case 1: return "Skin";
      case 2: return "Makeup";
      case 3: return "Hair";
      case 4: return "Hygiene";
      // Add others as needed
      default: return "";
    }
  };

  const filterKey = categoryId ? getCategoryFilter(categoryId) : "";
  
  const filteredProducts = filterKey 
    ? products.filter(p => p.category === filterKey)
    : products;

  // If no products found (because of mapping gaps), just show some relevant ones or all to avoid empty page
  const displayProducts = filteredProducts.length > 0 ? filteredProducts : products.slice(0, 8);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-4 mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {category ? category.title : "محصولات"}
          </h1>
          <p className="text-gray-500">
            {displayProducts.length} کالا مشاهده شد
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {displayProducts.map(product => (
             <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
