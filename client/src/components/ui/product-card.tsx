import React from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export function ProductCard({ product, featured = false }: ProductCardProps) {
  return (
    <div className={`group relative bg-white rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 flex flex-col h-full overflow-hidden ${featured ? 'min-w-[200px]' : ''}`}>
      
      {/* Badges */}
      <div className="absolute top-2 right-2 z-10 flex flex-col gap-1">
        {product.discount && (
          <span className="bg-destructive text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">
            {product.discount}٪
          </span>
        )}
        {!product.inStock && (
          <span className="bg-gray-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">
            ناموجود
          </span>
        )}
      </div>

      {/* Image Area */}
      <div className="relative p-4 aspect-square overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Quick Actions (Hover) */}
        <div className="absolute bottom-2 left-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full shadow-md bg-white hover:bg-primary hover:text-white text-gray-600">
            <Heart size={16} />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col gap-2">
        {/* Brand */}
        <div className="text-xs text-gray-500 font-medium mb-1 flex justify-between items-center">
          <span>{product.brand}</span>
          <div className="flex items-center gap-1 text-yellow-400">
             <Star size={12} fill="currentColor" />
             <span className="text-gray-400">{product.rating}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-sm font-bold text-gray-800 line-clamp-2 flex-1 leading-relaxed group-hover:text-primary transition-colors">
          {product.title}
        </h3>

        {/* Price */}
        <div className="mt-2 flex flex-col items-end gap-1">
          {product.originalPrice && (
            <div className="text-xs text-gray-400 line-through decoration-destructive/50">
              {product.originalPrice.toLocaleString()}
            </div>
          )}
          <div className="flex items-center gap-1">
            <span className="text-lg font-bold text-gray-900">
              {product.price.toLocaleString()}
            </span>
            <span className="text-xs text-gray-500 font-light">تومان</span>
          </div>
        </div>
      </div>

      {/* Footer/Action */}
      <div className="p-3 border-t border-gray-50">
        <Button 
          className="w-full bg-white text-primary border border-primary hover:bg-primary hover:text-white text-sm h-9"
          disabled={!product.inStock}
        >
          {product.inStock ? (
            <>
              <ShoppingCart size={16} className="ml-2" />
              افزودن به سبد
            </>
          ) : (
            "خبرم کن"
          )}
        </Button>
      </div>
    </div>
  );
}
