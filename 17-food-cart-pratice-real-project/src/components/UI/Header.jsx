import { useContext } from "react";
import Logo from "../../assets/logo.jpg";
import Button from "../generic/Button";
import { CartContext } from "../store/cart-context";
import { ModalContext } from "../store/modal-context";

const Header = () => {
  const { items } = useContext(CartContext);
  const { showCartModal } = useContext(ModalContext);

  const cartItems = items.reduce(
    (initiaCartItems, item) => initiaCartItems + item.quantity,
    0
  );

  return (
    <header className="flex justify-between items-center py-12 px-[10%]">
      <div className="flex gap-4 items-center">
        <img
          src={Logo}
          alt="App Logo"
          className="size-16 object-contain rounded-[50%] border-2 border-solid border-[#ffc404]"
        />
        <h1 className="text-[2rem] text-[#ffc404] font-bold uppercase tracking-[0.2rem]">
          React Food
        </h1>
      </div>
      <Button textOnly onClick={showCartModal}>
        Cart({cartItems})
      </Button>
    </header>
  );
};

export default Header;
