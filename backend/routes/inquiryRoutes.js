
import express from 'express'

import protect, {
  supplierOnly
} from '../middleware/authMiddleware.js'

import {
  createInquiry,
  getSupplierInquiries,
  getBuyerInquiries,
  respondToInquiry
} from '../controllers/inquiryController.js'

const router = express.Router()

// Buyer sends an inquiry
router.post('/', protect, createInquiry)

// Buyer views sent inquiries
router.get('/my-inquiries', protect, getBuyerInquiries)

// Supplier views received inquiries
router.get(
  '/supplier-inquiries',
  protect,
  supplierOnly,
  getSupplierInquiries
)

// Supplier responds to an inquiry
router.patch(
  '/:id/respond',
  protect,
  supplierOnly,
  respondToInquiry
)

export default router
