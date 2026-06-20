import { useEffect, useState } from "react";
import { useStripe } from "@stripe/react-stripe-js";
import styled from "styled-components";

const PaymentStatus = styled.div`
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  text-align: center;
  width: 350px;
  position: absolute;
  top: 20%;
  left: 35%;
`;

const StatusIcon = styled.div`
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  margin: 0 auto 15px;
  background-color: ${(props) => props.color};
`;

const StatusText = styled.h2`
  font-size: 18px;
  font-weight: bold;
  color: #333;
`;

const DetailsTable = styled.div`
  margin-top: 15px;
  border-collapse: collapse;
  width: 100%;
  table {
    width: 100%;
  }
`;

const TableLabel = styled.td`
  font-weight: bold;
  text-align: left;
  padding: 5px;
`;

const TableContent = styled.td`
  text-align: left;
  padding: 5px;
  color: #555;
`;

const ButtonLink = styled.a`
  display: block;
  margin-top: 15px;
  text-decoration: none;
  padding: 10px;
  border-radius: 5px;
  font-weight: bold;
  background-color: ${(props) => props.bgColor};
  color: white;
`;

const SuccessIcon = (
  <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M15.4695 0.232963C15.8241 0.561287 15.8454 1.1149 15.5171 1.46949L6.14206 11.5945C5.97228 11.7778 5.73221 11.8799 5.48237 11.8748C5.23253 11.8698 4.99677 11.7582 4.83452 11.5681L0.459523 6.44311C0.145767 6.07557 0.18937 5.52327 0.556912 5.20951C0.924454 4.89575 1.47676 4.93936 1.79051 5.3069L5.52658 9.68343L14.233 0.280522C14.5613 -0.0740672 15.1149 -0.0953599 15.4695 0.232963Z" fill="white"/>
  </svg>
);

const STATUS_CONTENT_MAP = {
  succeeded: {
    text: "Pagamento efetuado com sucesso",
    iconColor: "#30B130",
    icon: SuccessIcon,
    buttonTex: 'Voltar para loja',
    url: "/home",
  },
  processing: {
    text: "Pagamento em processamento.",
    iconColor: "#6D6E78",
    icon: SuccessIcon,
    buttonTex: 'Voltar para loja',
    url: "/home",
  },
  requires_payment_method: {
    text: "Falha no pagamento, tente novamente.",
    iconColor: "#DF1B41",
    icon: SuccessIcon,
    buttonTex: 'Tente novamente',
    url: "/carinho",
  },
  default: {
    text: "Algo deu errado, tente novamente.",
    iconColor: "#DF1B41",
    icon: SuccessIcon,
    buttonTex: 'Tente novamente',
    url: "/carinho",
  }
};

export function CompletePayment() {
  const stripe = useStripe();
  const [status, setStatus] = useState("default");
  const [intentId, setIntentId] = useState(null);

  useEffect(() => {
    if (!stripe) {
      return;
    }

    const clientSecret = new URLSearchParams(window.location.search).get(
      "payment_intent_client_secret"
    );

    if (!clientSecret) {
      return;
    }

    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      if (!paymentIntent) {
        return;
      }
      setStatus(paymentIntent.status);
      setIntentId(paymentIntent.id);
    });
  }, [stripe]);

  return (
    <PaymentStatus>
      <StatusIcon color={STATUS_CONTENT_MAP[status].iconColor}>
        {STATUS_CONTENT_MAP[status].icon}
      </StatusIcon>
      <StatusText>{STATUS_CONTENT_MAP[status].text}</StatusText>
      {intentId && (
        <DetailsTable>
          <table>
            <tbody>
              <tr>
                <TableLabel>id</TableLabel>
                <TableContent>{intentId}</TableContent>
              </tr>
              <tr>
                <TableLabel>status</TableLabel>
                <TableContent>{status}</TableContent>
              </tr>
            </tbody>
          </table>
        </DetailsTable>
      )}
      {intentId && (
        <ButtonLink href={`https://dashboard.stripe.com/payments/${intentId}`} bgColor="#0055DE" rel="noopener noreferrer" target="_blank">
          Ver detalhes
        </ButtonLink>
      )}
      <ButtonLink href={STATUS_CONTENT_MAP[status].url} bgColor="#DF1B41">{STATUS_CONTENT_MAP[status].buttonTex}</ButtonLink>
    </PaymentStatus>
  );
}