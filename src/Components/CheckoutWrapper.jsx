import {loadStripe} from "@stripe/stripe-js"
import {Elements} from "@stripe/react-stripe-js"
import Checkout from "../Pages/Checkout"


const stripePromise = loadStripe("pk_test_51RxOnLJT14xWQenxd1QAyuc4mdUFFlSx3No0e2Low9NOg1COykUuwhteu2gLNDjUTxknXxzSs0ySAGwKIFpVzjXI00OlPIinRj")

export default function CheckoutPageWrapper() {
  return (
    <Elements stripe={stripePromise}>
      <Checkout />
    </Elements>
  )
}