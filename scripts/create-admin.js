#!/usr/bin/env node

/**
 * Script to create an admin user
 * Usage: node scripts/create-admin.js <email> <password> <name>
 */

const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function createAdmin() {
  const args = process.argv.slice(2)
  
  if (args.length < 2) {
    console.error('Usage: node scripts/create-admin.js <email> <password> [name]')
    process.exit(1)
  }

  const [email, password, name = 'Admin User'] = args

  try {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      console.error(`❌ User with email ${email} already exists`)
      process.exit(1)
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create admin user
    const admin = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role: 'ADMIN',
      },
    })

    console.log('✓ Admin user created successfully!')
    console.log('  Email:', admin.email)
    console.log('  Name:', admin.name)
    console.log('  Role:', admin.role)
    console.log('\nYou can now login at: http://localhost:3000/admin')

  } catch (error) {
    console.error('❌ Error creating admin user:', error.message)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

createAdmin()
