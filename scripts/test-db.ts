import { db, testConnection } from '../src/lib/database';
import { users, systemSettings } from '../src/lib/schema';

async function testDatabase() {
  console.log('🔍 Testing database...');

  try {
    // Test database connection
    const isConnected = await testConnection();
    if (!isConnected) {
      throw new Error('Database connection failed');
    }

    // Check existing users
    console.log('\n👥 Existing users:');
    const existingUsers = await db.select().from(users);
    console.log(`Found ${existingUsers.length} users:`);
    existingUsers.forEach(user => {
      console.log(`- ${user.firstName} ${user.lastName} (${user.email}) - Role: ${user.role}`);
    });

    // Check system settings
    console.log('\n⚙️ System settings:');
    const settings = await db.select().from(systemSettings);
    console.log(`Found ${settings.length} settings:`);
    settings.forEach(setting => {
      console.log(`- ${setting.key}: ${setting.value}`);
    });

    console.log('\n✅ Database test completed successfully!');

  } catch (error) {
    console.error('❌ Database test failed:', error);
    process.exit(1);
  }
}

testDatabase();
