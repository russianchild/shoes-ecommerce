import { motion } from 'framer-motion'
import { useCartStore } from '../stores/useCartStore'
import { Link } from 'react-router-dom'
import { MoveRight } from 'lucide-react'
import CartItem from '../components/CartItem'
import PeopleAlsoBought from '../components/PeopleAlsoBought'
import OrderSummary from '../components/OrderSummary'
import GiftCouponCard from '../components/GiftCouponCard'

const CartPage = () => {
  const { cart } = useCartStore()

  return (
    <div className='py-8 md:py-16'>
      <div className='mx-auto max-w-screen-xl px-4 2xl:px-0'>
        <div className='mt-6 sm:mt-8 md:gap-6 lg:flex lg:items-start xl:gap-8'>
          <motion.div
            className='mx-auto w-full flex-none lg:max-w-2xl xl:max-w-4xl'
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className='space-y-6'>
              {cart.length === 0 ? (
                <EmptyCartUI />
              ) : (
                cart.map((item) => <CartItem key={item._id} item={item} />)
              )}
            </div>
            {cart.length > 0 && <PeopleAlsoBought />}
          </motion.div>

          {cart.length > 0 && (
            <motion.div
              className='mx-auto mt-6 max-w-4xl flex-1 space-y-6 lg:mt-0 lg:w-full'
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <OrderSummary />
              <GiftCouponCard />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
export default CartPage

const EmptyCartUI = () => (
  <motion.div
    className='flex flex-col items-center justify-center space-y-4 py-16'
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <div className='relative'>
      <div className='w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center'>
        <svg
          className='w-12 h-12 text-gray-400'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 10-4 0v4.01'
          />
        </svg>
      </div>
    </div>
    <h3 className='text-2xl font-semibold '>Your cart is empty</h3>
    <p className='text-gray-400'>Looks like you haven&apos;t added anything to your cart yet.</p>
    <Link
      className='mt-4 rounded-md bg-emerald-600 px-6 py-2 text-white transition-colors hover:bg-emerald-700 flex items-center gap-2'
      to='/'
    >
      Start Shopping <MoveRight size={18} />
    </Link>
  </motion.div>
)