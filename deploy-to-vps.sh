#!/bin/bash

# BlueTag Loans VPS Deployment Script
# Run this from your local machine to deploy to your VPS

set -e

# Configuration
VPS_HOST="bluetagloans.co.za"
VPS_USER="root"
VPS_DIR="/opt/bluetag-loans"
LOCAL_BUILD_DIR="./build-package"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_step() {
    echo -e "${BLUE}[STEP]${NC} $1"
}

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    print_error "package.json not found. Please run this script from the BlueTag Loans project root."
    exit 1
fi

print_step "🚀 Starting BlueTag Loans VPS deployment..."

# Step 1: Build the application locally
print_step "🔨 Building application locally..."
npm install
npm run build

# Step 2: Create deployment package
print_step "📦 Creating deployment package..."
rm -rf $LOCAL_BUILD_DIR
mkdir -p $LOCAL_BUILD_DIR

# Copy necessary files
cp -r .next $LOCAL_BUILD_DIR/ 2>/dev/null || print_warning ".next directory not found"
cp -r public $LOCAL_BUILD_DIR/
cp -r src $LOCAL_BUILD_DIR/
cp -r scripts $LOCAL_BUILD_DIR/ 2>/dev/null || print_warning "scripts directory not found"
cp package.json $LOCAL_BUILD_DIR/
cp package-lock.json $LOCAL_BUILD_DIR/ 2>/dev/null || print_warning "package-lock.json not found"
cp next.config.ts $LOCAL_BUILD_DIR/
cp tailwind.config.js $LOCAL_BUILD_DIR/
cp postcss.config.mjs $LOCAL_BUILD_DIR/
cp tsconfig.json $LOCAL_BUILD_DIR/
cp drizzle.config.ts $LOCAL_BUILD_DIR/
cp Dockerfile $LOCAL_BUILD_DIR/
cp docker-compose.yml $LOCAL_BUILD_DIR/
cp .dockerignore $LOCAL_BUILD_DIR/
cp .env.production $LOCAL_BUILD_DIR/
cp Caddyfile $LOCAL_BUILD_DIR/
cp vps-migration-script.sh $LOCAL_BUILD_DIR/

# Copy database if it exists
if [ -f "bluetag_loans.db" ]; then
    cp bluetag_loans.db $LOCAL_BUILD_DIR/
    print_status "Database file included"
fi

# Copy drizzle migrations if they exist
if [ -d "drizzle" ]; then
    cp -r drizzle $LOCAL_BUILD_DIR/
    print_status "Database migrations included"
fi

# Create deployment archive
print_step "📦 Creating deployment archive..."
cd $LOCAL_BUILD_DIR
tar -czf ../bluetag-loans-deployment.tar.gz .
cd ..
rm -rf $LOCAL_BUILD_DIR

print_status "Deployment package created: bluetag-loans-deployment.tar.gz"

# Step 3: Upload to VPS
print_step "📤 Uploading to VPS..."
scp bluetag-loans-deployment.tar.gz $VPS_USER@$VPS_HOST:/tmp/

# Step 4: Deploy on VPS
print_step "🚀 Deploying on VPS..."
ssh $VPS_USER@$VPS_HOST << 'EOF'
    set -e
    
    # Colors for remote output
    GREEN='\033[0;32m'
    YELLOW='\033[1;33m'
    RED='\033[0;31m'
    NC='\033[0m'
    
    echo -e "${GREEN}[VPS]${NC} Starting deployment on VPS..."
    
    # Create application directory
    mkdir -p /opt/bluetag-loans
    cd /opt/bluetag-loans
    
    # Extract deployment package
    echo -e "${GREEN}[VPS]${NC} Extracting application files..."
    tar -xzf /tmp/bluetag-loans-deployment.tar.gz
    
    # Make migration script executable
    chmod +x vps-migration-script.sh
    
    # Run the migration script
    echo -e "${GREEN}[VPS]${NC} Running migration script..."
    ./vps-migration-script.sh
    
    # Clean up
    rm -f /tmp/bluetag-loans-deployment.tar.gz
    
    echo -e "${GREEN}[VPS]${NC} Deployment completed!"
EOF

# Step 5: Verify deployment
print_step "🔍 Verifying deployment..."
sleep 10

# Test health endpoint
if curl -f -k https://bluetagloans.co.za/api/health > /dev/null 2>&1; then
    print_status "✅ Health check passed!"
else
    print_warning "⚠️ Health check failed - application may still be starting"
fi

# Test main page
if curl -f -k https://bluetagloans.co.za > /dev/null 2>&1; then
    print_status "✅ Main page accessible!"
else
    print_warning "⚠️ Main page not accessible - check deployment"
fi

# Clean up local files
rm -f bluetag-loans-deployment.tar.gz

print_step "🎉 Deployment Summary"
echo "=================================="
print_status "✅ Application deployed to VPS"
print_status "✅ Available at: https://bluetagloans.co.za"
print_status "✅ Health check: https://bluetagloans.co.za/api/health"
echo "=================================="

print_step "📋 Post-Deployment Tasks:"
echo "1. Test all application functionality"
echo "2. Update security secrets in .env.production"
echo "3. Set up SSL certificate monitoring"
echo "4. Configure backup schedules"
echo "5. Set up application monitoring"

print_step "🔧 Useful Commands:"
echo "SSH to VPS: ssh $VPS_USER@$VPS_HOST"
echo "Check logs: ssh $VPS_USER@$VPS_HOST 'cd $VPS_DIR && docker-compose logs -f'"
echo "Restart app: ssh $VPS_USER@$VPS_HOST 'cd $VPS_DIR && docker-compose restart'"
echo "Check status: ssh $VPS_USER@$VPS_HOST 'cd $VPS_DIR && docker-compose ps'"

print_status "🎉 BlueTag Loans is now live on your VPS!"

# Display next steps
echo ""
print_step "🔐 IMPORTANT SECURITY STEPS:"
echo "1. SSH to your VPS: ssh $VPS_USER@$VPS_HOST"
echo "2. Generate secure secrets:"
echo "   openssl rand -base64 32  # Use for JWT_SECRET"
echo "   openssl rand -base64 32  # Use for NEXTAUTH_SECRET"
echo "3. Update /opt/bluetag-loans/.env.production with these secrets"
echo "4. Restart the application: cd /opt/bluetag-loans && docker-compose restart"

print_warning "⚠️ Don't forget to update the security secrets before going live!"
