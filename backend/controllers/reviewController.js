
import Review from '../models/Review.js'
import User from '../models/User.js'

// Buyer submits a supplier review
export const createReview = async (req, res) => {
  try {
    if (req.user.accountType !== 'buyer') {
      return res.status(403).json({
        message: 'Only buyers can submit reviews'
      })
    }

    const { supplierId, rating, comment } = req.body
    console.log('Received supplierId:', supplierId)

const allSuppliers = await User.find(
  { accountType: 'supplier' },
  '_id name accountType'
)

console.log('Registered suppliers:', allSuppliers)

    if (!supplierId || !rating) {
      return res.status(400).json({
        message: 'Supplier and rating are required'
      })
    }

    if (!Number.isInteger(Number(rating)) ||
        Number(rating) < 1 ||
        Number(rating) > 5) {
      return res.status(400).json({
        message: 'Rating must be between 1 and 5'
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

    const existingReview = await Review.findOne({
      buyer: req.user.id,
      supplier: supplierId
    })

    if (existingReview) {
      return res.status(400).json({
        message: 'You have already reviewed this supplier'
      })
    }

    await Review.create({
      buyer: req.user.id,
      supplier: supplierId,
      rating: Number(rating),
      comment: comment || ''
    })

    const reviews = await Review.find({ supplier: supplierId })

    const totalReviews = reviews.length
    const averageRating =
      reviews.reduce((sum, review) => sum + review.rating, 0) /
      totalReviews

    supplier.rating = Number(averageRating.toFixed(1))
    supplier.totalReviews = totalReviews

    await supplier.save()

    res.status(201).json({
      message: 'Review submitted successfully',
      rating: supplier.rating,
      totalReviews: supplier.totalReviews
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}
// Get reviews for a supplier
export const getSupplierReviews = async (req, res) => {
  try {
    const { supplierId } = req.params

    const supplier = await User.findOne({
      _id: supplierId,
      accountType: 'supplier'
    })

    if (!supplier) {
      return res.status(404).json({
        message: 'Supplier not found'
      })
    }

    const reviews = await Review.find({ supplier: supplierId })
      .populate('buyer', 'name')
      .sort({ createdAt: -1 })

    res.status(200).json({
      rating: supplier.rating,
      totalReviews: supplier.totalReviews,
      reviews
    })
  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}
