"use client"

import React, { useReducer, useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { Cart, CartLine, OrderType, MenuItem } from '@/lib/pos/types';
import { categories, menuItems } from '@/lib/pos/seed-menu';
import { MenuGrid } from './MenuGrid';

type CartAction = 
  | { type: 'ADD_ITEM'; item: MenuItem }
  | { type: 'REMOVE_ITEM'; itemId: string }
  | { type: 'SET_QTY'; itemId: string; qty: number }
  | { type: 'SET_DISCOUNT'; discountPaisa: number }
  | { type: 'SET_ORDER_TYPE'; orderType: OrderType }
  | { type: 'CLEAR_CART' };

const initialCart: Cart = {
  lines: [],
  discountPaisa: 0,
  orderType: 'dine-in',
};

export function cartReducer(state: Cart, action: CartAction): Cart {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingLineIndex = state.lines.findIndex(line => line.itemId === action.item.id);
      if (existingLineIndex >= 0) {
        const newLines = [...state.lines];
        newLines[existingLineIndex] = {
          ...newLines[existingLineIndex],
          qty: newLines[existingLineIndex].qty + 1
        };
        return { ...state, lines: newLines };
      }
      return {
        ...state,
        lines: [
          ...state.lines,
          {
            itemId: action.item.id,
            name: action.item.name,
            unitPricePaisa: action.item.pricePaisa,
            qty: 1
          }
        ]
      };
    }
    case 'REMOVE_ITEM': {
      return {
        ...state,
        lines: state.lines.filter(line => line.itemId !== action.itemId)
      };
    }
    case 'SET_QTY': {
      if (action.qty <= 0) {
        return {
          ...state,
          lines: state.lines.filter(line => line.itemId !== action.itemId)
        };
      }
      return {
        ...state,
        lines: state.lines.map(line => 
          line.itemId === action.itemId ? { ...line, qty: action.qty } : line
        )
      };
    }
    case 'SET_DISCOUNT': {
      return { ...state, discountPaisa: action.discountPaisa };
    }
    case 'SET_ORDER_TYPE': {
      return { ...state, orderType: action.orderType };
    }
    case 'CLEAR_CART': {
      return initialCart;
    }
    default:
      return state;
  }
}

export function OrderScreen() {
  const [cart, dispatch] = useReducer(cartReducer, initialCart);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategoryId === 'all' || item.categoryId === activeCategoryId;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategoryId]);

  const cartQuantities = useMemo(() => {
    const qtys: Record<string, number> = {};
    cart.lines.forEach(line => {
      qtys[line.itemId] = line.qty;
    });
    return qtys;
  }, [cart]);

  const handleAddItem = (item: MenuItem) => {
    dispatch({ type: 'ADD_ITEM', item });
  };

  return (
    <div className="w-full h-full flex flex-col bg-white rounded-[2.5rem] overflow-hidden shadow-sm border-[6px] border-slate-900 max-w-sm mx-auto h-[800px] relative">
      
      {/* Header */}
      <div className="flex items-center justify-center px-6 pt-12 pb-4">
        <h1 className="text-[17px] font-bold text-slate-900">New Order</h1>
      </div>

      {/* Order Type Chips */}
      <div className="px-6 pb-4 flex gap-2">
        {(['dine-in', 'takeaway', 'delivery'] as OrderType[]).map((type) => (
          <button
            key={type}
            onClick={() => dispatch({ type: 'SET_ORDER_TYPE', orderType: type })}
            className={`flex-1 py-2.5 rounded-2xl text-[13px] font-semibold transition-colors capitalize ${
              cart.orderType === type
                ? 'bg-[#c5ff54] text-slate-900 shadow-sm'
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Search Input */}
      <div className="px-6 pb-4">
        <div className="w-full bg-slate-50 rounded-2xl flex items-center px-4 py-3.5 border border-slate-100">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input 
            type="text" 
            placeholder="Search.." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-[15px] text-slate-800 placeholder:text-slate-400 w-full"
          />
        </div>
      </div>

      {/* Category Chips */}
      <div className="px-6 pb-4 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] scroll-smooth snap-x snap-mandatory">
        <div className="flex gap-2 w-max">
          <button
            onClick={() => setActiveCategoryId('all')}
            className={`snap-start px-5 py-2.5 rounded-full text-[14px] font-semibold transition-colors whitespace-nowrap ${
              activeCategoryId === 'all'
                ? 'bg-[#c5ff54] text-slate-900 shadow-sm'
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100'
            }`}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategoryId(cat.id)}
              className={`snap-start px-5 py-2.5 rounded-full text-[14px] font-semibold transition-colors whitespace-nowrap ${
                activeCategoryId === cat.id
                  ? 'bg-[#c5ff54] text-slate-900 shadow-sm'
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <MenuGrid 
          items={filteredItems} 
          onAddItem={handleAddItem} 
          cartQuantities={cartQuantities} 
        />
      </div>
      
      {/* Home Indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1/3 h-1.5 bg-slate-900 rounded-full z-50"></div>
    </div>
  );
}
