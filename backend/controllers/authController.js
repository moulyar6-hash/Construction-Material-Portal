import User from '../models/User.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )
}

// Register user
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, accountType } = req.body

    if (!name || !email || !password || !accountType) {
      return res.status(400).json({
        message: 'Please fill in all fields'
      })
    }

    if (!['buyer', 'supplier'].includes(accountType)) {
      return res.status(400).json({
        message: 'Invalid account type'
      })
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim()
    })

    if (existingUser) {
      return res.status(409).json({
        message: 'Email is already registered'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await User.create({
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      accountType
    })

    const token = generateToken(user._id)

    return res.status(201).json({
      message: 'Registration successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        accountType: user.accountType
      }
    })

  } catch (error) {
    return res.status(500).json({
      message: 'Registration failed',
      error: error.message
    })
  }
}

// Login user
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: 'Please enter email and password'
      })
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    })

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    const token = generateToken(user._id)

    return res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        accountType: user.accountType
      }
    })

  } catch (error) {
    return res.status(500).json({
      message: 'Login failed',
      error: error.message
    })
  }
}