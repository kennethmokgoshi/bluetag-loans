import { db, testConnection } from '../src/lib/database';
import { systemSettings } from '../src/lib/schema';

async function addSystemSettings() {
  console.log('⚙️ Adding system settings...');

  try {
    // Test database connection
    const isConnected = await testConnection();
    if (!isConnected) {
      throw new Error('Database connection failed');
    }

    // Add basic system settings
    const settingsToAdd = [
      {
        key: 'DEFAULT_INTEREST_RATE',
        value: '0.18',
        description: 'Default annual interest rate for loans',
        category: 'loan_settings'
      },
      {
        key: 'MIN_LOAN_AMOUNT',
        value: '1000',
        description: 'Minimum loan amount in ZAR',
        category: 'loan_settings'
      },
      {
        key: 'MAX_LOAN_AMOUNT',
        value: '15000',
        description: 'Maximum loan amount in ZAR',
        category: 'loan_settings'
      },
      {
        key: 'MIN_LOAN_TERM',
        value: '1',
        description: 'Minimum loan term in months',
        category: 'loan_settings'
      },
      {
        key: 'MAX_LOAN_TERM',
        value: '3',
        description: 'Maximum loan term in months',
        category: 'loan_settings'
      },
      {
        key: 'COMPANY_NAME',
        value: 'BlueTag Loans',
        description: 'Company name',
        category: 'company_info'
      },
      {
        key: 'COMPANY_EMAIL',
        value: 'info@bluetagloans.co.za',
        description: 'Company contact email',
        category: 'company_info'
      },
      {
        key: 'COMPANY_PHONE',
        value: '065 866 9404',
        description: 'Company contact phone',
        category: 'company_info'
      }
    ];

    for (const setting of settingsToAdd) {
      await db.insert(systemSettings).values(setting);
      console.log(`✅ Added setting: ${setting.key}`);
    }

    console.log('\n✅ System settings added successfully!');

  } catch (error) {
    console.error('❌ Failed to add settings:', error);
    process.exit(1);
  }
}

addSystemSettings();
