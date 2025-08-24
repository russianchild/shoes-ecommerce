import { motion } from 'framer-motion'
import { useCartStore } from '../stores/useCartStore'
import { loadStripe } from '@stripe/stripe-js'
import axios from '../lib/axios'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_51OlnJJSJ2tpjOuRY9OeOamdZyBcbxjBEleOBJ8WKsKWlhwWjBGgvpVLbBpZP4YbQWjPCOFQWKbAXtVVb3wQVKqBN00O8VWvZzI')

const OrderSummary = () => {
  const { total, subtotal, coupon, isCouponApplied, cart } = useCartStore()

  const savings = subtotal - total
  const formattedSubtotal = subtotal.toFixed(2)
  const formattedTotal = total.toFixed(2)
  const formattedSavings = savings.toFixed(2)

  const handlePayment = async () => {
    try {
      // For demo purposes, show an alert instead of actual payment
      alert(`Demo Mode: Order total is $${formattedTotal}. In production, this would redirect to Stripe checkout.`)
      
      // Uncomment below for actual Stripe integration:
      /*
      const stripe = await stripePromise
      const res = await axios.post('/payment/create-checkout-session', {
        products: cart,
        couponCode: coupon?.code || null,
      })

      const session = res.data
      const result = await stripe.redirectToCheckout({
        sessionId: session.id,
      })

      if (result.error) {
        console.error('Error:', result.error)
      }
      */
    } catch (error) {
      console.error('Payment error:', error)
      alert('Payment processing is currently in demo mode.')
    }
  }

  return (
    <motion.div
      className='space-y-4 rounded-lg border border-gray-700 bg-gray-800 p-4 shadow-sm sm:p-6'
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <p className='text-xl font-semibold text-emerald-400'>Order summary</p>

      <div className='space-y-4'>
        <div className='space-y-2'>
          <dl className='flex items-center justify-between gap-4'>
            <dt className='text-base font-normal text-gray-300'>Original price</dt>
            <dd className='text-base font-medium text-white'>${formattedSubtotal}</dd>
          </dl>

          {savings > 0 && (
            <dl className='flex items-center justify-between gap-4'>
              <dt className='text-base font-normal text-gray-300'>Savings</dt>
              <dd className='text-base font-medium text-emerald-400'>-${formattedSavings}</dd>
            </dl>
          )}

          {coupon && isCouponApplied && (
            <dl className='flex items-center justify-between gap-4'>
              <dt className='text-base font-normal text-gray-300'>
                Coupon ({coupon.code})
              </dt>
              <dd className='text-base font-medium text-emerald-400'>
                -{coupon.discountPercentage}%
              </dd>
            </dl>
          )}
          <dl className='flex items-center justify-between gap-4 border-t border-gray-600 pt-2'>
            <dt className='text-base font-bold text-white'>Total</dt>
            <dd className='text-base font-bold text-emerald-400'>${formattedTotal}</dd>
          </dl>
        </div>

        <motion.button
          className='flex w-full items-center justify-center rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-300'
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePayment}
        >
          Proceed to Checkout
        </motion.button>

        <div className='flex items-center justify-center gap-2'>
          <span className='text-sm font-normal text-gray-400'>or</span>
          <button
            className='inline-flex items-center gap-2 text-sm font-medium text-emerald-400 underline hover:text-emerald-300 hover:no-underline'
            type='button'
          >
            Continue Shopping
            <svg
              className='h-5 w-5'
              aria-hidden='true'
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
            >
              <path
                stroke='currentColor'
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M19 12H5m14 0-4 4m4-4-4-4'
              />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  )
}
export default OrderSummary