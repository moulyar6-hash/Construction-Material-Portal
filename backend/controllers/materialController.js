
import Material from '../models/Material.js'
import User from '../models/User.js'

// Add a new material
export const addMaterial = async (req, res) => {
  try {
    const {
      name,
      category,
      brand,
      price,
      unit,
      stock,
      location,
      description
    } = req.body

    if (
      !name ||
      !category ||
      !brand ||
      price === undefined ||
      price === '' ||
      !unit ||
      stock === undefined ||
      stock === '' ||
      !location
    ) {
      return res.status(400).json({
        message: 'Please fill in all required fields.'
      })
    }

    if (
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0 ||
      !Number.isFinite(Number(stock)) ||
      Number(stock) < 0
    ) {
      return res.status(400).json({
        message: 'Enter a valid price and stock quantity.'
      })
    }

    const material = await Material.create({
      name,
      category,
      brand,
      price: Number(price),
      unit,
      stock: Number(stock),
      location,
      description,
      supplier: req.user.id
    })

    return res.status(201).json({
      message: 'Material added successfully!',
      material
    })

  } catch (error) {
    return res.status(500).json({
      message: 'Failed to add material.',
      error: error.message
    })
  }
}

// Get materials belonging to the logged-in supplier
export const getMyMaterials = async (req, res) => {
  try {
    const materials = await Material.find({
      supplier: req.user.id
    }).sort({ createdAt: -1 })

    return res.status(200).json({
      count: materials.length,
      materials
    })

  } catch (error) {
    return res.status(500).json({
      message: 'Failed to retrieve materials.',
      error: error.message
    })
  }
}

// Get all materials for the marketplace

export const getAllMaterials = async (req, res) => {
  try {
    const materials = await Material.find()
      .populate('supplier', 'name email rating totalReviews')
      .sort({ createdAt: -1 })

    return res.status(200).json({
      count: materials.length,
      materials
    })

  } catch (error) {
    return res.status(500).json({
      message: 'Failed to retrieve marketplace materials.',
      error: error.message
    })
  }
}


// Update a supplier's own material
export const updateMaterial = async (req, res) => {
  try {
    const {
      name,
      category,
      brand,
      price,
      unit,
      stock,
      location,
      description
    } = req.body

    if (
      !name ||
      !category ||
      !brand ||
      price === undefined ||
      price === '' ||
      !unit ||
      stock === undefined ||
      stock === '' ||
      !location
    ) {
      return res.status(400).json({
        message: 'Please fill in all required fields.'
      })
    }

    if (
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0 ||
      !Number.isFinite(Number(stock)) ||
      Number(stock) < 0
    ) {
      return res.status(400).json({
        message: 'Enter a valid price and stock quantity.'
      })
    }

    const material = await Material.findOneAndUpdate(
      {
        _id: req.params.id,
        supplier: req.user.id
      },
      {
        name,
        category,
        brand,
        price: Number(price),
        unit,
        stock: Number(stock),
        location,
        description
      },
      {
        new: true,
        runValidators: true
      }
    )

    if (!material) {
      return res.status(404).json({
        message: 'Material not found or access denied.'
      })
    }

    return res.status(200).json({
      message: 'Material updated successfully!',
      material
    })

  } catch (error) {
    return res.status(500).json({
      message: 'Failed to update material.',
      error: error.message
    })
  }
}
export const deleteMaterial = async (req, res) => {
  try {
    const material = await Material.findOneAndDelete({
      _id: req.params.id,
      supplier: req.user.id
    })

    if (!material) {
      return res.status(404).json({
        message: 'Material not found or unauthorized'
      })
    }

    res.status(200).json({
      message: 'Material deleted successfully'
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}
export const updateMaterialStock = async (req, res) => {
  try {
    const { stock } = req.body

    if (stock === undefined || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
      return res.status(400).json({
        message: 'Please enter a valid stock quantity'
      })
    }

    const material = await Material.findOneAndUpdate(
      {
        _id: req.params.id,
        supplier: req.user.id
      },
      {
        stock: Number(stock)
      },
      {
        new: true,
        runValidators: true
      }
    )

    if (!material) {
      return res.status(404).json({
        message: 'Material not found or unauthorized'
      })
    }

    res.status(200).json({
      message: 'Stock updated successfully',
      material
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}
// Get all registered suppliers
export const getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await User.find({
      accountType: 'supplier'
    })
      .select(
  'name email rating totalReviews businessName contactPerson phone businessAddress city businessDescription businessLogo'
)
      .sort({ name: 1 })

    return res.status(200).json({
      count: suppliers.length,
      suppliers
    })
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to retrieve suppliers.',
      error: error.message
    })
  }
}
