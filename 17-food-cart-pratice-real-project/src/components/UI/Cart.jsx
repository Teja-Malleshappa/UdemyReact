import { useContext } from "react";
import Modal from "../generic/Modal";
import { ModalContext } from "../store/modal-context";
import Button from "../generic/Button";
import CartItem from "../generic/CartItem";

const Cart = () => {
  const { progress, hideCartModal, showCheckoutModal } =
    useContext(ModalContext);

  return (
    <Modal
      open={progress === "cart"}
      onClose={progress === "cart" ? hideCartModal : null}
    >
      <section className="flex flex-col">
        <CartItem />
        <div className="flex gap-4 justify-end items-center">
          <button
            className="text-[#312c1d] hover:text-[#4c4225] text-base cursor-pointer"
            onClick={hideCartModal}
          >
            Close
          </button>
          <Button btnClass="!py-1" onClick={showCheckoutModal}>
            Checkout
          </Button>
        </div>
      </section>
    </Modal>
  );
};

export default Cart;
