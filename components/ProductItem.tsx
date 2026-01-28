
import React from 'react';
import { Product } from '../types';
import PriceDisplay from './PriceDisplay';

interface ProductItemProps {
  product: Product;
}

const ProductItem: React.FC<ProductItemProps> = ({ product }) => {
  return (
    <div className="flex gap-3 mb-4 last:mb-0">
      <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-lg">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <h3 className="text-[15px] font-medium text-gray-800 line-clamp-1 mb-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-400 mb-auto">
          型号 {product.model}
        </p>
        <div className="flex justify-between items-end mt-2">
          <span className="text-sm text-gray-500">
            数量：{product.quantity}
          </span>
          <PriceDisplay amount={product.price} size="md" />
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
