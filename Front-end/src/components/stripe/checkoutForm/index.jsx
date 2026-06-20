import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import "./styles.css";
import { toast } from "react-toastify";
import api from "../../../services";
import { useCart } from "../../../hooks/CartContext";
import { useUser } from "../../../hooks/UsersContext";

export function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { cartProducts, clearCart } = useCart();
  const { user, token } = useUser();

  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [updatedCart, setUpdatedCart] = useState(cartProducts);

  useEffect(() => {
    console.log("👤 Usuário carregado:", user);
    console.log("🔑 Token do usuário:", token);
  }, [user, token]);

  useEffect(() => {
    setUpdatedCart(cartProducts);
  }, [cartProducts]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      console.error("❌ Stripe.js não foi carregado ainda.");
      return;
    }

    if (!user?.id) {
      console.error("❌ Erro: Usuário não autenticado.");
      toast.error("⚠️ Você precisa estar logado para finalizar a compra.");
      return;
    }

    if (updatedCart.length === 0) {
      console.warn("⚠️ Carrinho está vazio na memória. Tentando recuperar do localStorage...");
      const storedCart = localStorage.getItem("hamburguer:cartInfo");
      if (storedCart && storedCart !== "[]") {
        setUpdatedCart(JSON.parse(storedCart));
      }
      console.log("📦 Carrinho no localStorage:", storedCart);
    }

    if (updatedCart.length === 0) {
      console.error("❌ Erro: Carrinho continua vazio.");
      toast.error("⚠️ Seu carrinho está vazio!");
      return;
    }

    setIsLoading(true);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin,
      },
      redirect: "if_required",
    });

    if (error) {
      console.error("❌ Erro no pagamento:", error);
      setMessage(error.message);
      toast.error(error.message);
      setIsLoading(false);
      return;
    }

    if (paymentIntent && paymentIntent.status === "succeeded") {
      try {

        if (!user?.id) {
          toast.error("⚠️ Erro: Usuário não autenticado.");
          console.error("❌ Erro: Usuário sem ID definido.");
          return;
        }

        if (!updatedCart || updatedCart.length === 0) {
          toast.error("⚠️ Erro: O carrinho está vazio!");
          console.error("❌ Erro: Nenhum produto foi enviado.");
          return;
        }

        const payload = {
          userId: user.id,
          products: updatedCart.map((product) => ({
            id: product.id,
            quantity: product.quantity,
            price: product.price,
          })),
        };

        const response = await api.post("/createOrder", payload, {
          headers: { Authorization: `Bearer ${token}` },
          validateStatus: () => true,
        });

        console.log("📡 Resposta da API:", response);

        if (response.status === 200 || response.status === 201) {
          toast.success("🟢😍 Pedido enviado com sucesso!");

          setTimeout(() => {
            navigate(
              `/payment?payment_intent_client_secret=${paymentIntent.client_secret}`
            );
            clearCart();
          }, 1500);

        } else {
          toast.error(`😒 Erro ao enviar o pedido. Código: ${response.status}`);
          console.error("❌ Erro na API, status:", response.status, "Data:", response.data);
        }
      } catch (error) {
        console.error("❌ Erro ao enviar pedido:", error);
        toast.error("😭 Erro do sistema, tente novamente mais tarde.");
      }
    } else {
      navigate(
        `/payment?payment_intent_client_secret=${paymentIntent.client_secret}`
      );
    }


    setIsLoading(false);
  };

  return (
    <form className="formPayment" onSubmit={handleSubmit}>
      <PaymentElement />
      <button className="buttonPayment" disabled={!stripe || isLoading}>
        {isLoading ? "Processing..." : "Submit"}
      </button>
      {message && <p className="message">{message}</p>}
    </form>
  );
}

export default CheckoutForm;