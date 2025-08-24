import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Trash2, Calendar, Percent, User, Eye, EyeOff } from 'lucide-react'
import axios from '../lib/axios'
import toast from 'react-hot-toast'

const CouponManagement = () => {
  const [coupons, setCoupons] = useState([])
  const [loading, setLoading] = useState(false)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newCoupon, setNewCoupon] = useState({
    code: '',
    discountPercentage: '',
    expirationDate: '',
  })

  // Fetch all coupons on component mount
  useEffect(() => {
    fetchCoupons()
  }, [])

  const fetchCoupons = async () => {
    try {
      const response = await axios.get('/coupon/all')
      setCoupons(response.data)
    } catch (error) {
      console.error('Error fetching coupons:', error)
      toast.error('Failed to fetch coupons')
    }
  }



  const handleCreateCoupon = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await axios.post('/coupon/create', {
        code: newCoupon.code.toUpperCase(),
        discountPercentage: parseInt(newCoupon.discountPercentage),
        expirationDate: new Date(newCoupon.expirationDate),
      })

      setCoupons([...coupons, response.data])
      setNewCoupon({ code: '', discountPercentage: '', expirationDate: '' })
      setShowCreateForm(false)
      toast.success('Coupon created successfully!')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create coupon')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteCoupon = async (couponId) => {
    if (!window.confirm('Are you sure you want to delete this coupon?')) return

    try {
      await axios.delete(`/coupon/${couponId}`)
      setCoupons(coupons.filter(coupon => coupon._id !== couponId))
      toast.success('Coupon deleted successfully!')
    } catch (error) {
      toast.error('Failed to delete coupon')
    }
  }

  const toggleCouponStatus = async (couponId, currentStatus) => {
    try {
      const response = await axios.patch(`/coupon/${couponId}/toggle`)
      setCoupons(coupons.map(coupon => 
        coupon._id === couponId 
          ? { ...coupon, isActive: response.data.isActive }
          : coupon
      ))
      toast.success(`Coupon ${response.data.isActive ? 'activated' : 'deactivated'}!`)
    } catch (error) {
      toast.error('Failed to update coupon status')
    }
  }

  const generateRandomCode = () => {
    const code = 'SAVE' + Math.random().toString(36).substring(2, 8).toUpperCase()
    setNewCoupon({ ...newCoupon, code })
  }

  return (
    <div className='max-w-6xl mx-auto'>
      <div className='flex justify-between items-center mb-6'>
        <h2 className='text-3xl font-bold text-emerald-400'>Coupon Management</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowCreateForm(!showCreateForm)}
          className='bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg flex items-center gap-2'
        >
          <Plus size={20} />
          Create Coupon
        </motion.button>
      </div>

      {/* Create Coupon Form */}
      {showCreateForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className='bg-gray-800 rounded-lg p-6 mb-6'
        >
          <h3 className='text-xl font-semibold text-emerald-300 mb-4'>Create New Coupon</h3>
          <form onSubmit={handleCreateCoupon} className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-gray-300 mb-2'>
                Coupon Code
              </label>
              <div className='flex gap-2'>
                <input
                  type='text'
                  value={newCoupon.code}
                  onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })}
                  className='flex-1 bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white'
                  placeholder='SAVE20'
                  required
                />
                <button
                  type='button'
                  onClick={generateRandomCode}
                  className='bg-gray-600 hover:bg-gray-500 px-3 py-2 rounded-md text-sm'
                >
                  Generate
                </button>
              </div>
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-300 mb-2'>
                Discount Percentage
              </label>
              <input
                type='number'
                min='1'
                max='100'
                value={newCoupon.discountPercentage}
                onChange={(e) => setNewCoupon({ ...newCoupon, discountPercentage: e.target.value })}
                className='w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white'
                placeholder='20'
                required
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-300 mb-2'>
                Expiration Date
              </label>
              <input
                type='date'
                value={newCoupon.expirationDate}
                onChange={(e) => setNewCoupon({ ...newCoupon, expirationDate: e.target.value })}
                className='w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white'
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>



            <div className='flex gap-2'>
              <button
                type='submit'
                disabled={loading}
                className='bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white px-6 py-2 rounded-md'
              >
                {loading ? 'Creating...' : 'Create Coupon'}
              </button>
              <button
                type='button'
                onClick={() => setShowCreateForm(false)}
                className='bg-gray-600 hover:bg-gray-500 text-white px-6 py-2 rounded-md'
              >
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Coupons List */}
      <div className='bg-gray-800 rounded-lg overflow-hidden'>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead className='bg-gray-700'>
              <tr>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider'>
                  Code
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider'>
                  Discount
                </th>

                <th className='px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider'>
                  Expires
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider'>
                  Status
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider'>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-700'>
              {coupons.map((coupon) => (
                <tr key={coupon._id} className='hover:bg-gray-700'>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center'>
                      <span className='font-mono font-bold text-emerald-400'>{coupon.code}</span>
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center text-gray-300'>
                      <Percent size={16} className='mr-1' />
                      {coupon.discountPercentage}%
                    </div>
                  </td>

                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center text-gray-300'>
                      <Calendar size={16} className='mr-2' />
                      {new Date(coupon.expirationDate).toLocaleDateString()}
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        coupon.isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {coupon.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap text-sm font-medium'>
                    <div className='flex items-center gap-2'>
                      <button
                        onClick={() => toggleCouponStatus(coupon._id, coupon.isActive)}
                        className={`p-1 rounded ${
                          coupon.isActive
                            ? 'text-yellow-400 hover:text-yellow-300'
                            : 'text-green-400 hover:text-green-300'
                        }`}
                        title={coupon.isActive ? 'Deactivate' : 'Activate'}
                      >
                        {coupon.isActive ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                      <button
                        onClick={() => handleDeleteCoupon(coupon._id)}
                        className='text-red-400 hover:text-red-300 p-1 rounded'
                        title='Delete'
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {coupons.length === 0 && (
            <div className='text-center py-8 text-gray-400'>
              No coupons found. Create your first coupon!
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CouponManagement