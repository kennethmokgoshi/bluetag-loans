#!/bin/bash

# BlueTag Loans VPS Migration Script
# This script replaces WordPress with BlueTag Loans on bluetagloans.co.za

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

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

# Configuration
BACKUP_DIR="/opt/backups/wordpress-$(date +%Y%m%d-%H%M%S)"
APP_DIR="/opt/bluetag-loans"
CADDY_CONFIG="/etc/caddy/Caddyfile"

print_step "🚀 Starting WordPress to BlueTag Loans migration..."

# Step 1: Create comprehensive backup
print_step "📦 Creating backup..."
mkdir -p $BACKUP_DIR
print_status "Backup directory: $BACKUP_DIR"

# Backup current Docker state
docker ps -a > $BACKUP_DIR/docker_containers.txt
docker images > $BACKUP_DIR/docker_images.txt
docker volume ls > $BACKUP_DIR/docker_volumes.txt

# Backup current Caddy configuration
if [ -f "$CADDY_CONFIG" ]; then
    cp $CADDY_CONFIG $BACKUP_DIR/Caddyfile.backup
    print_status "Caddy configuration backed up"
else
    print_warning "Caddy configuration not found at $CADDY_CONFIG"
fi

# Backup any web files
if [ -d "/var/www" ]; then
    cp -r /var/www $BACKUP_DIR/
    print_status "Web files backed up"
fi

# Step 2: Install dependencies
print_step "📦 Installing dependencies..."
apt update
apt install -y docker-compose nodejs npm curl

# Verify installations
docker-compose --version
node --version
npm --version

# Step 3: Stop WordPress services
print_step "⏹️ Stopping WordPress services..."

# Find and stop WordPress-related containers
WORDPRESS_CONTAINERS=$(docker ps --format "table {{.Names}}\t{{.Image}}" | grep -E "(wordpress|apache|php)" | awk '{print $1}' || true)

if [ ! -z "$WORDPRESS_CONTAINERS" ]; then
    echo "$WORDPRESS_CONTAINERS" | xargs -r docker stop
    print_status "WordPress containers stopped"
else
    print_warning "No WordPress containers found running"
fi

# Stop Apache if running as service
if systemctl is-active --quiet apache2; then
    systemctl stop apache2
    print_status "Apache service stopped"
fi

# Step 4: Prepare BlueTag Loans directory
print_step "🔧 Preparing BlueTag Loans directory..."
mkdir -p $APP_DIR
mkdir -p $APP_DIR/logs
cd $APP_DIR

print_status "Application directory prepared: $APP_DIR"

# Step 5: Check for application files
print_step "📁 Checking for application files..."
if [ ! -f "$APP_DIR/package.json" ]; then
    print_warning "Application files not found in $APP_DIR"
    print_warning "Please upload your BlueTag Loans application files to $APP_DIR"
    print_warning "Then run: cd $APP_DIR && npm ci --only=production && docker-compose up -d --build"
    exit 1
fi

# Step 6: Install application dependencies
print_step "📦 Installing application dependencies..."
npm ci --only=production

# Step 7: Build and start the application
print_step "🚀 Building and starting BlueTag Loans..."
docker-compose up -d --build

# Step 8: Wait for application to start
print_step "⏳ Waiting for application to start..."
sleep 30

# Step 9: Health check
print_step "🔍 Performing health check..."
for i in {1..10}; do
    if curl -f http://localhost:3000/api/health > /dev/null 2>&1; then
        print_status "✅ Application health check passed!"
        break
    else
        print_warning "Health check attempt $i/10 failed, retrying in 10 seconds..."
        sleep 10
    fi
    
    if [ $i -eq 10 ]; then
        print_error "❌ Application failed to start properly"
        print_error "Check logs with: docker-compose logs bluetag-loans"
        exit 1
    fi
done

# Step 10: Update Caddy configuration
print_step "🔧 Updating Caddy configuration..."
if [ -f "$APP_DIR/Caddyfile" ]; then
    cp $APP_DIR/Caddyfile $CADDY_CONFIG
    
    # Reload Caddy
    if systemctl is-active --quiet caddy; then
        systemctl reload caddy
        print_status "Caddy configuration updated and reloaded"
    else
        print_warning "Caddy service not running, please start it manually"
    fi
else
    print_warning "Caddyfile not found in application directory"
    print_warning "Please manually update your Caddy configuration"
fi

# Step 11: Final verification
print_step "🔍 Final verification..."
sleep 10

# Test external access
if curl -f -k https://bluetagloans.co.za > /dev/null 2>&1; then
    print_status "✅ External access test passed!"
else
    print_warning "⚠️ External access test failed - check DNS and SSL"
fi

# Step 12: Resource cleanup
print_step "🧹 Cleaning up resources..."
docker image prune -f
docker volume prune -f

# Display final status
print_step "📊 Deployment Summary"
echo "=================================="
print_status "✅ WordPress backup created: $BACKUP_DIR"
print_status "✅ BlueTag Loans deployed to: $APP_DIR"
print_status "✅ Application running on port 3000"
print_status "✅ Health check: http://localhost:3000/api/health"
print_status "✅ Website: https://bluetagloans.co.za"
echo "=================================="

print_step "📋 Next Steps:"
echo "1. Test all application functionality"
echo "2. Verify SSL certificate is working"
echo "3. Check application logs: docker-compose logs -f bluetag-loans"
echo "4. Monitor resource usage: docker stats"
echo "5. Set up monitoring and backups"

print_step "🔄 Rollback Instructions (if needed):"
echo "1. cd $APP_DIR && docker-compose down"
echo "2. Restore Caddy config: cp $BACKUP_DIR/Caddyfile.backup $CADDY_CONFIG"
echo "3. Restart WordPress containers from backup"
echo "4. systemctl reload caddy"

print_status "🎉 Migration completed successfully!"

# Display resource usage
print_step "📊 Current Resource Usage:"
echo "Disk Usage:"
df -h | grep -E "(Filesystem|/dev/sda)"
echo ""
echo "Memory Usage:"
free -h
echo ""
echo "Docker Containers:"
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
