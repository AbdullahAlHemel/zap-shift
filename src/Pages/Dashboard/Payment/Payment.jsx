import React from 'react'
import PaymentForm from './paymentForm';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

const Payment = () => {
    const stripePromise = loadStripe(import.meta.env.VITE_Payment_key);

  return (
    <Elements stripe={stripePromise}>
       <PaymentForm />
    </Elements>
  )
}

export default Payment