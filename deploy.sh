#!/bin/bash

# BlueTag Loans Deployment Script
# This script deploys the application to a Contabo VPS

set -e

echo "🚀 Starting BlueTag Loans deployment..."

# Configuration
SERVER_USER="root"
SERVER_HOST="bluetagloans.co.za"
APP_DIR="/opt/bluetag-loans"
BACKUP_DIR="/opt/backups"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    print_error "package.json not found. Please run this script from the project root."
    exit 1
fi

# Build the application locally first
print_status "Building application locally..."
npm run build

# Create deployment archive
print_status "Creating deployment archive..."
tar -czf bluetag-loans.tar.gz \
    --exclude=node_modules \
    --exclude=.next \
    --exclude=.git \
    --exclude=*.log \
    --exclude=.env.local \
    .

# Upload to server
print_status "Uploading to server..."
scp bluetag-loans.tar.gz $SERVER_USER@$SERVER_HOST:/tmp/

# Deploy on server
print_status "Deploying on server..."
ssh $SERVER_USER@$SERVER_HOST << 'EOF'
    set -e
    
    # Create directories
    mkdir -p /opt/bluetag-loans
    mkdir -p /opt/backups
    
    # Backup existing deployment if it exists
    if [ -d "/opt/bluetag-loans/current" ]; then
        echo "Creating backup..."
        tar -czf /opt/backups/bluetag-loans-$(date +%Y%m%d-%H%M%S).tar.gz -C /opt/bluetag-loans current
    fi
    
    # Extract new deployment
    cd /opt/bluetag-loans
    rm -rf new
    mkdir new
    cd new
    tar -xzf /tmp/bluetag-loans.tar.gz
    
    # Install dependencies
    npm ci --only=production
    
    # Copy database if it exists
    if [ -f "/opt/bluetag-loans/current/bluetag_loans.db" ]; then
        cp /opt/bluetag-loans/current/bluetag_loans.db ./
    fi
    
    # Stop existing containers
    if [ -f "/opt/bluetag-loans/current/docker-compose.yml" ]; then
        cd /opt/bluetag-loans/current
        docker-compose down || true
    fi
    
    # Switch to new deployment
    cd /opt/bluetag-loans
    rm -rf old
    if [ -d "current" ]; then
        mv current old
    fi
    mv new current
    
    # Start new deployment
    cd current
    docker-compose up -d --build
    
    # Wait for health check
    echo "Waiting for application to start..."
    sleep 30
    
    # Check if application is healthy
    if curl -f http://localhost:3000/api/health; then
        echo "✅ Deployment successful!"
        # Clean up old deployment
        rm -rf /opt/bluetag-loans/old
    else
        echo "❌ Health check failed. Rolling back..."
        docker-compose down
        if [ -d "/opt/bluetag-loans/old" ]; then
            mv /opt/bluetag-loans/old /opt/bluetag-loans/current
            cd /opt/bluetag-loans/current
            docker-compose up -d
        fi
        exit 1
    fi
    
    # Clean up
    rm -f /tmp/bluetag-loans.tar.gz
EOF

# Clean up local files
rm -f bluetag-loans.tar.gz

print_status "Deployment completed! 🎉"
print_status "Application should be available at: https://bluetagloans.co.za"

echo ""
echo "📋 Post-deployment checklist:"
echo "1. Verify SSL certificate is properly configured"
echo "2. Test all major functionality"
echo "3. Check application logs: ssh $SERVER_USER@$SERVER_HOST 'cd $APP_DIR/current && docker-compose logs'"
echo "4. Monitor application performance"
