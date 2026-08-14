import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  removeItem,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  updateQuantity,
} from '../store/CartSlice.jsx'

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function CartItem() {
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const totalItems = useSelector(selectCartCount)
  const totalCost = useSelector(selectCartTotal)

  const handleCheckout = () => {
    window.alert('Checkout coming soon.')
  }

  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        itemId: item.id,
        quantity: item.quantity + 1,
      }),
    )
  }

  const handleDecrement = (item) => {
    dispatch(
      updateQuantity({
        itemId: item.id,
        quantity: item.quantity - 1,
      }),
    )
  }

  const handleRemove = (itemId) => {
    dispatch(removeItem(itemId))
  }

  return (
    <section className="cart-page">
      <div className="page-intro">
        <p className="eyebrow" style={{ color: 'var(--accent-strong)' }}>
          Shopping Cart
        </p>
        <h2>Review your plant haul before checkout.</h2>
        <p>
          Adjust quantities, remove any plant type, or head back to the collection
          for more greenery.
        </p>
      </div>

      <div className="cart-summary-grid">
        <article className="summary-card">
          <span className="summary-label">Plants in Cart</span>
          <strong className="summary-value">{totalItems}</strong>
        </article>
        <article className="summary-card">
          <span className="summary-label">Plant Varieties</span>
          <strong className="summary-value">{items.length}</strong>
        </article>
        <article className="summary-card">
          <span className="summary-label">Total Cost</span>
          <strong className="summary-value">
            {currencyFormatter.format(totalCost)}
          </strong>
        </article>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <h2>Your cart is empty.</h2>
          <p>
            Add a plant from the nursery collection and it will appear here with its
            thumbnail, unit price, and quantity controls.
          </p>
          <div className="cart-actions">
            <Link className="secondary-button" to="/plants">
              Continue Shopping
            </Link>
            <button className="checkout-button" type="button" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {items.map((item) => (
              <article className="cart-card" key={item.id}>
                <img className="cart-thumb" src={item.image} alt={item.name} />

                <div className="cart-content">
                  <div className="cart-heading">
                    <div>
                      <h3 className="cart-name">{item.name}</h3>
                      <p className="cart-price">
                        Unit price: {currencyFormatter.format(item.price)}
                      </p>
                    </div>

                    <div className="line-total">
                      <span>Total</span>
                      <strong>
                        {currencyFormatter.format(item.price * item.quantity)}
                      </strong>
                    </div>
                  </div>

                  <div className="quantity-row">
                    <div className="quantity-controls" aria-label={`${item.name} quantity controls`}>
                      <button
                        className="quantity-button"
                        type="button"
                        aria-label={`Decrease ${item.name}`}
                        onClick={() => handleDecrement(item)}
                      >
                        -
                      </button>
                      <strong>{item.quantity}</strong>
                      <button
                        className="quantity-button"
                        type="button"
                        aria-label={`Increase ${item.name}`}
                        onClick={() => handleIncrement(item)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="remove-button"
                      type="button"
                      onClick={() => handleRemove(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <article className="summary-card cart-total-card">
            <span className="summary-label">Total Cart Amount</span>
            <strong className="summary-value">
              {currencyFormatter.format(totalCost)}
            </strong>
          </article>

          <div className="cart-actions">
            <Link className="secondary-button" to="/plants">
              Continue Shopping
            </Link>
            <button className="checkout-button" type="button" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default CartItem