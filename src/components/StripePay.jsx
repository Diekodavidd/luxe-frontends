import React, { useCallback, useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, ExpressCheckoutElement, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';

/**
 * Stripe Payment Element for the checkout page.
 *  - Apple Pay, Google Pay and Link show up as one-tap buttons (ExpressCheckoutElement) on devices that support them.
 *  - Cards (and any other method switched on in the Stripe Dashboard) use the PaymentElement.
 * The order and PaymentIntent are only created when the customer taps Pay (deferred intent), so nothing is created
 * for people who just look at the page.
 */
const cache = {};
const stripeFor = (pk) => cache[pk] || (cache[pk] = loadStripe(pk));

const appearance = {
  theme: 'stripe',
  variables: { colorPrimary: '#915F6D', colorText: '#3d2937', colorBackground: '#fffcf8', colorDanger: '#9a3b2a', borderRadius: '14px', fontFamily: 'Jost, sans-serif', spacingUnit: '4px' },
};

function Inner({ createIntent, onPaid, onError, setBusy, register, email, name, canStart }) {
  const stripe = useStripe();
  const elements = useElements();
  const [wallets, setWallets] = useState(false);

  const run = useCallback(async () => {
    if (!stripe || !elements) return;
    setBusy(true); onError('');
    try {
      const sub = await elements.submit();                 // validates what the customer typed
      if (sub.error) throw new Error(sub.error.message);
      const made = await createIntent();                   // server: order + PaymentIntent (nothing is paid yet)
      if (made.paid) { onPaid({ order: made.order, paymentIntentId: made.paymentIntentId, status: 'succeeded' }); return; }
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        clientSecret: made.clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/checkout/confirmed?order=${encodeURIComponent(made.order.number)}&pi=${encodeURIComponent(made.paymentIntentId)}`,
          receipt_email: email,
          payment_method_data: { billing_details: { name, email } },
        },
        redirect: 'if_required',
      });
      if (error) throw new Error(error.message || 'Your payment could not be completed.');
      onPaid({ order: made.order, paymentIntentId: made.paymentIntentId, status: paymentIntent ? paymentIntent.status : 'processing' });
    } catch (e) {
      onError(e.message || 'Your payment could not be completed. Please try again.');
    } finally {
      setBusy(false);
    }
  }, [stripe, elements, createIntent, onPaid, onError, setBusy, email, name]);

  useEffect(() => { register(run); return () => register(null); }, [run, register]);

  return (
    <div>
      <ExpressCheckoutElement
        onClick={(event) => { const why = canStart ? canStart() : ''; if (why) { onError(why); return; } onError(''); event.resolve(); }}
        onConfirm={run}
        onReady={({ availablePaymentMethods }) => setWallets(!!availablePaymentMethods)}
        options={{ buttonHeight: 50, paymentMethodOrder: ['apple_pay', 'google_pay', 'link'] }}
      />
      {wallets && <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '18px 0', color: '#79636b', fontSize: 13, letterSpacing: '.14em' }}><span style={{ flex: 1, height: 1, background: '#e2d2d7' }} />OR PAY WITH CARD<span style={{ flex: 1, height: 1, background: '#e2d2d7' }} /></div>}
      <PaymentElement options={{ layout: 'tabs', fields: { billingDetails: { name: 'never', email: 'never' } } }} />
    </div>
  );
}

export default function StripePay({ publishableKey, amountCents, ...rest }) {
  return (
    <Elements key={amountCents} stripe={stripeFor(publishableKey)} options={{ mode: 'payment', amount: amountCents, currency: 'usd', appearance, fonts: [{ cssSrc: 'https://fonts.googleapis.com/css2?family=Jost:wght@400;500&display=swap' }] }}>
      <Inner {...rest} />
    </Elements>
  );
}
