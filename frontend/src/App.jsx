import { useState, useEffect } from 'react'
import './App.css'
import SupplierDashboard from './SupplierDashboard'
import AdminDashboard from './AdminDashboard'
const API_BASE_URL = 'https://buildwise-backend-7oy2.onrender.com'

const materials = [
  { id: 1, name: 'OPC Cement', category: 'Cement', price: 390, unit: '50 kg bag', supplier: 'Sri Lakshmi Traders', location: 'Bengaluru', change: '-2.5%', icon: '🏗️' },
  { id: 2, name: 'TMT Steel Rods', category: 'Steel', price: 68500, unit: 'per ton', supplier: 'Metro Steel Works', location: 'Bengaluru', change: '+1.2%', icon: '🔩' },
  { id: 3, name: 'Red Bricks', category: 'Bricks', price: 9, unit: 'per piece', supplier: 'Ramesh Building Store', location: 'Mysuru', change: '-1.8%', icon: '🧱' },
  { id: 4, name: 'River Sand', category: 'Sand', price: 5200, unit: 'per load', supplier: 'Green Earth Suppliers', location: 'Bengaluru', change: '+0.8%', icon: '⛰️' },
  { id: 5, name: 'M-Sand', category: 'Sand', price: 4200, unit: 'per load', supplier: 'BuildWell Materials', location: 'Tumakuru', change: '-1.1%', icon: '🏜️' },
  { id: 6, name: '20mm Aggregate', category: 'Aggregates', price: 1800, unit: 'per ton', supplier: 'Shree Suppliers', location: 'Bengaluru', change: '+0.5%', icon: '🪨' },
]

const suppliers = [
  { name: 'Sri Lakshmi Traders', material: 'OPC Cement', location: 'Bengaluru', rating: '4.8', status: 'Verified' },
  { name: 'Metro Steel Works', material: 'TMT Steel Rods', location: 'Bengaluru', rating: '4.6', status: 'Verified' },
  { name: 'BuildWell Materials', material: 'M-Sand', location: 'Tumakuru', rating: '4.5', status: 'Verified' },
]

const formatPrice = (price) =>
  '₹' + price.toLocaleString('en-IN')
function App() {
  const [supplierInquiries, setSupplierInquiries] = useState([])
const [supplierInquiryLoading, setSupplierInquiryLoading] = useState(false)
const [supplierInquiryError, setSupplierInquiryError] = useState('')
  const [active, setActive] = useState('Dashboard')
const [search, setSearch] = useState('')
const [category, setCategory] = useState('All')
const [priceSort, setPriceSort] = useState('low')
const [materialLocation, setMaterialLocation] = useState('All')
const [priceRange, setPriceRange] = useState('All')
const [selected, setSelected] = useState([])
const [showCompare, setShowCompare] = useState(false)
const [buyerMaterials, setBuyerMaterials] = useState([])
const [buyerMaterialsLoading, setBuyerMaterialsLoading] = useState(false)
const [buyerMaterialsError, setBuyerMaterialsError] = useState('')
const [inquiryMaterial, setInquiryMaterial] = useState(null)
const [inquiryMessage, setInquiryMessage] = useState('')
const [inquiryLoading, setInquiryLoading] = useState(false)
const [myInquiries, setMyInquiries] = useState([])
const [inquiryError, setInquiryError] = useState('')

const [myMaterials, setMyMaterials] = useState([])
const [materialsLoading, setMaterialsLoading] = useState(false)
const [materialsError, setMaterialsError] = useState('')
const [supplierReviews, setSupplierReviews] = useState({})
const [reviewSupplier, setReviewSupplier] = useState(null)
const [viewReviewsSupplier, setViewReviewsSupplier] = useState(null)
const [viewSupplierProfile, setViewSupplierProfile] = useState(null)
const [reviewRating, setReviewRating] = useState(5)
const [reviewComment, setReviewComment] = useState('')
const [reviewLoading, setReviewLoading] = useState(false)
const [allSuppliers, setAllSuppliers] = useState([])
const [savedSuppliers, setSavedSuppliers] = useState(() => {
  const saved = localStorage.getItem('buildwiseSavedSuppliers')
  return saved ? JSON.parse(saved) : []
})
const [suppliersLoading, setSuppliersLoading] = useState(false)
const [suppliersError, setSuppliersError] = useState('')
const [supplierSearch, setSupplierSearch] = useState('')
const [supplierLocation, setSupplierLocation] = useState('All')

const [materialForm, setMaterialForm] = useState({
  name: '',
  category: 'Cement',
  brand: '',
  price: '',
  unit: '50 kg bag',
  stock: '',
  location: 'Bengaluru',
  description: ''
})

const [editingMaterialId, setEditingMaterialId] = useState(null)

const [businessProfile, setBusinessProfile] = useState({
  businessName: '',
  contactPerson: '',
  phone: '',
  businessAddress: '',
  city: '',
  businessDescription: ''
})

const [profileLoading, setProfileLoading] = useState(false)
const [profileSaving, setProfileSaving] = useState(false)
const [profileError, setProfileError] = useState('')
const [logoFile, setLogoFile] = useState(null)
const [logoUploading, setLogoUploading] = useState(false)
const [businessLogo, setBusinessLogo] = useState('')

const fetchBusinessProfile = async () => {
  try {
    setProfileLoading(true)
    setProfileError('')

    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      'https://buildwise-backend-7oy2.onrender.com/api/auth/profile',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Unable to load business profile')
    }

    setBusinessProfile(data.profile)
    setBusinessLogo(
  data.profile.businessLogo
    ? `https://buildwise-backend-7oy2.onrender.com/uploads/${data.profile.businessLogo}`
    : ''
)

  } catch (error) {
    setProfileError(error.message)
  } finally {
    setProfileLoading(false)
  }
}

const handleUploadBusinessLogo = async (e) => {
  e.preventDefault()

  if (!logoFile) {
    alert('Please select a logo first.')
    return
  }

  try {
    setLogoUploading(true)

    const token = localStorage.getItem('buildwiseToken')
    const formData = new FormData()

    formData.append('businessLogo', logoFile)

    const response = await fetch(
      'https://buildwise-backend-7oy2.onrender.com/api/auth/profile/logo',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Logo upload failed')
    }

    setBusinessLogo(
      `https://buildwise-backend-7oy2.onrender.com${data.logoUrl}`
    )
    setLogoFile(null)

    alert('Business logo uploaded successfully!')

  } catch (error) {
    alert(error.message)
  } finally {
    setLogoUploading(false)
  }
}


const handleSaveBusinessProfile = async (e) => {
  e.preventDefault()

  try {
    setProfileSaving(true)
    setProfileError('')

    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      'https://buildwise-backend-7oy2.onrender.com/api/auth/profile',
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(businessProfile)
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Unable to save profile')
    }

    setBusinessProfile(data.profile)
    setBusinessLogo(
  data.profile.businessLogo
    ? `https://buildwise-backend-7oy2.onrender.com/uploads/${data.profile.businessLogo}`
    : ''
)
    alert('Business profile updated successfully!')

  } catch (error) {
    setProfileError(error.message)
  } finally {
    setProfileSaving(false)
  }
}




const fetchMyMaterials = async () => {
  try {
    setMaterialsLoading(true)
    setMaterialsError('')

    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      'https://buildwise-backend-7oy2.onrender.com/api/materials/my-materials',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Unable to load products')
    }

    setMyMaterials(data.materials || [])

  } catch (error) {
    setMaterialsError(error.message)
  } finally {
    setMaterialsLoading(false)
  }
}
const fetchSupplierInquiries = async () => {
  try {
    setSupplierInquiryLoading(true)
    setSupplierInquiryError('')

    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      'https://buildwise-backend-7oy2.onrender.com/api/inquiries/supplier-inquiries',
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Unable to load buyer inquiries')
    }

    setSupplierInquiries(data.inquiries || [])
  } catch (error) {
    setSupplierInquiryError(error.message)
  } finally {
    setSupplierInquiryLoading(false)
  }
}
const handleRespondToInquiry = async (inquiryId, responseMessage) => {
  if (!responseMessage.trim()) {
    alert('Please enter a response.')
    return
  }

  try {
    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      `https://buildwise-backend-7oy2.onrender.com/api/inquiries/${inquiryId}/respond`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          response: responseMessage
        })
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to send response')
    }

    alert('Response sent successfully!')
    await fetchSupplierInquiries()
  } catch (error) {
    alert(error.message)
  }
}


const fetchMarketplaceMaterials = async () => {
  try {
    setBuyerMaterialsLoading(true)
    setBuyerMaterialsError('')
    const response = await fetch('https://buildwise-backend-7oy2.onrender.com/api/materials')
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || 'Failed to load materials')
    setBuyerMaterials(data.materials || [])
  console.log('Marketplace materials:', data.materials)
  } catch (error) {
    setBuyerMaterialsError(error.message)
  } finally {
    setBuyerMaterialsLoading(false)
  }
}
const fetchAllSuppliers = async () => {
  try {
    setSuppliersLoading(true)
    setSuppliersError('')

    const response = await fetch(
      'https://buildwise-backend-7oy2.onrender.com/api/materials/suppliers'
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to load suppliers')
    }

    setAllSuppliers(data.suppliers || [])
  } catch (error) {
    setSuppliersError(error.message)
  } finally {
    setSuppliersLoading(false)
  }
}
const handleSaveSupplier = (supplier) => {
  const alreadySaved = savedSuppliers.some(
    (item) => item._id === supplier._id
  )

  if (alreadySaved) {
    alert('Supplier is already saved!')
    return
  }

  const updatedSuppliers = [...savedSuppliers, supplier]

  setSavedSuppliers(updatedSuppliers)

  localStorage.setItem(
    'buildwiseSavedSuppliers',
    JSON.stringify(updatedSuppliers)
  )

  alert('Supplier saved successfully!')
}

const fetchBuyerInquiries = async () => {
  try {
    setInquiryError('')
    const token = localStorage.getItem('buildwiseToken')
    const response = await fetch('https://buildwise-backend-7oy2.onrender.com/api/inquiries/my-inquiries', {
      headers: { Authorization: `Bearer ${token}` }
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || 'Unable to load inquiries')
    setMyInquiries(data.inquiries || [])
  } catch (error) {
    setInquiryError(error.message)
  }
}

const handleCreateInquiry = async (e) => {
  e.preventDefault()
  if (!inquiryMaterial || !inquiryMessage.trim()) {
    setInquiryError('Please enter a message.')
    return
  }
  try {
    setInquiryLoading(true)
    setInquiryError('')
    const token = localStorage.getItem('buildwiseToken')
    const response = await fetch('https://buildwise-backend-7oy2.onrender.com/api/inquiries', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        materialId: inquiryMaterial._id,
        message: inquiryMessage.trim()
      })
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || 'Unable to send inquiry')
    alert('Inquiry sent successfully!')
    setInquiryMaterial(null)
    setInquiryMessage('')
    setActive('My Inquiries')
    await fetchBuyerInquiries()
  } catch (error) {
    setInquiryError(error.message)
  } finally {
    setInquiryLoading(false)
  }
}

const handleAddMaterial = async (e) => {
  e.preventDefault()

  try {
    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      'https://buildwise-backend-7oy2.onrender.com/api/materials',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(materialForm)
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to add material')
    }

    alert('Material added successfully!')

    setMaterialForm({
      name: '',
      category: 'Cement',
      brand: '',
      price: '',
      unit: '50 kg bag',
      stock: '',
      location: 'Bengaluru',
      description: ''
    })

  } catch (error) {
    alert(error.message)
  }
}

const handleEditMaterial = async (e) => {
  e.preventDefault()

  try {
    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      `https://buildwise-backend-7oy2.onrender.com/api/materials/${editingMaterialId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(materialForm)
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to update material')
    }

    alert('Material updated successfully!')

    setEditingMaterialId(null)

    setMaterialForm({
      name: '',
      category: 'Cement',
      brand: '',
      price: '',
      unit: '50 kg bag',
      stock: '',
      location: 'Bengaluru',
      description: ''
    })

    await fetchMyMaterials()

  } catch (error) {
    alert(error.message)
  }
}
const handleDeleteMaterial = async (id) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this material?'
  )

  if (!confirmDelete) return

  try {
    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      `https://buildwise-backend-7oy2.onrender.com/api/materials/${id}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Unable to delete material')
    }

    alert('Material deleted successfully!')
    await fetchMyMaterials()

  } catch (error) {
    alert(error.message)
  }
}
const handleUpdateStock = async (id, currentStock) => {
  const newStock = window.prompt(
    'Enter the new stock quantity:',
    currentStock
  )

  if (newStock === null) return

  if (
    newStock.trim() === '' ||
    !Number.isInteger(Number(newStock)) ||
    Number(newStock) < 0
  ) {
    alert('Please enter a valid stock quantity.')
    return
  }

  try {
    const token = localStorage.getItem('buildwiseToken')

    const response = await fetch(
      `https://buildwise-backend-7oy2.onrender.com/api/materials/${id}/stock`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          stock: Number(newStock)
        })
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to update stock')
    }

    alert('Stock updated successfully!')
    await fetchMyMaterials()

  } catch (error) {
    alert(error.message)
  }
}



  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('buildwiseUser')) || null
    } catch {
      return null
    }
  })

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return Boolean(
      localStorage.getItem('buildwiseToken') &&
      localStorage.getItem('buildwiseUser')
    )
  })

  const [authMode, setAuthMode] = useState('login')
  const [role, setRole] = useState('buyer')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Login and registration
  const handleAuthSubmit = async (e) => {
    e.preventDefault()
    setAuthError('')

    if (!email.trim() || !password.trim()) {
      setAuthError('Please enter your email and password.')
      return
    }

    if (authMode === 'register' && !fullName.trim()) {
      setAuthError('Please enter your full name.')
      return
    }

    try {
      setIsLoading(true)

      const endpoint =
        authMode === 'login' ? 'login' : 'register'

      const payload =
        authMode === 'login'
          ? { email: email.trim(), password }
          : {
              name: fullName.trim(),
              email: email.trim(),
              password,
              accountType: role
            }

      const response = await fetch(
        `${API_BASE_URL}/api/auth/${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed')
      }

      localStorage.setItem('buildwiseToken', data.token)
      localStorage.setItem('buildwiseUser', JSON.stringify(data.user))

      setUser(data.user)
      setIsLoggedIn(true)
      setActive('Dashboard')
      setPassword('')
      setFullName('')
      setAuthError('')

    } catch (error) {
      setAuthError(error.message || 'Unable to connect to server.')
    } finally {
      setIsLoading(false)
    }
  }

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('buildwiseToken')
    localStorage.removeItem('buildwiseUser')

    setUser(null)
    setIsLoggedIn(false)
    setAuthMode('login')
    setPassword('')
    setFullName('')
    setAuthError('')
    setActive('Dashboard')
  }

  // Search materials
  const filteredMaterials = buyerMaterials.filter((item) => {
  const matchesSearch =
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    (item.supplier?.name || '').toLowerCase().includes(search.toLowerCase()) ||
    item.location.toLowerCase().includes(search.toLowerCase())

  const matchesCategory =
    category === 'All' || item.category === category

  const matchesLocation =
    materialLocation === 'All' ||
    item.location === materialLocation

  const price = Number(item.price)

  const matchesPriceRange =
    priceRange === 'All' ||
    (priceRange === 'under500' && price < 500) ||
    (priceRange === '500-5000' && price >= 500 && price < 5000) ||
    (priceRange === '5000-50000' && price >= 5000 && price < 50000) ||
    (priceRange === 'above50000' && price >= 50000)

  return matchesSearch && matchesCategory && matchesLocation && matchesPriceRange
})
  const sortedMaterials = [...filteredMaterials].sort((a, b) => {
  if (priceSort === 'low') {
    return Number(a.price) - Number(b.price)
  }

  return Number(b.price) - Number(a.price)
})

const getLowestPriceForMaterial = (item) => {
  const matchingMaterials = filteredMaterials.filter(
    (other) =>
      other.name.toLowerCase() === item.name.toLowerCase() &&
      other.unit === item.unit
  )

  return Math.min(
    ...matchingMaterials.map(other => Number(other.price))
  )
}
  const toggleSelect = (id) => {
    setSelected((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    )
  }

  // Different menus for buyers and suppliers
  
const navItems = user?.accountType === 'admin'
  ? [
      { name: 'Dashboard', icon: '▦' },
      { name: 'Manage Users', icon: '♙' },
      { name: 'Manage Suppliers', icon: '▤' },
      { name: 'Material Listings', icon: '🏗️' },
      { name: 'Reports', icon: '📊' },
    ]
  : user?.accountType === 'supplier'
    ? [
        { name: 'Dashboard', icon: '▦' },
        { name: 'My Products', icon: '▤' },
        { name: 'Add Material', icon: '+' },
        { name: 'Buyer Inquiries', icon: '✉' },
        { name: 'Inventory', icon: '▣' },
        { name: 'Business Profile', icon: '♙' },
      ]
    : [
        { name: 'Dashboard', icon: '▦' },
        { name: 'Materials', icon: '▤' },
        { name: 'Price Comparison', icon: '⇄' },
        { name: 'Suppliers', icon: '♙' },
        { name: 'My Inquiries', icon: '✉' },
        { name: 'Saved Suppliers', icon: '♡' },
      ]
      // Automatically load buyer dashboard data
useEffect(() => {
  if (isLoggedIn && user?.accountType === 'buyer') {
    fetchMarketplaceMaterials()
    fetchAllSuppliers()
    fetchBuyerInquiries()
  }
}, [isLoggedIn, user?.accountType])

  // Login and registration page
  if (!isLoggedIn) {
    return (
      <div className="auth-page">
        <div className="auth-left">
          <div className="auth-brand">
            <span className="auth-brand-icon">⌂</span>
            <div>
              <h2>Build<span>Wise</span></h2>
              <small>MATERIAL MARKETPLACE</small>
            </div>
          </div>

          <div className="auth-content">
            <span className="auth-tag">
              SMARTER CONSTRUCTION PROCUREMENT
            </span>

            <h1>Build Better.<br />Spend Smarter.</h1>

            <p>
              Discover trusted suppliers, compare construction material
              prices and make smarter purchasing decisions.
            </p>

            <div className="auth-benefits">
              <div>✓ Compare prices from local suppliers</div>
              <div>✓ Discover verified material vendors</div>
              <div>✓ Make smarter procurement decisions</div>
            </div>
          </div>

          <div className="auth-left-footer">
            © 2026 BuildWise. All rights reserved.
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-card">
            <div className="auth-mobile-brand">
              <span className="auth-brand-icon">⌂</span>
              <h2>Build<span>Wise</span></h2>
            </div>

            <div className="auth-heading">
              <span className="auth-tag">
                {authMode === 'login' ? 'WELCOME BACK' : 'JOIN BUILDWISE'}
              </span>

              <h2>
                {authMode === 'login'
                  ? 'Welcome back!'
                  : 'Create your account'}
              </h2>

              <p>
                {authMode === 'login'
                  ? 'Enter your details to access your dashboard.'
                  : 'Register to get started with BuildWise.'}
              </p>
            </div>

            <form onSubmit={handleAuthSubmit}>
              {authMode === 'register' && (
                <div className="auth-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="auth-field">
                <label>Account Type</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="buyer">Contractor / Builder</option>
                  <option value="supplier">Material Supplier</option>
                </select>
              </div>

              <div className="auth-field">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label>Password</label>
                <div className="password-input">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              {authError && (
                <p className="auth-error">{authError}</p>
              )}

              <button
                className="auth-submit"
                type="submit"
                disabled={isLoading}
              >
                {isLoading
                  ? 'Please wait...'
                  : authMode === 'login'
                    ? 'Login to Dashboard →'
                    : 'Create Account →'}
              </button>
            </form>

            <div className="auth-switch">
              {authMode === 'login'
                ? "Don't have an account?"
                : 'Already have an account?'}

              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === 'login' ? 'register' : 'login')
                  setAuthError('')
                }}
              >
                {authMode === 'login' ? ' Register' : ' Login'}
              </button>
            </div>

            <div className="auth-note">
              By continuing, you agree to the BuildWise Terms of Service
              and Privacy Policy.
            </div>
          </div>
        </div>
      </div>
    )
  }

  const fetchSupplierReviews = async (supplierId) => {
    try {
      const response = await fetch(
        `https://buildwise-backend-7oy2.onrender.com/api/reviews/${supplierId}`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch reviews')
      }

      setSupplierReviews((previous) => ({
        ...previous,
        [supplierId]: data
      }))
    } catch (error) {
      console.error('Error fetching supplier reviews:', error)
    }
  }

const handleViewReviews = async (supplier) => {
  setViewReviewsSupplier(supplier)
  await fetchSupplierReviews(supplier._id)
}


  const handleSubmitReview = async () => {
    if (!reviewSupplier || !reviewComment.trim()) {
      alert('Please enter your review comment')
      return
    }

    try {
      setReviewLoading(true)

      const token = localStorage.getItem('buildwiseToken')

      const response = await fetch('https://buildwise-backend-7oy2.onrender.com/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          supplierId: reviewSupplier._id,
          rating: reviewRating,
          comment: reviewComment
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to submit review')
      }

      alert('Review submitted successfully!')

      await fetchSupplierReviews(reviewSupplier._id)

      setReviewSupplier(null)
      setReviewComment('')
      setReviewRating(5)
    } catch (error) {
      alert(error.message)
    } finally {
      setReviewLoading(false)
    }
  }
  const trustedSuppliers = [
  ...new Map(
    buyerMaterials
      .filter((item) => item.supplier?._id)
      .map((item) => [
        item.supplier._id,
        {
          ...item.supplier,
          material: item.name,
          location: item.location
        }
      ])
  ).values()
]
const supplierDetails = allSuppliers.map((supplier) => {
  const supplierMaterial = buyerMaterials.find(
    (item) => item.supplier?._id === supplier._id
  )

  return {
    ...supplier,
    material: supplierMaterial?.name || 'No materials listed',
    location: supplierMaterial?.location || 'Location not provided'
  }
})

const supplierLocations = [
  ...new Set(
    supplierDetails
      .map((supplier) => supplier.location)
      .filter((location) => location !== 'Location not provided')
  )
]

const filteredSuppliers = supplierDetails.filter((supplier) => {
  const matchesName = supplier.name
    .toLowerCase()
    .includes(supplierSearch.toLowerCase())

  const matchesLocation =
    supplierLocation === 'All' ||
    supplier.location === supplierLocation

  return matchesName && matchesLocation
})


  // Main dashboard
  return (
    <div className="app-shell">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">⌂</div>
          <div>
            <h2>Build<span>Wise</span></h2>
            <p>MATERIAL MARKETPLACE</p>
          </div>
        </div>

        <div className="menu-label">
          {user?.accountType === 'supplier' ? 'SUPPLIER MENU' : 'MAIN MENU'}
        </div>

        <nav>
          {navItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${active === item.name ? 'active' : ''}`}
              onClick={() => {
                setActive(item.name)
                setShowCompare(false)

                if (
  item.name === 'My Products' ||
  item.name === 'Inventory'
) {
  fetchMyMaterials()
}

if (item.name === 'Buyer Inquiries') {
  fetchSupplierInquiries()
}
if (item.name === 'Business Profile') {
  fetchBusinessProfile()
}
                
                if (item.name === 'Materials' || item.name === 'Price Comparison') {
                  fetchMarketplaceMaterials()
                }
                if (item.name === 'Suppliers') {
  fetchAllSuppliers()
  fetchMarketplaceMaterials()
}
                if (item.name === 'My Inquiries') {
                  fetchBuyerInquiries()
                }
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">?</div>
            <h3>Need help?</h3>
            <p>Our team is here to assist you.</p>
            <button onClick={() => setActive('Support')}>
              Contact support →
            </button>
          </div>

          <div className="profile">
            <div className="avatar">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div>
              <strong>{user?.name || 'Project User'}</strong>
              <small>
                {user?.accountType === 'admin'
  ? 'Admin Account'
  : user?.accountType === 'supplier'
    ? 'Supplier Account'
    : 'Contractor Account'}
              </small>
            </div>
            <span>•••</span>
          </div>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div className="breadcrumb">
            Pages / <strong>{active}</strong>
          </div>

          <div className="top-actions">
            <span className="location">⌖ Bengaluru, India</span>
            <button className="notification">♧</button>

            <div className="top-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>

            <button
              className="logout-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </header>

        <div className="page-content">

          {user?.accountType === 'admin' ? (
  <AdminDashboard user={user} active={active} />
) : user?.accountType === 'supplier' ? (

  active === 'Dashboard' ? (

    <SupplierDashboard user={user} />

  ) : (

    <section className="page-content">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">SUPPLIER MANAGEMENT PLATFORM</p>
          <h1>{active}</h1>
          <p className="subtitle">
            Manage your construction material business.
          </p>
        </div>
      </section>

      {active === 'Add Material' && (
  <div className="stat-card material-form-card">
    <h2>Add New Construction Material</h2>
    <p>Enter the details of the material you want to list.</p>

    <form
  className="material-form"
  onSubmit={editingMaterialId ? handleEditMaterial : handleAddMaterial}
>
      <div className="form-grid">
        <div className="auth-field">
          <label>Material Name</label>
          <input
            type="text"
            placeholder="e.g. OPC Cement"
            value={materialForm.name}
            onChange={(e) =>
              setMaterialForm({ ...materialForm, name: e.target.value })
            }
          />
        </div>

        <div className="auth-field">
          <label>Category</label>
          <select
            value={materialForm.category}
            onChange={(e) =>
              setMaterialForm({ ...materialForm, category: e.target.value })
            }
          >
            <option>Cement</option>
            <option>Steel</option>
            <option>Bricks</option>
            <option>Sand</option>
            <option>Aggregates</option>
            <option>Other</option>
          </select>
        </div>

        <div className="auth-field">
          <label>Brand</label>
          <input
            type="text"
            placeholder="Enter brand name"
            value={materialForm.brand}
            onChange={(e) =>
              setMaterialForm({ ...materialForm, brand: e.target.value })
            }
          />
        </div>

        <div className="auth-field">
          <label>Price (₹)</label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Enter price"
            value={materialForm.price}
            onChange={(e) =>
              setMaterialForm({ ...materialForm, price: e.target.value })
            }
          />
        </div>

        <div className="auth-field">
          <label>Unit</label>
          <select
            value={materialForm.unit}
            onChange={(e) =>
              setMaterialForm({ ...materialForm, unit: e.target.value })
            }
          >
            <option>50 kg bag</option>
            <option>kg</option>
            <option>ton</option>
            <option>per piece</option>
            <option>per load</option>
          </select>
        </div>

        <div className="auth-field">
          <label>Available Stock</label>
          <input
            type="number"
            min="0"
            placeholder="Enter stock quantity"
            value={materialForm.stock}
            onChange={(e) =>
              setMaterialForm({ ...materialForm, stock: e.target.value })
            }
          />
        </div>

        <div className="auth-field">
          <label>Location</label>
          <input
            type="text"
            placeholder="Enter city"
            value={materialForm.location}
            onChange={(e) =>
              setMaterialForm({ ...materialForm, location: e.target.value })
            }
          />
        </div>

        <div className="auth-field">
          <label>Description</label>
          <textarea
            placeholder="Describe the material"
            value={materialForm.description}
            onChange={(e) =>
              setMaterialForm({ ...materialForm, description: e.target.value })
            }
          />
        </div>
      </div>
      <button type="submit" className="primary-button">
  {editingMaterialId ? 'Update Material' : 'Save Material'}
</button>
    </form>
  </div>
)}
<select
  value={materialLocation}
  onChange={(e) => setMaterialLocation(e.target.value)}
>
  <option value="All">All Locations</option>

  {[...new Set(buyerMaterials.map(item => item.location))]
    .filter(Boolean)
    .sort()
    .map(location => (
      <option key={location} value={location}>
        {location}
      </option>
    ))}
</select>

{/* MY PRODUCTS SECTION */}
{active === 'My Products' && (
  <section className="stat-card">
    <h2>My Products</h2>
    <p>Manage your construction material listings.</p>

    {materialsLoading && <p>Loading your products...</p>}

    {materialsError && (
      <p className="auth-error">{materialsError}</p>
    )}

    {!materialsLoading && !materialsError && (
      myMaterials.length === 0 ? (
        <p>No products added yet.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Material</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Unit</th>
                <th>Stock</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {myMaterials.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>{item.brand}</td>
                  <td>
                    ₹{Number(item.price).toLocaleString('en-IN')}
                  </td>
                  <td>{item.unit}</td>
                  <td>{item.stock}</td>
                  <td>{item.location}</td>
                  <td>
                    <button
                      className="text-button"
                      onClick={() => {
                        setEditingMaterialId(item._id)
                        setMaterialForm({
                          name: item.name,
                          category: item.category,
                          brand: item.brand,
                          price: item.price,
                          unit: item.unit,
                          stock: item.stock,
                          location: item.location,
                          description: item.description || ''
                        })
                        setActive('Add Material')
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="text-button"
                      onClick={() => handleDeleteMaterial(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    )}
  </section>
)}

{/* INVENTORY SECTION */}
{active === 'Inventory' && (
  <section className="stat-card">
    <h2>Inventory Management</h2>
    <p>Monitor your construction material stock.</p>

    {materialsLoading ? (
      <p>Loading inventory...</p>
    ) : materialsError ? (
      <p className="auth-error">{materialsError}</p>
    ) : myMaterials.length === 0 ? (
      <p>No inventory available. Add materials first.</p>
    ) : (
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Material</th>
              <th>Price</th>
              <th>Available Stock</th>
              <th>Unit</th>
              <th>Stock Status</th>
            </tr>
          </thead>

          <tbody>
            {myMaterials.map((item) => (
              <tr key={item._id}>
                <td>{item.name}</td>
                <td>
                  ₹{Number(item.price).toLocaleString('en-IN')}
                </td>
                <td>{item.stock}</td>
                <td>{item.unit}</td>
                <td>
                  {Number(item.stock) === 0
                    ? 'Out of Stock'
                    : Number(item.stock) <= 20
                      ? 'Low Stock'
                      : 'In Stock'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
)}
<select
  value={materialLocation}
  onChange={(e) => setMaterialLocation(e.target.value)}
>
  <option value="All">All Locations</option>

  {[...new Set(buyerMaterials.map(item => item.location))]
    .filter(Boolean)
    .sort()
    .map(location => (
      <option key={location} value={location}>
        {location}
      </option>
    ))}
</select>

{/* BUSINESS PROFILE SECTION */}
{active === 'Business Profile' && (
  <section className="stat-card material-form-card">
    <h2>🏢 Business Profile</h2>
    <p>Manage your supplier business information.</p>

    <div className="business-logo-section">
      <h3>Business Logo</h3>

      {businessLogo && (
        <img
          src={businessLogo}
          alt="Business Logo"
          style={{
            width: '120px',
            height: '120px',
            objectFit: 'contain',
            borderRadius: '10px',
            border: '1px solid #ddd',
            marginBottom: '12px'
          }}
        />
      )}

      <form onSubmit={handleUploadBusinessLogo}>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(e) =>
            setLogoFile(e.target.files[0] || null)
          }
        />

        <button
          type="submit"
          className="primary-button"
          disabled={!logoFile || logoUploading}
        >
          {logoUploading ? 'Uploading...' : 'Upload Business Logo'}
        </button>
      </form>

      <small>Accepted formats: JPG, PNG and WEBP. Maximum size: 2 MB.</small>
    </div>


    {profileLoading ? (
      <p>Loading business profile...</p>
    ) : (
      <form
        className="material-form"
        onSubmit={handleSaveBusinessProfile}
      >
        <div className="form-grid">
          <div className="auth-field">
            <label>Business Name</label>
            <input
              type="text"
              value={businessProfile.businessName}
              onChange={(e) =>
                setBusinessProfile({
                  ...businessProfile,
                  businessName: e.target.value
                })
              }
              placeholder="Enter business name"
              required
            />
          </div>

          <div className="auth-field">
            <label>Contact Person</label>
            <input
              type="text"
              value={businessProfile.contactPerson}
              onChange={(e) =>
                setBusinessProfile({
                  ...businessProfile,
                  contactPerson: e.target.value
                })
              }
              placeholder="Enter contact person"
              required
            />
          </div>

          <div className="auth-field">
            <label>Phone Number</label>
            <input
              type="tel"
              value={businessProfile.phone}
              onChange={(e) =>
                setBusinessProfile({
                  ...businessProfile,
                  phone: e.target.value
                })
              }
              placeholder="Enter phone number"
              required
            />
          </div>

          <div className="auth-field">
            <label>Email Address</label>
            <input
              type="email"
              value={user?.email || ''}
              readOnly
            />
          </div>

          <div className="auth-field">
            <label>Business Address</label>
            <input
              type="text"
              value={businessProfile.businessAddress}
              onChange={(e) =>
                setBusinessProfile({
                  ...businessProfile,
                  businessAddress: e.target.value
                })
              }
              placeholder="Enter business address"
              required
            />
          </div>

          <div className="auth-field">
            <label>City</label>
            <input
              type="text"
              value={businessProfile.city}
              onChange={(e) =>
                setBusinessProfile({
                  ...businessProfile,
                  city: e.target.value
                })
              }
              placeholder="Enter city"
              required
            />
          </div>

          <div className="auth-field">
            <label>Business Description</label>
            <textarea
              value={businessProfile.businessDescription}
              onChange={(e) =>
                setBusinessProfile({
                  ...businessProfile,
                  businessDescription: e.target.value
                })
              }
              placeholder="Describe your business and materials"
              rows="4"
            />
          </div>
        </div>

        {profileError && (
          <p className="auth-error">{profileError}</p>
        )}

        <button
          type="submit"
          className="primary-button"
          disabled={profileSaving || profileLoading}
        >
          {profileSaving ? 'Saving...' : 'Save Business Profile'}
        </button>
      </form>
    )}
  </section>
)}

{/* BUYER INQUIRIES SECTION */}
{active === 'Buyer Inquiries' && (
  <section className="stat-card">
    <h2>Buyer Inquiries</h2>
    <p>View messages from buyers and respond to their requests.</p>

    {supplierInquiryLoading && (
      <p>Loading buyer inquiries...</p>
    )}

    {supplierInquiryError && (
      <p className="auth-error">{supplierInquiryError}</p>
    )}

    {!supplierInquiryLoading &&
      !supplierInquiryError &&
      (supplierInquiries.length === 0 ? (
        <p>No buyer inquiries received yet.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Buyer</th>
                <th>Material</th>
                <th>Message</th>
                <th>Status</th>
                <th>Response</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {supplierInquiries.map((item) => (
                <tr key={item._id}>
                  <td>
                    {item.buyer?.name || 'Buyer'}
                    <br />
                    {item.buyer?.email || ''}
                  </td>

                  <td>
                    {item.material?.name || 'Material'}
                    <br />
                    {item.material?.brand || ''}
                  </td>

                  <td>{item.message}</td>

                  <td>{item.status}</td>

                  <td>
                    {item.response || 'Awaiting response'}
                  </td>

                  <td>
                    {item.status === 'Pending' ? (
                      <button
                        className="primary-button"
                        onClick={() => {
                          const message = window.prompt(
                            'Enter your response to the buyer:'
                          )

                          if (message !== null) {
                            handleRespondToInquiry(
                              item._id,
                              message
                            )
                          }
                        }}
                      >
                        Respond
                      </button>
                    ) : (
                      <span>Responded ✓</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
  </section>
)}


        </section>

)) : (

<>

  {active === 'Suppliers' ? (
  <>

{viewSupplierProfile && (
  <section className="stat-card supplier-profile-details">
    <button
      className="text-button"
      onClick={() => setViewSupplierProfile(null)}
    >
      ← Back to Suppliers
    </button>

    {viewSupplierProfile.businessLogo && (
      <img
        src={`https://buildwise-backend-7oy2.onrender.com/uploads/${viewSupplierProfile.businessLogo}`}
        alt="Business Logo"
        style={{
          width: '110px',
          height: '110px',
          objectFit: 'contain'
        }}
      />
    )}

    <h2>
      {viewSupplierProfile.businessName || viewSupplierProfile.name}
    </h2>

    <p>📍 {viewSupplierProfile.businessAddress}, {viewSupplierProfile.city}</p>
    <p>👤 {viewSupplierProfile.contactPerson || viewSupplierProfile.name}</p>
    <p>📞 {viewSupplierProfile.phone || 'Not provided'}</p>
    <p>✉️ {viewSupplierProfile.email}</p>

    <h3>About Business</h3>
    <p>
      {viewSupplierProfile.businessDescription || 'No description available.'}
    </p>

    <h3>Supplier Rating</h3>
    <p>
      ★ {Number(viewSupplierProfile.rating || 0).toFixed(1)}
      ({viewSupplierProfile.totalReviews || 0} reviews)
    </p>
  </section>
)}

    

    {!viewSupplierProfile && (
      <>
        <section className="welcome-row">
          <div>
            <p className="eyebrow">SUPPLIER DIRECTORY</p>
            <h1>Trusted Suppliers</h1>
            <p className="subtitle">
              Discover and connect with construction material suppliers.
            </p>
          </div>
        </section>

        <section className="filters">
          {/* KEEP YOUR EXISTING SEARCH INPUT AND LOCATION SELECT HERE */}
        </section>
        <select
  value={priceRange}
  onChange={(e) => setPriceRange(e.target.value)}
>
  <option value="All">All Prices</option>
  <option value="under500">Under ₹500</option>
  <option value="500-5000">₹500 – ₹4,999</option>
  <option value="5000-50000">₹5,000 – ₹49,999</option>
  <option value="above50000">₹50,000 and Above</option>
</select>
        <select
  value={priceRange}
  onChange={(e) => setPriceRange(e.target.value)}
>
  <option value="All">All Prices</option>
  <option value="under500">Under ₹500</option>
  <option value="500-5000">₹500 – ₹4,999</option>
  <option value="5000-50000">₹5,000 – ₹49,999</option>
  <option value="above50000">₹50,000 and Above</option>
</select>
        <select
  value={materialLocation}
  onChange={(e) => setMaterialLocation(e.target.value)}
>
  <option value="All">All Locations</option>

  {[...new Set(buyerMaterials.map(item => item.location))]
    .filter(Boolean)
    .sort()
    .map(location => (
      <option key={location} value={location}>
        {location}
      </option>
    ))}
</select>

        {suppliersLoading && <p>Loading suppliers...</p>}

        {suppliersError && (
          <p className="auth-error">{suppliersError}</p>
        )}
        <p>Supplier count: {filteredSuppliers.length}</p>

        
{!suppliersLoading && !suppliersError && (
  <section className="supplier-panel">
    {filteredSuppliers.length === 0 ? (
      <p className="empty-state">No suppliers found.</p>
    ) : (
      filteredSuppliers.map((supplier) => (
        <div className="supplier-row" key={supplier._id}>
          <div className="supplier-avatar">
            {supplier.businessLogo ? (
              <img
                src={`https://buildwise-backend-7oy2.onrender.com/uploads/${supplier.businessLogo}`}
                alt="Business Logo"
              />
            ) : (
              supplier.name.charAt(0).toUpperCase()
            )}
          </div>

          <div className="supplier-info">
            <strong>{supplier.businessName || supplier.name}</strong>
            <small>📍 {supplier.businessAddress}, {supplier.city}</small>
            <small>👤 {supplier.contactPerson || supplier.name}</small>
            <small>📞 {supplier.phone || 'Phone not provided'}</small>
            <small>✉️ {supplier.email}</small>
            <small>{supplier.businessDescription}</small>
          </div>

          <button
            className="rating view-reviews-button"
            onClick={() => handleViewReviews(supplier)}
          >
            ★ {Number(supplier.rating || 0).toFixed(1)}
            ({supplier.totalReviews || 0} reviews) · View Reviews
          </button>

          <button
            className="contact-button"
            onClick={() => setViewSupplierProfile(supplier)}
          >
            View Profile
          </button>
          <button
  className="contact-button"
  onClick={() => handleSaveSupplier(supplier)}
>
  ♡ Save Supplier
</button>

          <a
            className="contact-button"
            href={`mailto:${supplier.email}`}
          >
            Contact
          </a>
        </div>
      ))
    )}
  </section>
)}

      </>
    )}
  </>
) : active === 'Saved Suppliers' ? (
  <>
    <section className="welcome-row">
      <div>
        <p className="eyebrow">YOUR FAVOURITES</p>
        <h1>Saved Suppliers</h1>
        <p className="subtitle">
          Manage your favourite construction material suppliers.
        </p>
      </div>
    </section>

    
{!suppliersLoading && !suppliersError && (
  <section className="supplier-panel">
    {filteredSuppliers.length === 0 ? (
      <p className="empty-state">No suppliers found.</p>
    ) : (
      filteredSuppliers.map((supplier) => (
        <div className="supplier-row" key={supplier._id}>
          <div className="supplier-avatar">
            {supplier.businessLogo ? (
              <img
                src={`https://buildwise-backend-7oy2.onrender.com/uploads/${supplier.businessLogo}`}
                alt={`${supplier.businessName || supplier.name} logo`}
              />
            ) : (
              supplier.name.charAt(0).toUpperCase()
            )}
          </div>

          <div className="supplier-info">
            <strong>{supplier.businessName || supplier.name}</strong>
            <small>
              📍 {supplier.businessAddress || supplier.location}, {supplier.city || ''}
            </small>
            <small>👤 {supplier.contactPerson || supplier.name}</small>
            <small>📞 {supplier.phone || 'Phone not provided'}</small>
            <small>✉️ {supplier.email}</small>
            {supplier.businessDescription && (
              <small>{supplier.businessDescription}</small>
            )}
          </div>

          <button
            className="rating view-reviews-button"
            onClick={() => handleViewReviews(supplier)}
          >
            ★ {supplier.rating > 0
              ? Number(supplier.rating).toFixed(1)
              : 'No reviews'}
            ({supplier.totalReviews || 0} reviews) · View Reviews
          </button>

          <button
            className="contact-button"
            onClick={() => setViewSupplierProfile(supplier)}
          >
            View Profile
          </button>

          <a
            className="contact-button"
            href={`mailto:${supplier.email}`}
          >
            Contact
          </a>
        </div>
      ))
    )}
  </section>
)}

  </> 
) : active === 'My Inquiries' ? (
  <>
    <section className="welcome-row">
      <div>
        <p className="eyebrow">BUYER COMMUNICATION</p>
        <h1>My Inquiries</h1>
        <p className="subtitle">
          Track messages sent to material suppliers.
        </p>
      </div>
    </section>

    {inquiryError && (
      <p className="auth-error">{inquiryError}</p>
    )}

    {myInquiries.length === 0 ? (
      <section className="stat-card">
        <p>No inquiries sent yet.</p>
      </section>
    ) : (
      <section className="stat-card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Material</th>
                <th>Supplier</th>
                <th>Message</th>
                <th>Response</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {myInquiries.map((inquiry) => (
                <tr key={inquiry._id}>
                  <td>{inquiry.material?.name || 'Material'}</td>
                  <td>{inquiry.supplier?.name || 'Supplier'}</td>
                  <td>{inquiry.message}</td>
                  <td>{inquiry.response || 'Awaiting response'}</td>
                  <td>{inquiry.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    )}
  </>

) : (
  <>
    {active === 'Dashboard' && (
      <>
    <section className="welcome-row">
      <div>
        <p className="eyebrow">CONSTRUCTION PROCUREMENT PLATFORM</p>
        <h1>Good morning, {user?.name || 'User'}! 👋</h1>
        <p className="subtitle">
          Find quality construction materials at the best prices.
        </p>
      </div>

      <button
        className="primary-button"
        onClick={() => {
          setActive('Materials')
          setShowCompare(false)
          fetchMarketplaceMaterials()
        }}
      >
        + Explore Materials
      </button>
    </section>

    
    <section className="hero-banner">
      <div className="hero-copy">
        <span className="hero-tag">
          SMARTER CONSTRUCTION STARTS HERE
        </span>
        <h2>Build Better.<br />Spend Smarter.</h2>
        <p>
          Compare prices from trusted local suppliers and save more
          on every project.
        </p>
        <button onClick={() => {
          setActive('Materials')
          fetchMarketplaceMaterials()
        }}>
          Explore materials →
        </button>
      </div>
      <div className="hero-art">
        <div className="hero-circle"></div>
        <div className="building">🏢</div>
        <div className="hero-stat">
          <strong>Best prices</strong>
          <span>All in one place ✓</span>
        </div>
      </div>
    </section>

    <section className="stats-grid">
      <div className="stat-card">
        <div className="stat-top">
          <span>Total Materials</span><b>▤</b>
        </div>
        <h2>{buyerMaterials.length}</h2>
        <small>Available in marketplace</small>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Registered Suppliers</span><b>♙</b>
        </div>
        <h2>{allSuppliers.length}</h2>
        <small>Available suppliers</small>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>My Inquiries</span><b>✉</b>
        </div>
        <h2>{myInquiries.length}</h2>
        <small>Buyer inquiries</small>
      </div>

      <div className="stat-card">
        <div className="stat-top">
          <span>Price Comparisons</span><b>⇄</b>
        </div>
        <h2>{selected.length}</h2>
        <small>Selected materials</small>
      </div>
    </section>
      </>
    )}

    <section className="section-heading">
      <div>
        <h2>Construction Materials</h2>
        <p>Explore and compare prices from different suppliers.</p>
      </div>
    </section>

    <section className="filters">
      <div className="search-box">
        <span>⌕</span>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search materials, suppliers or locations..."
        />
      </div>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Cement">Cement</option>
        <option value="Steel">Steel</option>
        <option value="Bricks">Bricks</option>
        <option value="Sand">Sand</option>
        <option value="Aggregates">Aggregates</option>
      </select>
      <select
  value={materialLocation}
  onChange={(e) => setMaterialLocation(e.target.value)}
>
  <option value="All">All Locations</option>
  {[...new Set(buyerMaterials.map(item => item.location))]
    .filter(Boolean)
    .sort()
    .map(location => (
      <option key={location} value={location}>
        {location}
      </option>
    ))}
</select>

      <select
        value={priceSort}
        onChange={(e) => setPriceSort(e.target.value)}
      >
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
      </select>
    </section>

    {buyerMaterialsLoading && <p>Loading materials...</p>}
    {buyerMaterialsError && (
      <p className="auth-error">{buyerMaterialsError}</p>
    )}

    

{showCompare ? (
  <section className="comparison-panel">
    <div className="comparison-heading">
      <h3>Selected Materials</h3>

      <button
        className="text-button"
        onClick={() => setShowCompare(false)}
      >
        ← Back to materials
      </button>
    </div>

    {buyerMaterials.filter((item) =>
      selected.includes(item._id)
    ).length === 0 ? (
      <p>No materials selected. Choose materials to compare.</p>
    ) : (
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Material</th>
              <th>Supplier</th>
              <th>Location</th>
              <th>Price</th>
              <th>Unit</th>
            </tr>
          </thead>

          <tbody>
            {buyerMaterials
              .filter((item) => selected.includes(item._id))
              .map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.supplier?.name || 'Supplier'}</td>
                  <td>{item.location}</td>
                  <td>{formatPrice(Number(item.price))}</td>
                  <td>{item.unit}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
) : (
  <section className="material-grid">
    {sortedMaterials.map((item) => (
      <article className="material-card" key={item._id}>
        <div className="material-top">
          <div className="material-icon">🏗️</div>
          <span className="category-pill">{item.category}</span>
          {Number(item.price) === getLowestPriceForMaterial(item) && (
            <span className="lowest-price-badge">Lowest Price</span>
          )}
        </div>

        <h3>{item.name}</h3>
        <p>{item.supplier?.name || 'Supplier'}</p>

        <div className="price-row">
          <h2>{formatPrice(Number(item.price))}</h2>
          <span>{item.unit}</span>
        </div>
        <small className="material-updated">
  Last Updated:{' '}
  {item.updatedAt
    ? new Date(item.updatedAt).toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    : 'Not available'}
</small>

        <div className="material-footer">
          <span>⌖ {item.location}</span>
          <label className="select-label">
            <input
              type="checkbox"
              checked={selected.includes(item._id)}
              onChange={() => toggleSelect(item._id)}
            />
            Compare
          </label>
        </div>

        <button
          className="contact-button"
          onClick={() => {
            setInquiryMaterial(item)
            setInquiryMessage(
              `I am interested in ${item.name}. Please share more details.`
            )
            setInquiryError('')
          }}
        >
          Send Inquiry
        </button>
      </article>
    ))}

    {!buyerMaterialsLoading && sortedMaterials.length === 0 && (
      <p className="empty-state">
        No materials found. Try another search.
      </p>
    )}
  </section>
)}

{inquiryMaterial && (
  <section className="stat-card material-form-card">
    <h2>Send Inquiry</h2>

    <p>
      Asking {inquiryMaterial.name} from{' '}
      {inquiryMaterial.supplier?.name || 'the supplier'}
    </p>

    <form onSubmit={handleCreateInquiry}>
      <div className="auth-field">
        <label>Message</label>
        <textarea
          value={inquiryMessage}
          onChange={(e) => setInquiryMessage(e.target.value)}
          placeholder="Write your inquiry..."
          required
        />
      </div>

      {inquiryError && (
        <p className="auth-error">{inquiryError}</p>
      )}

      <button
        className="primary-button"
        type="submit"
        disabled={inquiryLoading}
      >
        {inquiryLoading ? 'Sending...' : 'Submit Inquiry'}
      </button>

      <button
        className="text-button"
        type="button"
        onClick={() => {
          setInquiryMaterial(null)
          setInquiryMessage('')
          setInquiryError('')
        }}
      >
        Cancel
      </button>
    </form>
  </section>
)}


{selected.length > 0 && !showCompare && (
  <button
    className="compare-button"
    onClick={() => {
  console.log('Compare button clicked')
  setShowCompare(true)
}}
  >
    Compare Selected ({selected.length})
  </button>
)}

    {active === 'Dashboard' && (
      <>
    <section className="section-heading supplier-heading">
      <div>
        <h2>Trusted Suppliers</h2>
        <p>Connect with construction material suppliers.</p>
      </div>
      <button
        className="text-button"
        onClick={() => {
          setActive('Suppliers')
          fetchAllSuppliers()
          fetchMarketplaceMaterials()
        }}
      >
        View all →
      </button>
    </section>

    <section className="supplier-panel">
      {trustedSuppliers.map((supplier) => (
        <div className="supplier-row" key={supplier._id}>
          <div className="supplier-avatar">
            {supplier.name.charAt(0)}
          </div>
          <div className="supplier-info">
            <strong>{supplier.name}</strong>
            <small>{supplier.material} · {supplier.location}</small>
          </div>
          <span className="rating">
            ★ {supplier.rating || 0}
          </span>
          <button
            className="contact-button"
            onClick={() => setActive('Suppliers')}
          >
            View Supplier
          </button>
        </div>
      ))}
    </section>

    <footer>
      © 2026 BuildWise · Construction Material Price Comparison Portal
    </footer>
      </>
    )}
  </>
)}
</>


)}


        </div>
      </main>

      {viewReviewsSupplier && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Reviews for {viewReviewsSupplier.name}</h2>

            <button
              className="contact-button"
              onClick={() => setViewReviewsSupplier(null)}
            >
              Close
            </button>

            {supplierReviews[viewReviewsSupplier._id]?.reviews?.length > 0 ? (
              supplierReviews[viewReviewsSupplier._id].reviews.map((review) => (
                <div className="review-card" key={review._id}>
                  <strong>{review.buyer?.name || 'Buyer'}</strong>

                  <p className="rating">
                    {'★'.repeat(review.rating)}
                    {'☆'.repeat(5 - review.rating)}
                  </p>

                  <p>{review.comment || 'No comment provided.'}</p>

                  <small>
                    {new Date(review.createdAt).toLocaleDateString()}
                  </small>
                </div>
              ))
            ) : (
              <p>No reviews available for this supplier yet.</p>
            )}
          </div>
        </div>
      )}

    </div>
  )
}

export default App
