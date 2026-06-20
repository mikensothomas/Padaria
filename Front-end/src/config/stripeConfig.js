import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_51R1dHjFWGqGEGRECq3TXIbJsNS5l84tjvH4axZJQKK7Kd3OuQhlWhUbXnQNWyEIgHmAmAeQ4Xe5XvtyLAyz7jcQb006iLI1yuU");

export default stripePromise;