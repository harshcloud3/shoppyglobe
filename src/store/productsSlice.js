import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  searchTerm: '',
  filters: {
    category: 'all',
    minPrice: 0,
    maxPrice: 10000,
    minRating: 0,
    sortBy: 'default' // default, price_low, price_high, rating
  },
  loading: false,
  error: null
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.items = action.payload
      state.loading = false
      state.error = null
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    resetFilters: (state) => {
      state.filters = initialState.filters
      state.searchTerm = ''
    }
  }
})

// Selectors with combined filtering and sorting
export const selectAllProducts = (state) => state.products.items

export const selectFilteredAndSearchedProducts = (state) => {
  let products = [...state.products.items]
  const { searchTerm, filters } = state.products
  const { category, minPrice, maxPrice, minRating, sortBy } = filters
  
  // Apply search filter
  if (searchTerm) {
    const term = searchTerm.toLowerCase()
    products = products.filter(product => 
      product.title.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term) ||
      product.brand?.toLowerCase().includes(term) ||
      product.description?.toLowerCase().includes(term)
    )
  }
  
  // Apply category filter
  if (category !== 'all') {
    products = products.filter(product => 
      product.category.toLowerCase() === category.toLowerCase()
    )
  }
  
  // Apply price filter
  products = products.filter(product => 
    product.price >= minPrice && product.price <= maxPrice
  )
  
  // Apply rating filter
  if (minRating > 0) {
    products = products.filter(product => 
      product.rating >= minRating
    )
  }
  
  // Apply sorting
  switch(sortBy) {
    case 'price_low':
      products.sort((a, b) => a.price - b.price)
      break
    case 'price_high':
      products.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      products.sort((a, b) => b.rating - a.rating)
      break
    default:
      // default sort by id
      products.sort((a, b) => a.id - b.id)
  }
  
  return products
}

export const selectAvailableCategories = (state) => {
  const categories = new Set()
  state.products.items.forEach(product => {
    if (product.category) categories.add(product.category)
  })
  return ['all', ...Array.from(categories)]
}

export const selectProductsLoading = (state) => state.products.loading
export const selectProductsError = (state) => state.products.error
export const selectCurrentFilters = (state) => state.products.filters

export const { 
  setProducts, 
  setLoading, 
  setError, 
  setSearchTerm, 
  setFilters, 
  resetFilters 
} = productsSlice.actions

export default productsSlice.reducer