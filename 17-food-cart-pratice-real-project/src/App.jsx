import Header from "./components/UI/Header";
import Meals from "./components/UI/Meals";
import Cart from "./components/UI/Cart";
import CartContextProvider from "./components/store/cart-context";
import ModalContextProvider from "./components/store/modal-context";
import Checkout from "./components/UI/Checkout";

function App() {
  return (
    <ModalContextProvider>
      <CartContextProvider>
        <Header />
        <Meals />
        <Cart />
        <Checkout />
      </CartContextProvider>
    </ModalContextProvider>
  );
}

export default App;
