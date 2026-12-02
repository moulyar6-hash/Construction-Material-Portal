
import User from '../models/User.js'

// Upload supplier business logo
export const uploadBusinessLogo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: 'Please select a business logo.'
      })
    }

    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({
        message: 'Supplier not found'
      })
    }

    user.businessLogo = req.file.filename
    await user.save()

    return res.status(200).json({
      message: 'Business logo uploaded successfully!',
      businessLogo: user.businessLogo,
      logoUrl: `/uploads/${user.businessLogo}`
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to upload business logo',
      error: error.message
    })
  }
}


// Get supplier business profile
export const getSupplierProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password')

    if (!user) {
      return res.status(404).json({
        message: 'Supplier not found'
      })
    }

    return res.status(200).json({
      message: 'Profile fetched successfully',
      profile: {
        name: user.name,
        email: user.email,
        businessName: user.businessName || '',
        contactPerson: user.contactPerson || '',
        phone: user.phone || '',
        businessAddress: user.businessAddress || '',
        city: user.city || '',
        businessDescription: user.businessDescription || '',
businessLogo: user.businessLogo || ''
      }
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to fetch profile',
      error: error.message
    })
  }
}

// Update supplier business profile
export const updateSupplierProfile = async (req, res) => {
  try {
    const {
      businessName,
      contactPerson,
      phone,
      businessAddress,
      city,
      businessDescription
    } = req.body

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        businessName,
        contactPerson,
        phone,
        businessAddress,
        city,
        businessDescription
      },
      { new: true, runValidators: true }
    ).select('-password')

    if (!user) {
      return res.status(404).json({
        message: 'Supplier not found'
      })
    }

    return res.status(200).json({
      message: 'Business profile updated successfully',
      profile: {
        name: user.name,
        email: user.email,
        businessName: user.businessName,
        contactPerson: user.contactPerson,
        phone: user.phone,
        businessAddress: user.businessAddress,
        city: user.city,
        businessDescription: user.businessDescription
      }
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to update profile',
      error: error.message
    })
  }
}
