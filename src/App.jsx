import { useMemo, useState } from 'react'
import './App.css'

const initialProduct = {
  name: 'Premium Wireless Headphones',
  price: '129.99',
  discount: '15',
  imageUrl:
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80',
}

const initialErrors = {
  name: '',
  price: '',
  discount: '',
}

function validateForm(form) {
  const nextErrors = { ...initialErrors }

  if (!form.name.trim()) nextErrors.name = 'Product name is required.'
  if (!form.price.trim()) nextErrors.price = 'Price is required.'
  if (!form.discount.trim()) nextErrors.discount = 'Discount is required.'

  const priceValue = Number(form.price)
  const discountValue = Number(form.discount)

  if (form.price.trim() && Number.isNaN(priceValue)) {
    nextErrors.price = 'Price must be a numeric value.'
  }

  if (form.discount.trim() && Number.isNaN(discountValue)) {
    nextErrors.discount = 'Discount must be a numeric value.'
  }

  if (form.price.trim() && !Number.isNaN(priceValue) && priceValue <= 0) {
    nextErrors.price = 'Price must be greater than 0.'
  }

  if (form.discount.trim() && !Number.isNaN(discountValue) && discountValue < 0) {
    nextErrors.discount = 'Discount cannot be negative.'
  }

  return nextErrors
}

function App() {
  const [product, setProduct] = useState(initialProduct)
  const [form, setForm] = useState(initialProduct)
  const [errors, setErrors] = useState(initialErrors)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  const numericPrice = Number(product.price)
  const numericDiscount = Number(product.discount)

  const finalPrice = useMemo(() => {
    if (Number.isNaN(numericPrice) || Number.isNaN(numericDiscount)) return null
    return Math.max(numericPrice - (numericPrice * numericDiscount) / 100, 0)
  }, [numericPrice, numericDiscount])

  function openModal() {
    setForm(product)
    setErrors(initialErrors)
    setIsModalOpen(true)
  }

  function closeModal() {
    setIsModalOpen(false)
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateForm(form)
    setErrors(nextErrors)

    const hasErrors = Object.values(nextErrors).some(Boolean)
    if (hasErrors) return

    setProduct({
      name: form.name.trim(),
      price: Number(form.price).toFixed(2),
      discount: Number(form.discount).toString(),
      imageUrl: product.imageUrl,
    })
    setImageFailed(false)
    setIsModalOpen(false)
  }

  return (
    <main className="page-shell">
      <section className="hero-copy">
        <p className="eyebrow">Product pricing dashboard</p>
        <h1>Product Discount</h1>
        <p className="lede">
          Add a product, validate pricing details, and update the card instantly without a page reload.
        </p>
      </section>

      <section className="card-panel" aria-label="Product card preview">
        <div className="product-card">
          <div className="product-image-wrap">
            {!imageFailed ? (
              <img
                className="product-image"
                src={product.imageUrl}
                alt={product.name}
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="image-fallback" aria-hidden="true">
                No image
              </div>
            )}
          </div>

          <div className="product-content">
            <div className="product-header">
              <span className="product-badge">Discount Card</span>
              <button type="button" className="primary-button" onClick={openModal}>
                Add Product
              </button>
            </div>

            <h2>{product.name}</h2>
            <div className="price-row">
              <span className="label">Price</span>
              <span className="value">${product.price}</span>
            </div>
            <div className="price-row">
              <span className="label">Discount Percentage</span>
              <span className="value">{product.discount}%</span>
            </div>
            <div className="summary-box">
              <span>Final Price</span>
              <strong>{finalPrice === null ? '--' : `$${finalPrice.toFixed(2)}`}</strong>
            </div>
          </div>
        </div>
      </section>

      {isModalOpen ? (
        <div className="modal-overlay" role="presentation" onClick={closeModal}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="discount-form-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p className="eyebrow">Update card details</p>
                <h3 id="discount-form-title">Apply Discount</h3>
              </div>
              <button type="button" className="icon-button" onClick={closeModal} aria-label="Close form">
                ×
              </button>
            </div>

            <form className="form-grid" onSubmit={handleSubmit} noValidate>
              <label>
                Product Name
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                />
                {errors.name ? <span className="error-message">{errors.name}</span> : null}
              </label>

              <label>
                Price
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  min="0"
                  step="0.01"
                />
                {errors.price ? <span className="error-message">{errors.price}</span> : null}
              </label>

              <label>
                Discount
                <input
                  type="number"
                  name="discount"
                  value={form.discount}
                  onChange={handleChange}
                  placeholder="Enter discount percentage"
                  min="0"
                  step="0.01"
                />
                {errors.discount ? <span className="error-message">{errors.discount}</span> : null}
              </label>

              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="primary-button">
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </main>
  )
}

export default App
