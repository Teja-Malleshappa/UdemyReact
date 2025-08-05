import { useContext, useState } from "react";
import Modal from "../generic/Modal";
import { ModalContext } from "../store/modal-context";
import { CartContext } from "../store/cart-context";
import { formatCurrency } from "../../utils/formatCurreny";
import Button from "../generic/Button";
import Input from "../generic/Input";

const Checkout = () => {
  const { items } = useContext(CartContext);
  const { progress, hideCheckoutModal } = useContext(ModalContext);
  const [successState, setSucessState] = useState(false);

  const totalPrice = items.reduce(
    (initialPrice, item) => initialPrice + item.quantity * item.price,
    0
  );

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const customerData = Object.fromEntries(formData.entries());

    const response = await fetch("http://localhost:3000/orders", {
      method: "POST",
      body: JSON.stringify({
        order: {
          items: items,
          customer: customerData,
        },
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      setSucessState(true);
    }

    console.log(customerData, response);
  };

  return (
    <Modal open={progress === "checkout"}>
      {successState && (
        <div className="flex flex-col">
          <h3 className="text-2xl font-semibold">Success!</h3>
          <p className="my-2 text-lg font-bold text-[#46443c]">
            Your order was submitted successfully.
          </p>
          <p className="my-2 text-lg font-bold text-[#46443c]">
            We will get back to you with more details via email within the next
            few minutes.
          </p>
        </div>
      )}
      {!successState && (
        <form className="my-2 flex flex-col" onSubmit={handleSubmit}>
          <h3 className="text-2xl font-semibold">Checkout</h3>
          <p className="my-2 text-lg font-bold text-[#46443c]">
            Total Price : {formatCurrency.format(totalPrice)}
          </p>
          <Input label="Full Name" id="name" />
          <Input label="E-Mail Address" id="email" />
          <Input label="Street" id="street" />
          <div className="flex gap-2">
            <Input label="Postal Code" id="postal-code" />
            <Input label="City" id="city" />
          </div>

          <div className="flex gap-4 justify-end items-center mt-4">
            <button
              className="text-[#312c1d] hover:text-[#4c4225] text-base cursor-pointer"
              onClick={hideCheckoutModal}
              type="button"
            >
              Close
            </button>
            <Button btnClass="!py-1">Submit Order</Button>
          </div>
        </form>
      )}
    </Modal>
  );
};

export default Checkout;
