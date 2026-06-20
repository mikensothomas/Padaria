import { useLocation } from "react-router"
import { Elements } from '@stripe/react-stripe-js'
import stripePromise from "../../config/stripeConfig"
import { CheckoutForm } from "../../components/stripe/checkoutForm"

export function Checkout() {

    const location = useLocation();
    const clientSecret = location.state?.clientSecret;

    if (!clientSecret) {
        return <div>Erro, tente novamente</div>;
    }
    console.log("Client Secret recebido:", clientSecret);

    return (
        <Elements stripe={stripePromise} options={{ clientSecret }}>

            <CheckoutForm></CheckoutForm>
        </Elements>
    )
}