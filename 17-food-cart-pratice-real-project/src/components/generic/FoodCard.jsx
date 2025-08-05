import { useContext } from "react";

import { formatCurrency } from "../../utils/formatCurreny";
import Button from "./Button";
import { CartContext } from "../store/cart-context";

const FoodCard = ({ name, price, description, image, meal }) => {
  const { addItem } = useContext(CartContext);

  return (
    <article className="h-full flex justify-between flex-col">
      <img
        src={`http://localhost:3000/${image}`}
        alt={name}
        className="w-full h-80 object-cover"
      />
      <h2 className="text-2xl font-bold my-3 mx-0">{name}</h2>
      <p className="bg-[#312c1d] w-fit mx-auto text-[#ffc404] text-[0.9rem] font-bold py-2 px-8 m-0 rounded-sm">
        {formatCurrency.format(price)}
      </p>
      <p className="m-4">{description}</p>
      <div className="mb-8 mt-6">
        <Button onClick={() => addItem(meal)}>Add to Cart</Button>
      </div>
    </article>
  );
};
export default FoodCard;
