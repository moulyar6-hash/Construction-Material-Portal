
import Inquiry from '../models/Inquiry.js'

// Buyer sends an inquiry
export const createInquiry = async (req, res) => {
  try {
    const { materialId, message } = req.body

    if (!materialId || !message?.trim()) {
      return res.status(400).json({
        message: 'Material and inquiry message are required'
      })
    }

    const Material = (await import('../models/Material.js')).default

    const material = await Material.findById(materialId)

    if (!material) {
      return res.status(404).json({
        message: 'Material not found'
      })
    }

    if (material.supplier.toString() === req.user.id) {
      return res.status(400).json({
        message: 'You cannot inquire about your own material'
      })
    }

    const inquiry = await Inquiry.create({
      buyer: req.user.id,
      supplier: material.supplier,
      material: material._id,
      message: message.trim()
    })

    res.status(201).json({
      message: 'Inquiry sent successfully',
      inquiry
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}

// Supplier views received inquiries
export const getSupplierInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find({
      supplier: req.user.id
    })
      .populate('buyer', 'name email')
      .populate('material', 'name brand price unit')
      .sort({ createdAt: -1 })

    res.status(200).json({
      count: inquiries.length,
      inquiries
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}

// Buyer views sent inquiries
export const getBuyerInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find({
      buyer: req.user.id
    })
      .populate('supplier', 'name email')
      .populate('material', 'name brand price unit')
      .sort({ createdAt: -1 })

    res.status(200).json({
      count: inquiries.length,
      inquiries
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}

// Supplier responds to inquiry
export const respondToInquiry = async (req, res) => {
  try {
    const { response } = req.body

    if (!response?.trim()) {
      return res.status(400).json({
        message: 'Response cannot be empty'
      })
    }

    const inquiry = await Inquiry.findOneAndUpdate(
      {
        _id: req.params.id,
        supplier: req.user.id
      },
      {
        response: response.trim(),
        status: 'Responded'
      },
      {
        new: true,
        runValidators: true
      }
    )

    if (!inquiry) {
      return res.status(404).json({
        message: 'Inquiry not found or unauthorized'
      })
    }

    res.status(200).json({
      message: 'Response submitted successfully',
      inquiry
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}
