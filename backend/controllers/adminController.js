
import User from '../models/User.js'
import Material from '../models/Material.js'
// Get all material listings for admin
export const getAllMaterialListings = async (req, res) => {
  try {
    const materials = await Material.find()
      .populate('supplier', 'name email')
      .sort({ createdAt: -1 })

    return res.status(200).json({
      count: materials.length,
      materials
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to retrieve material listings',
      error: error.message
    })
  }
}

// Get admin dashboard statistics
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments()

    const totalSuppliers = await User.countDocuments({
      accountType: 'supplier'
    })

    const totalMaterials = await Material.countDocuments()

    return res.status(200).json({
      totalUsers,
      totalSuppliers,
      totalMaterials,
      pendingVerifications: await User.countDocuments({
  accountType: 'supplier',
  verificationStatus: 'pending'
})
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to load dashboard statistics',
      error: error.message
    })
  }
}

// Get all registered users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('name email accountType createdAt')
      .sort({ createdAt: -1 })

    return res.status(200).json({
      count: users.length,
      users
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to retrieve users',
      error: error.message
    })
  }
}
// Get all registered suppliers
export const getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await User.find({
      accountType: 'supplier'
    })
      .select('name email rating totalReviews isVerified verificationStatus createdAt')
      .sort({ createdAt: -1 })

    return res.status(200).json({
      count: suppliers.length,
      suppliers
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to retrieve suppliers',
      error: error.message
    })
  }
}
// Verify or reject a supplier
export const updateSupplierVerification = async (req, res) => {
  try {
    const { status } = req.body
    const { supplierId } = req.params

    if (!['verified', 'rejected'].includes(status)) {
      return res.status(400).json({
        message: 'Invalid verification status'
      })
    }

    const supplier = await User.findOne({
      _id: supplierId,
      accountType: 'supplier'
    })

    if (!supplier) {
      return res.status(404).json({
        message: 'Supplier not found'
      })
    }

    supplier.verificationStatus = status
    supplier.isVerified = status === 'verified'

    await supplier.save()

    return res.status(200).json({
  message: `Supplier ${status} successfully`,
  supplier: {
    _id: supplier._id,
    name: supplier.name,
    email: supplier.email,
    accountType: supplier.accountType,
    isVerified: supplier.isVerified,
    verificationStatus: supplier.verificationStatus
  }
})
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to update supplier verification',
      error: error.message
    })
  }
}
// Get admin reports
export const getAdminReports = async (req, res) => {
  try {
    const totalBuyers = await User.countDocuments({
      accountType: 'buyer'
    })

    const totalSuppliers = await User.countDocuments({
      accountType: 'supplier'
    })

    const verifiedSuppliers = await User.countDocuments({
      accountType: 'supplier',
      verificationStatus: 'verified'
    })

    const pendingSuppliers = await User.countDocuments({
      accountType: 'supplier',
      verificationStatus: 'pending'
    })

    const rejectedSuppliers = await User.countDocuments({
      accountType: 'supplier',
      verificationStatus: 'rejected'
    })

    const materialCategories = await Material.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ])

    return res.status(200).json({
      totalBuyers,
      totalSuppliers,
      verifiedSuppliers,
      pendingSuppliers,
      rejectedSuppliers,
      materialCategories
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to generate admin reports',
      error: error.message
    })
  }
}


