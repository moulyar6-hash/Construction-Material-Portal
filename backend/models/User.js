import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  accountType: {
    type: String,
    required: true,
    enum: ['buyer', 'supplier', 'admin']
  },
    totalReviews: {
    type: Number,
    default: 0
  },
  businessName: {
    type: String,
    trim: true,
    default: ''
  },
  contactPerson: {
    type: String,
    trim: true,
    default: ''
  },
  phone: {
    type: String,
    trim: true,
    default: ''
  },
  businessAddress: {
    type: String,
    trim: true,
    default: ''
  },
  city: {
    type: String,
    trim: true,
    default: ''
  },
  businessDescription: {
    type: String,
    trim: true,
    default: ''
  },
  businessLogo: {
  type: String,
  default: ''
},
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
    isVerified: {
    type: Boolean,
    default: false
  },
  verificationStatus: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending'
  },
  totalReviews:  {
    type: Number,
    default: 0
  }
  
}, {
  timestamps: true
})

const User = mongoose.model('User', userSchema)

export default User