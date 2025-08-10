export type SelectedOption = {
  optionId: string;
  choiceId: string;
  choiceName: string;
  price: number;
};

export interface MenuOptionChoice {
  id: string;
  name: string;
  price: number;
}

export interface MenuOptionDefinition {
  id: string;
  name: string;
  choices: MenuOptionChoice[];
  type?: 'single' | 'multiple';
  required?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  popular?: boolean;
  options?: MenuOptionDefinition[];
}

export interface CartItem extends MenuItem {
  quantity: number;
  selectedOptions?: SelectedOption[];
  totalPrice: number;
  uniqueId: string;
}

export interface TableInfo {
  id: string;
  number: string;
  restaurantName?: string;
}

export type OrderStatus = 'preparing' | 'ready' | 'served';

export interface CompletedOrder {
  id: string;
  orderNumber: string;
  items: CartItem[];
  totalPrice: number;
  status: OrderStatus;
  timestamp: string;
  tableInfo: TableInfo;
}
