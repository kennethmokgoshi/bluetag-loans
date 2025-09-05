import { db, testConnection } from '../src/lib/database';
import { users } from '../src/lib/schema';
import bcrypt from 'bcryptjs';

async function createTestCustomer() {
  console.log('👥 Creating test customer account...');

  try {
    // Test database connection
    const isConnected = await testConnection();
    if (!isConnected) {
      throw new Error('Database connection failed');
    }

    // Create test customer
    const customerPasswordHash = await bcrypt.hash('Customer123!', 12);
    
    const customerUser = await db.insert(users).values({
      firstName: 'John',
      lastName: 'Doe',
      email: 'customer@example.com',
      phoneNumber: '0821234567',
      idNumber: '9001015009089', // Test ID number
      dateOfBirth: '1990-01-01',
      passwordHash: customerPasswordHash,
      role: 'customer',
      isActive: true,
      isVerified: true,
    }).returning();

    console.log('✅ Test customer created successfully!');
    console.log('📧 Email: customer@example.com');
    console.log('🔑 Password: Customer123!');
    console.log('👤 Name:', customerUser[0].firstName, customerUser[0].lastName);

  } catch (error) {
    if (error.message.includes('UNIQUE constraint failed')) {
      console.log('ℹ️ Test customer already exists!');
      console.log('📧 Email: customer@example.com');
      console.log('🔑 Password: Customer123!');
    } else {
      console.error('❌ Failed to create customer:', error);
      process.exit(1);
    }
  }
}

createTestCustomer();
