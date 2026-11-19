
import express from 'express'
import protect, { adminOnly } from '../middleware/authMiddleware.js'
import {
  getDashboardStats,
  getAllUsers,
  getAllSuppliers,
  updateSupplierVerification,
  getAllMaterialListings,
  getAdminReports
} from '../controllers/adminController.js'

const router = express.Router()

router.get('/stats', protect, adminOnly, getDashboardStats)
router.get('/users', protect, adminOnly, getAllUsers)

router.get('/suppliers', protect, adminOnly, getAllSuppliers)
router.patch(
  '/suppliers/:supplierId/verification',
  protect,
  adminOnly,
  updateSupplierVerification
)
router.get(
  '/materials',
  protect,
  adminOnly,
  getAllMaterialListings
)
router.get('/reports', protect, adminOnly, getAdminReports)

export default router
