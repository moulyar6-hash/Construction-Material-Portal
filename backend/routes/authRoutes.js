
import express from 'express'
import { registerUser, loginUser } from '../controllers/authController.js'
import upload from '../middleware/uploadMiddleware.js'
import { uploadBusinessLogo } from '../controllers/supplierProfileController.js'
import {
  getSupplierProfile,
  updateSupplierProfile
} from '../controllers/supplierProfileController.js'
import protect, { supplierOnly } from '../middleware/authMiddleware.js'

const router = express.Router()

router.post('/register', registerUser)
router.post('/login', loginUser)

// Supplier business profile
router.get('/profile', protect, supplierOnly, getSupplierProfile)
router.put('/profile', protect, supplierOnly, updateSupplierProfile)
router.post(
  '/profile/logo',
  protect,
  supplierOnly,
  upload.single('businessLogo'),
  uploadBusinessLogo
)

export default router
