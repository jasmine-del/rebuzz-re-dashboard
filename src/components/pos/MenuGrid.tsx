import React from 'react';
import { MenuItem } from '@/lib/pos/types';
import { formatRupees } from '@/lib/pos/bill-math';

interface MenuGridProps {
  items: MenuItem[];
  onAddItem: (item: MenuItem) => void;
  cartQuantities: Record<string, number>;
}

export function MenuGrid({ items, onAddItem, cartQuantities }: MenuGridProps) {
  if (items.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center pt-12 pb-28">
        <p className="text-[15px] font-medium text-slate-500">No items found matching your search.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 px-6 pb-28">
      {items.map((item) => {
        const qty = cartQuantities[item.id] || 0;
        
        return (
          <button
            key={item.id}
            onClick={() => {
              if (item.isAvailable) {
                onAddItem(item);
              }
            }}
            disabled={!item.isAvailable}
            className={`
              relative w-full text-left bg-white border rounded-3xl p-4 min-h-[44px] 
              flex flex-col justify-between shadow-sm 
              ${item.isAvailable 
                ? 'border-slate-100 active:scale-[0.97] transition-transform' 
                : 'border-slate-100 opacity-60'
              }
            `}
          >
            <div className="mb-2 pr-4">
              <h3 className="line-clamp-2 font-semibold text-[15px] text-slate-900 leading-tight">
                {item.name}
              </h3>
            </div>
            
            <div className="mt-auto">
              {item.isAvailable ? (
                <p className="font-bold text-[14px] text-slate-900">
                  {formatRupees(item.pricePaisa)}
                </p>
              ) : (
                <p className="text-[12px] font-medium text-slate-400">Not available</p>
              )}
            </div>

            {qty > 0 && item.isAvailable && (
              <div className="absolute top-3 right-3 bg-[#c5ff54] text-slate-900 text-[11px] font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-sm">
                {qty}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
