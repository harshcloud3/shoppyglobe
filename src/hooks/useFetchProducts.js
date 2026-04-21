import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setProducts, setLoading, setError } from '../store/productsSlice'

// Custom hook for fetching products
const useFetchProducts = () => {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector(state => state.products)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        dispatch(setLoading(true))
        
        // Fetch products from API
        const response = await fetch('https://dummyjson.com/products')
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const data = await response.json()
        
        if (data && data.products) {
          dispatch(setProducts(data.products))
        } else {
          throw new Error('Invalid data format received')
        }
        
      } catch (err) {
        console.error('Error fetching products:', err)
        dispatch(setError(err.message || 'Failed to fetch products. Please try again later.'))
      }
    }

    if (items.length === 0) {
      fetchProducts()
    }
  }, [dispatch, items.length])

  return { products: items, loading, error }
}

export default useFetchProducts