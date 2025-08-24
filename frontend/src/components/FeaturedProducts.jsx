import ProductCard from './ProductCard'

const FeaturedProducts = ({ featuredProducts }) => {
  return (
    <div className='mt-16'>
      <h2 className='text-center text-5xl sm:text-6xl font-bold text-emerald-400 mb-4'>
        Featured
      </h2>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center'>
        {featuredProducts?.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  )
}
export default FeaturedProducts