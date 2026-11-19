
import { useEffect, useState } from 'react'

function SupplierDashboard({ user }) {
  const [productCount, setProductCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('buildwiseToken')

        const response = await fetch(
          'http://localhost:5000/api/materials/my-materials',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load dashboard')
        }

        setProductCount(data.count || 0)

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
      value: '0',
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

          <h1>
            Welcome, {user?.name || 'Supplier'}! 👋
          </h1>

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
