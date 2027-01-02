
import { useEffect, useState } from 'react'

function SupplierDashboard({ user }) {
  const [productCount, setProductCount] = useState(0)
  const [inquiryCount, setInquiryCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true)
        setError('')

        const token = localStorage.getItem('buildwiseToken')

        const [productsResponse, inquiriesResponse] = await Promise.all([
          fetch('https://buildwise-backend-7oy2.onrender.com/api/materials/my-materials', {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }),
          fetch('https://buildwise-backend-7oy2.onrender.com/api/inquiries/supplier-inquiries', {
            headers: {
              Authorization: `Bearer ${token}`
            }
          })
        ])

        const productsData = await productsResponse.json()
        const inquiriesData = await inquiriesResponse.json()

        if (!productsResponse.ok) {
          throw new Error(productsData.message || 'Unable to load products')
        }

        if (!inquiriesResponse.ok) {
          throw new Error(inquiriesData.message || 'Unable to load inquiries')
        }

        const products = productsData.materials || []
        const inquiries = inquiriesData.inquiries || []

        setProductCount(products.length)
        setInquiryCount(
          inquiries.filter(item => item.status === 'Pending').length
        )

      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const stats = [
    {
      title: 'My Products',
      value: loading ? '...' : productCount,
      icon: '📦'
    },
    {
      title: 'Active Listings',
      value: loading ? '...' : productCount,
      icon: '✓'
    },
    {
      title: 'New Inquiries',
      value: loading ? '...' : inquiryCount,
      icon: '✉'
    },
    {
      title: 'Total Orders',
      value: '0',
      icon: '🛒'
    }
  ]

  return (
    <div className="page-content">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">SUPPLIER MANAGEMENT PLATFORM</p>
          <h1>Welcome, {user?.name || 'Supplier'}! 👋</h1>
          <p className="subtitle">
            Manage your construction materials and connect with buyers.
          </p>
        </div>

        <button className="primary-button">
          + Add New Material
        </button>
      </section>

      {error && (
        <p className="auth-error">{error}</p>
      )}

      <section className="stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.title}>
            <div className="stat-top">
              <span>{stat.title}</span>
              <b>{stat.icon}</b>
            </div>

            <h2>{stat.value}</h2>

            <small>
              {stat.title === 'My Products' ||
              stat.title === 'Active Listings'
                ? 'Your material listings'
                : stat.title === 'New Inquiries'
                  ? 'Pending buyer inquiries'
                  : 'Your business overview'}
            </small>
          </div>
        ))}
      </section>

      <section className="section-heading">
        <div>
          <h2>Supplier Quick Actions</h2>
          <p>Manage your marketplace activities.</p>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <h3>📦 My Products</h3>
          <p>View and manage your listed materials.</p>
        </div>

        <div className="stat-card">
          <h3>➕ Add Material</h3>
          <p>List new construction materials for buyers.</p>
        </div>

        <div className="stat-card">
          <h3>✉ Buyer Inquiries</h3>
          <p>View purchase requests from customers.</p>
        </div>

        <div className="stat-card">
          <h3>🏢 Business Profile</h3>
          <p>Manage your supplier business information.</p>
        </div>
      </section>
    </div>
  )
}

export default SupplierDashboard
