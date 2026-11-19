
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Not authorized. Please log in.'
      })
    }

    const token = authHeader.split(' ')[1]

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const user = await User.findById(decoded.id).select('-password')

    if (!user) {
      return res.status(401).json({
        message: 'User account not found.'
      })
    }

    req.user = {
      id: user._id.toString(),
      accountType: user.accountType
    }

    next()

  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired authentication token.'
    })
  }
}

export const supplierOnly = (req, res, next) => {
  if (req.user?.accountType !== 'supplier') {
    return res.status(403).json({
      message: 'Access denied. Supplier account required.'
    })
  }

  next()
}
export const adminOnly = (req, res, next) => {
  if (req.user?.accountType !== 'admin') {
    return res.status(403).json({
      message: 'Access denied. Admin account required.'
    })
  }

  next()
}

export default protect
