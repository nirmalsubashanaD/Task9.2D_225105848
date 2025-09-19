require('dotenv').config();   // load first

const Stripe = require('stripe');
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);



exports.handler = async function(event) {
  try {
    const body = JSON.parse(event.body || '{}');
    // Accept priceId passed from client or use env STRIPE_PRICE_ID
    const priceId = body.priceId || process.env.STRIPE_PRICE_ID;
    if (!priceId) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Missing priceId' }) };
    }

    const domain = process.env.SITE_URL || 'https://your-netlify-site.netlify.app';
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription', // 'payment' for one-time
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${domain}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${domain}/payment-cancelled`,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ url: session.url, id: session.id }),
    };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
