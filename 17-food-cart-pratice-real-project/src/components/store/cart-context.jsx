import { createContext, useReducer } from "react";

export const CartContext = createContext({
  items: [],
  addItem: (item) => {},
  removeItem: (id) => {},
});

const cartReducer = (state, action) => {
  const UpdatedItems = [...state.items];

  if (action.type === "ADD_ITEM") {
    const existingItemIndex = UpdatedItems.findIndex(
      (item) => item.id === action.item.id
    );

    if (existingItemIndex > -1) {
      const existingItem = UpdatedItems[existingItemIndex];
      const updatedItem = {
        ...existingItem,
        quantity: existingItem.quantity + 1,
      };
      UpdatedItems[existingItemIndex] = updatedItem;
    } else {
      const updatedItem = { ...action.item, quantity: 1 };
      UpdatedItems.push(updatedItem);
    }

    return { ...state, items: UpdatedItems };
  }
  if (action.type === "REMOVE_ITEM") {
    const existingItemIndex = UpdatedItems.findIndex(
      (item) => item.id === action.id
    );

    if (UpdatedItems[existingItemIndex].quantity === 1) {
      UpdatedItems.splice(existingItemIndex, 1);
    } else {
      const existingItem = UpdatedItems[existingItemIndex];
      const updatedItem = {
        ...existingItem,
        quantity: existingItem.quantity - 1,
      };
      UpdatedItems[existingItemIndex] = updatedItem;
    }
    return { ...state, items: UpdatedItems };
  }
  return state;
};

const CartContextProvider = ({ children }) => {
  const [cartState, cartDispatch] = useReducer(cartReducer, { items: [] });

  const addItem = (item) => {
    cartDispatch({
      type: "ADD_ITEM",
      item,
    });
  };

  const removeItem = (id) => {
    cartDispatch({
      type: "REMOVE_ITEM",
      id,
    });
  };

  const cartCtx = {
    items: cartState.items,
    addItem,
    removeItem,
  };

  return (
    <CartContext.Provider value={cartCtx}>{children}</CartContext.Provider>
  );
};

export default CartContextProvider;
