export interface MenuItem {
  id: string;
  name: string;
  categoryId: string;
  pricePaisa: number;
  isAvailable: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  sortOrder: number;
}

export interface CartLine {
  itemId: string;
  name: string;
  unitPricePaisa: number;
  qty: number;
}

export type OrderType = 'dine-in' | 'takeaway' | 'delivery';

export interface Cart {
  lines: CartLine[];
  discountPaisa: number;
  orderType: OrderType;
  tableId?: string;
}

export interface BillTotals {
  subtotalPaisa: number;
  discountPaisa: number;
  serviceChargePaisa: number;
  vatPaisa: number;
  totalPaisa: number;
}
