import React, { useEffect, useState } from 'react'
import ProductModal from '../components/ProductModal'
import { useAuth } from '../contexts/AuthContext'
import { addProduct, deleteProduct, getProducts, updateProduct } from '../services/api'
import './Products.css'

const Products = () => {
  const { user, isManager } = useAuth()
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [filters, setFilters] = useState({
    category: 'all',
    status: 'all'
  })

  useEffect(() => {
    fetchProducts()
  }, [])

  useEffect(() => {
    filterProducts()
  }, [products, searchTerm, filters])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const data = await getProducts()
      setProducts(data)
      setFilteredProducts(data)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterProducts = () => {
    let filtered = products

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filters.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.category)
    }

    if (filters.status !== 'all') {
      filtered = filtered.filter(product => product.status === filters.status)
    }

    setFilteredProducts(filtered)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id)
        setProducts(products.filter(p => p.id !== id))
      } catch (error) {
        console.error('Error deleting product:', error)
      }
    }
  }

  const handleAddProduct = async (productData) => {
    try {
      const newProduct = await addProduct(productData)
      setProducts([newProduct, ...products])
      return true
    } catch (error) {
      console.error('Error adding product:', error)
      return false
    }
  }

  const handleUpdateProduct = async (id, productData) => {
    try {
      const updatedProduct = await updateProduct(id, productData)
      setProducts(products.map(p => 
        p.id === id ? { ...updatedProduct, id } : p
      ))
      return true
    } catch (error) {
      console.error('Error updating product:', error)
      return false
    }
  }

  const categories = [...new Set(products.map(p => p.category))]

  const getStatusBadge = (status) => {
    switch (status) {
      case 'In Stock':
        return <span className="badge badge-success">{status}</span>
      case 'Low Stock':
        return <span className="badge badge-warning">{status}</span>
      case 'Out of Stock':
        return <span className="badge badge-danger">{status}</span>
      default:
        return null
    }
  }

  const getRoleDisplay = () => {
    return user?.role === 'manager' ? 'Manager' : 'Store Keeper'
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <div>
          <h1 className="products-title">Product Inventory</h1>
          <p className="products-subtitle">
            {isManager() ? 'Manage all commodities in your inventory' : 'View commodities inventory'}
          </p>
          <div className="products-user-info">
            <span className="user-label">Logged in as:</span>
            <span className="user-role">{getRoleDisplay()}</span>
          </div>
          <div className="products-summary">
            <span className="summary-item">
              Total Products: <strong>{products.length}</strong>
            </span>
            <span className="summary-item">
              In Stock: <strong>{products.filter(p => p.status === 'In Stock').length}</strong>
            </span>
            <span className="summary-item">
              Low Stock: <strong>{products.filter(p => p.status === 'Low Stock').length}</strong>
            </span>
          </div>
        </div>

        {isManager() && (
          <button
            onClick={() => setShowModal(true)}
            className="btn btn-primary"
          >
            <svg className="btn-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Add New Product
          </button>
        )}
      </div>

      <div className="products-filters">
        <div className="search-box">
          <svg className="search-icon" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
          </svg>
          <input
            type="text"
            placeholder="Search products by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <svg className="filter-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
            </svg>
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="In Stock">In Stock</option>
            <option value="Low Stock">Low Stock</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>
      </div>

      <div className="products-table-container">
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="empty-state">
            <svg className="empty-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 6h-4V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zM10 4h4v2h-4V4zm10 16H4V8h16v12z" />
            </svg>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Status</th>
                  {isManager() && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="product-info">
                        <p className="product-name">{product.name}</p>
                        <p className="product-id">ID: #{product.id.toString().padStart(4, '0')}</p>
                      </div>
                    </td>
                    <td>
                      <span className="category-badge">{product.category}</span>
                    </td>
                    <td>
                      <p className="product-quantity">
                        {product.quantity} {product.unit}
                      </p>
                    </td>
                    <td>
                      <p className="product-price">${product.price.toFixed(2)}</p>
                    </td>
                    <td>
                      {getStatusBadge(product.status)}
                    </td>
                    {isManager() && (
                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() => {
                              setEditingProduct(product)
                              setShowModal(true)
                            }}
                            className="action-btn edit-btn"
                            title="Edit"
                          >
                            <svg viewBox="0 0 20 20" fill="currentColor">
                              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="action-btn delete-btn"
                            title="Delete"
                          >
                            <svg viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <ProductModal
          product={editingProduct}
          onClose={() => {
            setShowModal(false)
            setEditingProduct(null)
          }}
          onSave={async (productData) => {
            let success = false
            if (editingProduct) {
              success = await handleUpdateProduct(editingProduct.id, productData)
            } else {
              success = await handleAddProduct(productData)
            }
            
            if (success) {
              setShowModal(false)
              setEditingProduct(null)
            }
            return success
          }}
        />
      )}
    </div>
  )
}

export default Products