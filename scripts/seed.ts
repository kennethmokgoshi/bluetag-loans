import { db, testConnection } from '../src/lib/database';
import { users, systemSettings } from '../src/lib/schema';
import bcrypt from 'bcryptjs';

async function seedDatabase() {
  console.log('🌱 Starting database seeding...');

  try {
    // Test database connection
    const isConnected = await testConnection();
    if (!isConnected) {
      throw new Error('Database connection failed');
    }

    // Create admin user
    console.log('👤 Creating admin user...');
    const adminPasswordHash = await bcrypt.hash('Admin123!', 12);

    const adminUser = await db.insert(users).values({
      firstName: 'System',
      lastName: 'Administrator',
      email: 'admin@bluetagloans.co.za',
      phoneNumber: '0658669404',
      idNumber: '8001015009087', // Test ID number
      dateOfBirth: '1980-01-01',
      passwordHash: adminPasswordHash,
      role: 'admin',
      isActive: true,
      isVerified: true,
    }).returning();

    console.log('✅ Admin user created:', adminUser[0].email);

    // Create loan officer user
    console.log('👨‍💼 Creating loan officer...');
    const officerPasswordHash = await bcrypt.hash('Officer123!', 12);

    const officerUser = await db.insert(users).values({
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@bluetagloans.co.za',
      phoneNumber: '0658669405',
      idNumber: '8505125009088', // Test ID number
      dateOfBirth: '1985-05-12',
      passwordHash: officerPasswordHash,
      role: 'loan_officer',
      isActive: true,
      isVerified: true,
    }).returning();

    console.log('✅ Loan officer created:', officerUser[0].email);

    // Create test customer
    console.log('👥 Creating test customer...');
    const customerPasswordHash = await bcrypt.hash('Customer123!', 12);

    const customerUser = await db.insert(users).values({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phoneNumber: '0821234567',
      idNumber: '9001015009089', // Test ID number
      dateOfBirth: '1990-01-01',
      passwordHash: customerPasswordHash,
      role: 'customer',
      isActive: true,
      isVerified: true,
    }).returning();

    console.log('✅ Test customer created:', customerUser[0].email);

    // Create system settings
    console.log('⚙️ Creating system settings...');
    
    const settings = [
      {
        key: 'default_interest_rate',
        value: '0.18',
        description: 'Default annual interest rate for loans',
        category: 'loan_settings',
      },
      {
        key: 'min_loan_amount',
        value: '1000',
        description: 'Minimum loan amount in ZAR',
        category: 'loan_settings',
      },
      {
        key: 'max_loan_amount',
        value: '15000',
        description: 'Maximum loan amount in ZAR',
        category: 'loan_settings',
      },
      {
        key: 'min_loan_term',
        value: '1',
        description: 'Minimum loan term in months',
        category: 'loan_settings',
      },
      {
        key: 'max_loan_term',
        value: '3',
        description: 'Maximum loan term in months',
        category: 'loan_settings',
      },
      {
        key: 'min_monthly_income',
        value: '3000',
        description: 'Minimum monthly income requirement',
        category: 'eligibility',
      },
      {
        key: 'max_debt_to_income_ratio',
        value: '0.4',
        description: 'Maximum debt-to-income ratio (40%)',
        category: 'eligibility',
      },
      {
        key: 'min_disposable_income',
        value: '1000',
        description: 'Minimum disposable income requirement',
        category: 'eligibility',
      },
      {
        key: 'company_name',
        value: 'BlueTag Loans',
        description: 'Company name',
        category: 'company',
      },
      {
        key: 'company_email',
        value: 'info@bluetagloans.co.za',
        description: 'Company contact email',
        category: 'company',
      },
      {
        key: 'company_phone',
        value: '065 866 9404',
        description: 'Company contact phone',
        category: 'company',
      },
      {
        key: 'company_address',
        value: 'Suite 2 Second floor, Central Court, 17 Central road, Mabopane, 0190',
        description: 'Company physical address',
        category: 'company',
      },
      {
        key: 'ncr_registration',
        value: 'NCRCP12345',
        description: 'NCR registration number',
        category: 'company',
      },
      {
        key: 'business_hours',
        value: 'Monday to Friday: 8:00 AM - 5:00 PM',
        description: 'Business operating hours',
        category: 'company',
      },
      {
        key: 'emergency_contact_hours',
        value: '24/7 for genuine emergencies',
        description: 'Emergency contact availability',
        category: 'company',
      },
    ];

    await db.insert(systemSettings).values(settings);
    console.log('✅ System settings created');

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('\n📋 Test Accounts Created:');
    console.log('┌─────────────────┬─────────────────────────────────┬─────────────┐');
    console.log('│ Role            │ Email                           │ Password    │');
    console.log('├─────────────────┼─────────────────────────────────┼─────────────┤');
    console.log('│ Admin           │ admin@bluetagloans.co.za        │ Admin123!   │');
    console.log('│ Loan Officer    │ sarah.johnson@bluetagloans.co.za│ Officer123! │');
    console.log('│ Customer        │ john.doe@example.com            │ Customer123!│');
    console.log('└─────────────────┴─────────────────────────────────┴─────────────┘');
    console.log('\n💡 You can now log in with these accounts to test the system.');

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

// Run seeding
seedDatabase()
  .then(() => {
    console.log('✅ Seeding process completed');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Seeding process failed:', error);
    process.exit(1);
  });
