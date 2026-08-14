import { useDispatch, useSelector } from 'react-redux'
import { plantsByCategory } from '../data/plants.js'
import { addToCart, selectCartItemsMap } from '../store/CartSlice.jsx'

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

function ProductList() {
  const dispatch = useDispatch()
  const cartItems = useSelector(selectCartItemsMap)

  return (
    <section className="product-page">
      <div className="page-intro">
        <p className="eyebrow" style={{ color: 'var(--accent-strong)' }}>
          Nursery Collection
        </p>
        <h2>Choose from 18 greenhouse favorites.</h2>
        <p>
          Browse bold statement plants, pet-friendly picks, and easy-care staples.
          Add any plant to your cart and the header updates instantly.
        </p>
      </div>

      {Object.entries(plantsByCategory).map(([categoryName, category]) => (
        <section className="category-section" key={categoryName}>
          <div className="category-header">
            <div>
              <h3>{categoryName}</h3>
              <p>{category.description}</p>
            </div>
            <span className="category-count">{category.items.length} plants</span>
          </div>

          <div className="product-grid">
            {category.items.map((plant) => {
              const isAdded = Boolean(cartItems[plant.id])

              return (
                <article className="product-card" key={plant.id}>
                  <img className="product-image" src={plant.image} alt={plant.name} />
                  <div className="product-content">
                    <div className="product-meta">
                      <h4>{plant.name}</h4>
                      <span className="product-price">
                        {currencyFormatter.format(plant.price)}
                      </span>
                    </div>

                    <p>{plant.tagline}</p>

                    <button
                      className="add-button"
                      type="button"
                      disabled={isAdded}
                      onClick={() => dispatch(addToCart(plant))}
                    >
                      {isAdded ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </section>
  )
}

export default ProductList