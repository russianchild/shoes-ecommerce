import { useState } from 'react'
import { motion } from 'framer-motion'
import { useCartStore } from '../stores/useCartStore'

const GiftCouponCard = () => {
  const [userInputCouponCode, setUserInputCouponCode] = useState('')
  const { coupon, isCouponApplied, applyCoupon, getMyCoupon, removeCoupon } = useCartStore()

  const handleApplyCoupon = () => {
    if (!userInputCouponCode) return
    applyCoupon(userInputCouponCode)
    setUserInputCouponCode('')
  }

  const handleRemoveCoupon = async () => {
    removeCoupon()
    await getMyCoupon()
  }

  return (
    <motion.div
      className='space-y-4 rounded-lg border border-gray-700 bg-gray-800 p-4 shadow-sm sm:p-6'
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className='space-y-4'>
        <div>
          <label htmlFor='voucher' className='mb-2 block text-sm font-medium text-gray-300'>
            Do you have a voucher or gift card?
          </label>
          <input
            type='text'
            id='voucher'
            className='block w-full rounded-lg border border-gray-600 bg-gray-700 p-2.5 text-sm text-white placeholder:text-gray-400 focus:border-emerald-500 focus:ring-emerald-500'
            placeholder='Enter code here'
            value={userInputCouponCode}
            onChange={(e) => setUserInputCouponCode(e.target.value)}
            required
          />
        </div>
        <motion.button
          type='button'
          className='flex w-full items-center justify-center rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-300'
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleApplyCoupon}
        >
          Apply Code
        </motion.button>
      </div>

      {isCouponApplied && coupon && (
        <div className='mt-4'>
          <h3 className='text-lg font-medium text-emerald-400 mb-2'>Applied Coupon</h3>
          <p className='text-sm text-gray-300 bg-gray-700 px-3 py-2 rounded-lg flex justify-between items-center'>
            <span>
              Code: <span className='font-mono font-bold'>{coupon.code}</span> -{' '}
              <span className='text-emerald-400'>{coupon.discountPercentage}% OFF</span>
            </span>
            <button
              onClick={handleRemoveCoupon}
              className='text-red-400 hover:text-red-300 text-sm font-medium'
            >
              Remove
            </button>
          </p>
        </div>
      )}
    </motion.div>
  )
}
export default GiftCouponCard