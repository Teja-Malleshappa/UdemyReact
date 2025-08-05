import { useContext } from "react";
import { CartContext } from "../store/cart-context";
import { formatCurrency } from "../../utils/formatCurreny";

const CartItem = () => {
  const { items, addItem, removeItem } = useContext(CartContext);

  const totalPrice = items.reduce((initalPrice, item) => {
    return initalPrice + item.quantity * item.price;
  }, 0);

  return (
    <>
      <h3 className="text-2xl font-semibold">Your Cart</h3>
      <ul className="flex flex-col gap-1 my-2">
        {items?.map((item) => (
          <li key={item.id} className="flex justify-between items-center my-1">
            <span>{item.name}</span>
            <div className="flex gap-4">
              <button
                className="size-6 cursor-pointer rounded-[50%] border-none bg-[#312c1d] text-[#ffc404] hover:bg-[#1d1a16] hover:text-[#ffab04] font-[1rem] "
                onClick={() => removeItem(item.id)}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                className="size-6 cursor-pointer rounded-[50%] border-none bg-[#312c1d] text-[#ffc404] hover:bg-[#1d1a16] hover:text-[#ffab04] font-[1rem] "
                onClick={() => addItem(item)}
              >
                +
              </button>
            </div>
          </li>
        ))}
      </ul>
      <p className="text-end my-4 text-lg font-bold text-[#46443c]">
        {formatCurrency.format(totalPrice)}
      </p>
    </>
  );
};

export default CartItem;
