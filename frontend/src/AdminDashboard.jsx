
import { useEffect, useState } from 'react'

function AdminDashboard({ user }) {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalSuppliers: 0,
    totalMaterials: 0,
    pendingVerifications: 0
  })
  const [users, setUsers] = useState([])
const [usersLoading, setUsersLoading] = useState(true)
const [usersError, setUsersError] = useState('')
const [suppliers, setSuppliers] = useState([])
const [suppliersLoading, setSuppliersLoading] = useState(true)
const [suppliersError, setSuppliersError] = useState('')
const [materials, setMaterials] = useState([])
const [materialsLoading, setMaterialsLoading] = useState(true)
const [materialsError, setMaterialsError] = useState('')
const [reports, setReports] = useState(null)
const [reportsLoading, setReportsLoading] = useState(true)
const [reportsError, setReportsError] = useState('')
const [updatingSupplier, setUpdatingSupplier] = useState('')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const handleVerification = async (supplierId, status) => {
  try {
    setUpdatingSupplier(supplierId)

    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      `http://localhost:5000/api/admin/suppliers/${supplierId}/verification`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Verification update failed')
    }

    setSuppliers((previous) =>
      previous.map((supplier) =>
        supplier._id === supplierId
          ? data.supplier
          : supplier
      )
    )

    setStats((previous) => ({
      ...previous,
      pendingVerifications:
        status === 'verified' || status === 'rejected'
          ? Math.max(0, previous.pendingVerifications - 1)
          : previous.pendingVerifications
    }))
  } catch (error) {
    setSuppliersError(error.message)
  } finally {
    setUpdatingSupplier('')
  }
}

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('buildwiseToken')

        const response = await fetch(
          'http://localhost:5000/api/admin/stats',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to load statistics')
        }

        setStats(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
    const fetchUsers = async () => {
  try {
    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      'http://localhost:5000/api/admin/users',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to load users')
    }

    setUsers(data.users)
  } catch (error) {
    setUsersError(error.message)
  } finally {
    setUsersLoading(false)
  }
}

fetchUsers()
const fetchSuppliers = async () => {
  try {
    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      'http://localhost:5000/api/admin/suppliers',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to load suppliers')
    }

    setSuppliers(data.suppliers)
  } catch (error) {
    setSuppliersError(error.message)
  } finally {
    setSuppliersLoading(false)
  }
}

fetchSuppliers()
const fetchMaterials = async () => {
  try {
    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      'http://localhost:5000/api/admin/materials',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to load materials')
    }

    setMaterials(data.materials)
  } catch (error) {
    setMaterialsError(error.message)
  } finally {
    setMaterialsLoading(false)
  }
}

fetchMaterials()
const fetchReports = async () => {
  try {
    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      'http://localhost:5000/api/admin/reports',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to load reports')
    }

    setReports(data)
  } catch (error) {
    setReportsError(error.message)
  } finally {
    setReportsLoading(false)
  }
}

fetchReports()
  }, [])

  return (
    <div className="admin-dashboard">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">BUILDWISE ADMINISTRATION</p>
          <h1>Welcome, {user?.name || 'Admin'}! 👋</h1>
          <p className="subtitle">
            Monitor and manage the BuildWise platform.
          </p>
        </div>
      </section>

      {loading && <p>Loading dashboard statistics...</p>}

      {error && <p className="auth-error">{error}</p>}

      {!loading && !error && (
        <section className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <h2>{stats.totalUsers}</h2>
          </div>

          <div className="stat-card">
            <h3>Total Suppliers</h3>
            <h2>{stats.totalSuppliers}</h2>
          </div>

          <div className="stat-card">
            <h3>Material Listings</h3>
            <h2>{stats.totalMaterials}</h2>
          </div>

          <div className="stat-card">
            <h3>Pending Verifications</h3>
            <h2>{stats.pendingVerifications}</h2>
          </div>
        </section>
      )}
      <section className="admin-users-section">
  <h2>Manage Users</h2>
  <p className="subtitle">
    View all registered BuildWise users.
  </p>

  {usersLoading && <p>Loading users...</p>}

  {usersError && (
    <p className="auth-error">{usersError}</p>
  )}

  {!usersLoading && !usersError && (
    <div className="admin-users-table">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Account Type</th>
            <th>Registered On</th>
          </tr>
        </thead>

        <tbody>
          {users.map((item) => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.accountType}</td>
              <td>
                {new Date(item.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</section>
<section className="admin-users-section">
  <h2>Manage Suppliers</h2>
  <p className="subtitle">
    Review supplier accounts and manage verification.
  </p>

  {suppliersLoading && <p>Loading suppliers...</p>}

  {suppliersError && (
    <p className="auth-error">{suppliersError}</p>
  )}

  {!suppliersLoading && !suppliersError && (
    <div className="admin-users-table">
      <table>
        <thead>
          <tr>
            <th>Supplier</th>
            <th>Email</th>
            <th>Rating</th>
            <th>Verification</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {suppliers.map((supplier) => (
            <tr key={supplier._id}>
              <td>{supplier.name}</td>
              <td>{supplier.email}</td>
              <td>
                {supplier.rating || 0} / 5
                ({supplier.totalReviews || 0} reviews)
              </td>
              <td>
  <span className={`verification-status ${supplier.verificationStatus || 'pending'}`}>
    {supplier.verificationStatus || 'pending'}
  </span>
</td>
              <td>
                {supplier.verificationStatus !== 'verified' && (
                  <button
  className="admin-action-button admin-approve-button"
  disabled={updatingSupplier === supplier._id}
                    onClick={() =>
                      handleVerification(supplier._id, 'verified')
                    }
                  >
                    Approve
                  </button>
                )}

                {supplier.verificationStatus !== 'rejected' && (
                  <button
  className="admin-action-button admin-reject-button"
  disabled={updatingSupplier === supplier._id}
                    onClick={() => {
  const confirmed = window.confirm(
    `Are you sure you want to reject ${supplier.name}?`
  )

  if (confirmed) {
    handleVerification(supplier._id, 'rejected')
  }
}}
                  >
                    Reject
                  </button>
                )}

                {updatingSupplier === supplier._id && (
                  <span> Updating...</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</section>
<section className="admin-users-section">
  <h2>Manage Material Listings</h2>
  <p className="subtitle">
    View all materials added by registered suppliers.
  </p>

  {materialsLoading && <p>Loading materials...</p>}

  {materialsError && (
    <p className="auth-error">{materialsError}</p>
  )}

  {!materialsLoading && !materialsError && (
    <div className="admin-users-table">
      <table>
        <thead>
          <tr>
            <th>Material</th>
            <th>Category</th>
            <th>Brand</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Location</th>
            <th>Supplier</th>
          </tr>
        </thead>

        <tbody>
          {materials.map((material) => (
            <tr key={material._id}>
              <td>{material.name}</td>
              <td>{material.category}</td>
              <td>{material.brand || '-'}</td>
              <td>
                ₹{material.price} / {material.unit}
              </td>
              <td>{material.stock}</td>
              <td>{material.location}</td>
              <td>{material.supplier?.name || 'Unknown'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {materials.length === 0 && (
        <p>No material listings found.</p>
      )}
    </div>
  )}
</section>
<section className="admin-users-section">
  <h2>Admin Reports</h2>
  <p className="subtitle">
    Overview of buyers, suppliers and material categories.
  </p>

  {reportsLoading && <p>Loading reports...</p>}

  {reportsError && (
    <p className="auth-error">{reportsError}</p>
  )}

  {!reportsLoading && !reportsError && reports && (
    <>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Buyers</h3>
          <h2>{reports.totalBuyers}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Suppliers</h3>
          <h2>{reports.totalSuppliers}</h2>
        </div>

        <div className="stat-card">
          <h3>Verified Suppliers</h3>
          <h2>{reports.verifiedSuppliers}</h2>
        </div>

        <div className="stat-card">
          <h3>Pending Suppliers</h3>
          <h2>{reports.pendingSuppliers}</h2>
        </div>

        <div className="stat-card">
          <h3>Rejected Suppliers</h3>
          <h2>{reports.rejectedSuppliers}</h2>
        </div>
      </div>

      <h3>Material Category Distribution</h3>

      {reports.materialCategories.length === 0 ? (
        <p>No material categories available.</p>
      ) : (
        <div className="admin-users-table">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Number of Listings</th>
              </tr>
            </thead>
            <tbody>
              {reports.materialCategories.map((category) => (
                <tr key={category._id}>
                  <td>{category._id}</td>
                  <td>{category.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )}
</section>
    </div>
  )
}

export default AdminDashboard
