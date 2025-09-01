import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, PoojaItem } from '../types';

interface CartState {
  items: CartItem[];
  hasCompleteKit: boolean;
}

type CartAction = 
  | { type: 'ADD_COMPLETE_KIT'; items: PoojaItem[] }
  | { type: 'REMOVE_COMPLETE_KIT' }
  | { type: 'ADD_ITEM'; item: PoojaItem }
  | { type: 'REMOVE_ITEM'; itemId: string }
  | { type: 'UPDATE_QUANTITY'; itemId: string; quantity: number }
  | { type: 'CLEAR_CART' };

interface CartContextType {
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_COMPLETE_KIT':
      return {
        ...state,
        hasCompleteKit: true,
        items: action.items.map(item => ({ ...item, cartQuantity: 1 }))
      };
    
    case 'REMOVE_COMPLETE_KIT':
      return {
        items: state.items.filter(item => 
          !action.items?.some(kitItem => kitItem.id === item.id)
        ),
        hasCompleteKit: false
      };
    
    case 'ADD_ITEM':
      const existingItem = state.items.find(item => item.id === action.item.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.item.id
              ? { ...item, cartQuantity: item.cartQuantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.item, cartQuantity: 1 }]
      };
    
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.itemId)
      };
    
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.itemId
            ? { ...item, cartQuantity: action.quantity }
            : item
        )
      };
    
    case 'CLEAR_CART':
      return { items: [], hasCompleteKit: false };
    
    default:
      return state;
  }
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [], hasCompleteKit: false });
  
  const total = state.items.reduce((sum, item) => sum + (item.price * item.cartQuantity), 0);
  const itemCount = state.items.reduce((sum, item) => sum + item.cartQuantity, 0);

  return (
    <CartContext.Provider value={{ state, dispatch, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};