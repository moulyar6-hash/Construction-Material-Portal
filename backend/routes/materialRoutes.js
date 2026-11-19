
import express from 'express'

import protect, {
  supplierOnly
} from '../middleware/authMiddleware.js'

import {
  addMaterial,
  getMyMaterials,
  getAllMaterials,
  getAllSuppliers,
  updateMaterial,
  deleteMaterial,
  updateMaterialStock
} from '../controllers/materialController.js'

// Initialize router first
const router = express.Router()

// Get all marketplace materials
router.get('/', getAllMaterials)
// Get all registered suppliers
router.get('/suppliers', getAllSuppliers)

// Add material
router.post(
  '/',
  protect,
  supplierOnly,
  addMaterial
)

// Get supplier materials
router.get(
  '/my-materials',
  protect,
  supplierOnly,
  getMyMaterials
)

// Update material
router.put(
  '/:id',
  protect,
  supplierOnly,
  updateMaterial
)

// Delete material
router.delete(
  '/:id',
  protect,
  supplierOnly,
  deleteMaterial
)

// Update stock
router.patch(
  '/:id/stock',
  protect,
  supplierOnly,
  updateMaterialStock
)

export default router
