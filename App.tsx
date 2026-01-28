
import React from 'react';
import OrderCard from './components/OrderCard';
import { Order } from './types';

const SAMPLE_ORDER: Order = {
  id: 'ORD-001',
  supplierName: '供应商名称供应商供应商名称供...',
  status: '待确认',
  shippingFee: 6.00,
  totalPrice: 530.15,
  items: [
    {
      id: 'P-1',
      name: '商品名称商品名称商品名称商品...',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=200&h=200&auto=format&fit=crop',
      model: 'XXXX',
      quantity: 2,
      price: 265.15
    },
    {
      id: 'P-2',
      name: '商品名称商品名称商品名称商品...',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200&h=200&auto=format&fit=crop',
      model: 'XXXX',
      quantity: 2,
      price: 265.15
    }
  ]
};

const App: React.FC = () => {
  const handleCancelOrder = (orderId: string) => {
    alert(`已触发取消订单: ${orderId}`);
  };

  return (
    <div className="min-h-screen bg-[#F2F3F5] pb-10">
      {/* Mobile Header Simulation */}
      <header className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm border-b border-gray-100 flex items-center justify-between mb-4">
        <div className="w-10">
          <i className="fa-solid fa-chevron-left text-gray-800 text-lg"></i>
        </div>
        <h1 className="text-lg font-bold text-gray-800">订单详情</h1>
        <div className="w-10 flex justify-end">
          <i className="fa-solid fa-ellipsis text-gray-800 text-lg"></i>
        </div>
      </header>

      {/* Main Content: Single Card */}
      <main className="px-4">
        <OrderCard 
          order={SAMPLE_ORDER} 
          onCancel={handleCancelOrder}
        />
      </main>
    </div>
  );
};

export default App;
