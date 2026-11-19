
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'
import User from './models/User.js'

dotenv.config()

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    const email = 'admin@buildwise.com'

    // Use your own strong, private password here
    const password =  process.env.ADMIN_PASSWORD
    if (!password) {
  throw new Error('ADMIN_PASSWORD is missing from environment variables')
}

    const hashedPassword = await bcrypt.hash(password, 12)

    let admin = await User.findOne({ email })

    if (admin) {
      admin.password = hashedPassword
      admin.accountType = 'admin'
      await admin.save()

      console.log('Admin password updated successfully.')
    } else {
      await User.create({
        name: 'BuildWise Admin',
        email,
        password: hashedPassword,
        accountType: 'admin'
      })

      console.log('Admin account created successfully.')
    }
  } catch (error) {
    console.error('Admin setup failed:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

createAdmin()

