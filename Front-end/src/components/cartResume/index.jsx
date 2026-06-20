import { formatNumber } from "../../utils/formatMoney";
import { 
    Body, 
    Body1, 
    Body2, 
    Buttom, 
    Container, 
    Container1, 
    Hearder 
} from "./styles";
import { useCart } from '../../hooks/CartContext';
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import api from "../../services";
import { useNavigate } from "react-router-dom";

export function CartResume() {
    const { cartProducts, clearCart } = useCart();
    const [finalPrice, setFinalPrice] = useState(0);
    const [delivary] = useState(500);
    const navigate = useNavigate();

    useEffect(() => {
        const sumAllItens = cartProducts.reduce((acc, current) => {
            return current.price * current.quantity + acc;
        }, 0);

        setFinalPrice(sumAllItens);
    }, [cartProducts]);

    const submitOrder = async () => {
        const user = JSON.parse(localStorage.getItem("Usuario:userData"));

        if (!user || !user.id) {
            toast.error("🚨 Erro: usuário não encontrado. Faça login novamente.");
            return;
        }

        const products = cartProducts.map((product) => {
            return { id: product.id, quantity: product.quantity, price: product.price };
        });

        try {
            const { data } = await api.post('create-payment-intent', { products });
            clearCart()
            navigate('/checkout', {
                state: data,
            });
        } catch (err) {
            toast.error('🦄 Erro, tente novamente', {
                position: "top-left",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                err,
            });
        }
    };

    return (
        <Container1>
            <Container>
                <Hearder>Resumo do pedido</Hearder>
                <Body>
                    <Body1>
                        <p className="classp">Itens</p>
                        <p className="classp">Taxa de entrega</p>
                        <p className="total">Total</p>
                    </Body1>
                    <Body2>
                        <p className="classp">{formatNumber(finalPrice)}</p>
                        <p className="classp">{formatNumber(delivary)}</p>
                        <p className="totald">{formatNumber(finalPrice + delivary)}</p>
                    </Body2>
                </Body>
            </Container>
            <Buttom onClick={submitOrder}>Continuar</Buttom>
        </Container1>
    );
}