
import React from 'react';
import { Order } from '../types';
import ProductItem from './ProductItem';
import PriceDisplay from './PriceDisplay';

interface OrderCardProps {
  order: Order;
  onCancel?: (id: string) => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onCancel }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 mb-4 border border-gray-100 max-w-md mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-1 flex-1 min-w-0">
          <h2 className="text-[16px] font-bold text-gray-800 truncate">
            {order.supplierName}
          </h2>
          <i className="fa-solid fa-chevron-right text-gray-400 text-xs mt-[2px]"></i>
        </div>
        <span className="text-[#FF9500] text-[15px] font-medium">
          {order.status}
        </span>
      </div>

      {/* Product List */}
      <div className="mb-4">
        {order.items.map((item) => (
          <ProductItem key={item.id} product={item} />
        ))}
      </div>

      {/* Summary Footer */}
      <div className="flex justify-end items-center gap-4 py-2 border-t border-gray-50 mt-2">
        <div className="flex items-center gap-1">
          <span className="text-sm text-gray-500">合计：</span>
          <PriceDisplay amount={order.totalPrice} color="text-[#FF3B30]" size="md" />
        </div>
        <div className="flex items-center gap-1">
          <span className="text-sm text-gray-500">运费：</span>
          <PriceDisplay amount={order.shippingFee} size="sm" color="text-[#FF3B30]" />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end mt-4">
        <button 
          onClick={() => onCancel?.(order.id)}
          className="px-6 py-2 bg-gray-50 text-gray-600 rounded-lg text-sm font-medium border border-gray-100 active:bg-gray-100 transition-colors"
        >
          取消订单
        </button>
      </div>
    </div>
  );
};

export default OrderCard;
