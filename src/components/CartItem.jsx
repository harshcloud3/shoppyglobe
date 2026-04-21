import React from 'react'
import { useDispatch } from 'react-redux'
import PropTypes from 'prop-types'
import { removeFromCart, updateQuantity } from '../store/cartSlice'
import './CartItem.css'

const CartItem = ({ item }) => {
  const dispatch = useDispatch()

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1) {
      dispatch(updateQuantity({ id: item.id, quantity: newQuantity }))
    }
  }

  const handleRemove = () => {
    if (window.confirm(`Remove ${item.title} from cart?`)) {
      dispatch(removeFromCart(item.id))
    }
  }

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.thumbnail} alt={item.title} loading="lazy" />
      </div>
      
      <div className="cart-item-details">
        <h4>{item.title}</h4>
        <p className="item-brand">{item.brand}</p>
        <p className="item-price">${item.price}</p>
      </div>

      <div className="cart-item-quantity">
        <button 
          onClick={() => handleQuantityChange(item.quantity - 1)}
          className="quantity-btn"
          disabled={item.quantity <= 1}
        >
          -
        </button>
        <span className="quantity-value">{item.quantity}</span>
        <button 
          onClick={() => handleQuantityChange(item.quantity + 1)}
          className="quantity-btn"
        >
          +
        </button>
      </div>

      <div className="cart-item-total">
        <p>${item.totalPrice.toFixed(2)}</p>
      </div>

      <button onClick={handleRemove} className="remove-item-btn">
        🗑️
      </button>
    </div>
  )
}

CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    thumbnail: PropTypes.string.isRequired,
    brand: PropTypes.string,
    quantity: PropTypes.number.isRequired,
    totalPrice: PropTypes.number.isRequired
  }).isRequired
}

export default CartItem