
import mongoose from 'mongoose'

const inquirySchema = new mongoose.Schema(
  {
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    material: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Material',
      required: true
    },

    message: {
      type: String,
      required: true,
      trim: true
    },

    response: {
      type: String,
      default: ''
    },

    status: {
      type: String,
      enum: ['Pending', 'Responded'],
      default: 'Pending'
    }
  },
  {
    timestamps: true
  }
)

const Inquiry = mongoose.model('Inquiry', inquirySchema)

export default Inquiry
