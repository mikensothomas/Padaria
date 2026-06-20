import PropTypes from "prop-types";
import { useContext, createContext, useEffect, useState } from "react";

const CartContext = createContext({});

export const CartProvider = ({ children }) => {
  const [cartProducts, setCartProducts] = useState([]);

  const updateLocalStorage = (products) => {
    localStorage.setItem("hamburguer:cartInfo", JSON.stringify(products));
  };

  const putProductsCart = (product) => {
    const cartIndex = cartProducts.findIndex((prod) => prod.id === product.id);
    let newProductInCart = [...cartProducts];

    if (cartIndex >= 0) {
      newProductInCart[cartIndex].quantity += 1;
    } else {
      newProductInCart.push({ ...product, quantity: 1 });
    }

    console.log("🛒 Novo estado do carrinho:", newProductInCart);
    setCartProducts(newProductInCart);
    updateLocalStorage(newProductInCart);
  };

  // const clearCart = () => {
  //   // setCartProducts([]);
  //   // updateLocalStorage([]);
  // };
 
  const  emptyCart = () => {
    setCartProducts([]);
    updateLocalStorage([]);
  };

  const deleteProduct = (productId) => {
    const newCart = cartProducts.filter((prd) => prd.id !== productId);
    setCartProducts(newCart)
    updateLocalStorage(newCart)
  }

  const decreaseProduct = (productsId) => {
    const cartIndex = cartProducts.findIndex((prd) => prd.id === productsId)

    if ( cartProducts[cartIndex].quantity > 1) {
      const newCart = cartProducts.map((prd) => {
        return prd.id === productsId ? {...prd, quantity: prd.quantity - 1} : prd
      })
      setCartProducts(newCart)
      updateLocalStorage(newCart)
    } else {
      deleteProduct(productsId)
    }
  }

  useEffect(() => {
    const storedCart = localStorage.getItem("hamburguer:cartInfo");
    if (storedCart && storedCart !== "[]") {
      setCartProducts(JSON.parse(storedCart));
    }
  }, []);
  

  return (
    <CartContext.Provider value={{ cartProducts, putProductsCart, decreaseProduct,  emptyCart, deleteProduct }}>
      {children}
    </CartContext.Provider>
  );
};

CartProvider.propTypes = {
    children: PropTypes.node,
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used with a CartProvider");
  return context;
};