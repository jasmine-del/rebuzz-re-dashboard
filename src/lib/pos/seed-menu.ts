import { MenuCategory, MenuItem } from './types';

export const categories: MenuCategory[] = [
  { id: 'cat-1', name: 'Momo', sortOrder: 1 },
  { id: 'cat-2', name: 'Noodles & Chowmein', sortOrder: 2 },
  { id: 'cat-3', name: 'Rice & Dal Bhat', sortOrder: 3 },
  { id: 'cat-4', name: 'Snacks', sortOrder: 4 },
  { id: 'cat-5', name: 'Hot Drinks', sortOrder: 5 },
  { id: 'cat-6', name: 'Cold Drinks', sortOrder: 6 },
];

export const menuItems: MenuItem[] = [
  // Momo
  { id: 'item-1', name: 'Buff Momo (Steamed)', categoryId: 'cat-1', pricePaisa: 15000, isAvailable: true },
  { id: 'item-2', name: 'Chicken Momo (Fried)', categoryId: 'cat-1', pricePaisa: 18000, isAvailable: true },
  { id: 'item-3', name: 'Veg Momo (Steamed)', categoryId: 'cat-1', pricePaisa: 13000, isAvailable: true },
  { id: 'item-4', name: 'Jhol Momo (Buff)', categoryId: 'cat-1', pricePaisa: 17000, isAvailable: true },
  { id: 'item-5', name: 'Pork Momo (Steamed)', categoryId: 'cat-1', pricePaisa: 16000, isAvailable: false },
  
  // Noodles & Chowmein
  { id: 'item-6', name: 'Veg Chowmein', categoryId: 'cat-2', pricePaisa: 12000, isAvailable: true },
  { id: 'item-7', name: 'Chicken Chowmein', categoryId: 'cat-2', pricePaisa: 16000, isAvailable: true },
  { id: 'item-8', name: 'Buff Chowmein', categoryId: 'cat-2', pricePaisa: 14000, isAvailable: true },
  { id: 'item-9', name: 'Thukpa (Veg)', categoryId: 'cat-2', pricePaisa: 13000, isAvailable: true },
  { id: 'item-10', name: 'Mixed Thukpa', categoryId: 'cat-2', pricePaisa: 18000, isAvailable: true },
  
  // Rice & Dal Bhat
  { id: 'item-11', name: 'Veg Dal Bhat', categoryId: 'cat-3', pricePaisa: 25000, isAvailable: true },
  { id: 'item-12', name: 'Chicken Dal Bhat', categoryId: 'cat-3', pricePaisa: 35000, isAvailable: true },
  { id: 'item-13', name: 'Mutton Dal Bhat', categoryId: 'cat-3', pricePaisa: 45000, isAvailable: true },
  { id: 'item-14', name: 'Veg Fried Rice', categoryId: 'cat-3', pricePaisa: 13000, isAvailable: true },
  { id: 'item-15', name: 'Chicken Fried Rice', categoryId: 'cat-3', pricePaisa: 17000, isAvailable: false },
  
  // Snacks
  { id: 'item-16', name: 'Chicken Sekuwa', categoryId: 'cat-4', pricePaisa: 20000, isAvailable: true },
  { id: 'item-17', name: 'Buff Sekuwa', categoryId: 'cat-4', pricePaisa: 18000, isAvailable: true },
  { id: 'item-18', name: 'Aloo Sadeko', categoryId: 'cat-4', pricePaisa: 10000, isAvailable: true },
  { id: 'item-19', name: 'Bhatmas Sadeko', categoryId: 'cat-4', pricePaisa: 9000, isAvailable: true },
  { id: 'item-20', name: 'Peanut Sadeko', categoryId: 'cat-4', pricePaisa: 11000, isAvailable: true },
  
  // Hot Drinks
  { id: 'item-21', name: 'Milk Tea', categoryId: 'cat-5', pricePaisa: 4000, isAvailable: true },
  { id: 'item-22', name: 'Black Tea', categoryId: 'cat-5', pricePaisa: 3000, isAvailable: true },
  { id: 'item-23', name: 'Lemon Tea', categoryId: 'cat-5', pricePaisa: 4500, isAvailable: true },
  { id: 'item-24', name: 'Hot Lemon with Honey', categoryId: 'cat-5', pricePaisa: 8000, isAvailable: true },
  { id: 'item-25', name: 'Coffee', categoryId: 'cat-5', pricePaisa: 6000, isAvailable: true },
  
  // Cold Drinks
  { id: 'item-26', name: 'Lassi (Sweet)', categoryId: 'cat-6', pricePaisa: 8000, isAvailable: true },
  { id: 'item-27', name: 'Coca Cola (250ml)', categoryId: 'cat-6', pricePaisa: 6000, isAvailable: true },
  { id: 'item-28', name: 'Mineral Water', categoryId: 'cat-6', pricePaisa: 3000, isAvailable: true },
  { id: 'item-29', name: 'Sprite (250ml)', categoryId: 'cat-6', pricePaisa: 6000, isAvailable: true },
  { id: 'item-30', name: 'Fresh Lime Soda', categoryId: 'cat-6', pricePaisa: 9000, isAvailable: true },
];
