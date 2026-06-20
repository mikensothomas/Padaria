import Stripe from 'stripe';
import * as Yup from 'yup';
import dotenv from 'dotenv';

dotenv.config();
const stripe = new Stripe(process.env.PAYMENT_KEY);

const calculateOrderAmount = (items) => {
  return items.reduce((acc, current) => {
    return current.price * current.quantity + acc;
  }, 0);
};

class CreatePaymentIntentController {
  static async store(req, res) {
    const schema = Yup.object().shape({
      products: Yup.array()
        .of(
          Yup.object().shape({
            id: Yup.number().required(),
            price: Yup.number().required(),
            quantity: Yup.number().required(),
          })
        )
        .required(),
    });

    try {
      schema.validateSync(req.body, { abortEarly: false });
    } catch (err) {
      return res.status(400).json({ error: err.errors });
    }

    const { products } = req.body;
    const amount = calculateOrderAmount(products);

    try {
      console.log(`💰 Criando pagamento de R$${amount / 100},00 BRL...`);

      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency: 'brl',
      });

      console.log("✅ Payment Intent Criado:", paymentIntent.id);
      console.log("📜 Client Secret:", paymentIntent.client_secret);

      return res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
      console.error("❌ Erro no pagamento:", error.message);
      return res.status(500).json({ error: error.message });
    }
  }
}

export { CreatePaymentIntentController };