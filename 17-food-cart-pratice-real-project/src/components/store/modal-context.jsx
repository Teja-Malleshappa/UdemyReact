import { createContext, useState } from "react";

export const ModalContext = createContext({
  progress: "",
  showCartModal: () => {},
  hideCartModal: () => {},
  showCheckoutModal: () => {},
  hideCheckoutModal: () => {},
});

const ModalContextProvider = ({ children }) => {
  const [progress, setProgress] = useState("");

  const showCartModal = () => {
    setProgress("cart");
  };

  const hideCartModal = () => {
    setProgress("close");
  };

  const showCheckoutModal = () => {
    setProgress("checkout");
  };

  const hideCheckoutModal = () => {
    setProgress("close");
  };

  console.log(progress)
  const modalCtx = {
    progress,
    showCartModal,
    hideCartModal,
    showCheckoutModal,
    hideCheckoutModal,
  };
  return (
    <ModalContext.Provider value={modalCtx}>{children}</ModalContext.Provider>
  );
};

export default ModalContextProvider;
