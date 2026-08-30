import React from 'react';
import { OrderScreen } from '@/components/pos/OrderScreen';

export default function PosOrderPage() {
  return (
    <div className="w-full h-full flex items-center justify-center pt-16 lg:pt-0">
      <OrderScreen />
    </div>
  );
}
