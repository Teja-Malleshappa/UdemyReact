import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const Modal = ({ children, open, className, onClose }) => {
  const dialog = useRef();
  useEffect(() => {
    const modal = dialog.current;
    if (open) {
      modal.showModal();
    }
    return () => modal.close();
  }, [open]);

  return createPortal(
    <dialog
      ref={dialog}
      onClose={onClose}
      className={`bg-[#e4ddd4] rounded-md border-none shadow-md p-4 w-[80%] max-w-[40rem] backdrop:bg-black/80 m-auto ${className}`}
    >
      {children}
    </dialog>,
    document.getElementById("modal")
  );
};

export default Modal;
