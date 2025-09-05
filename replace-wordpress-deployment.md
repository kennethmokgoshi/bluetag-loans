# 🚀 Replace WordPress with BlueTag Loans - Deployment Plan

## 🎯 Strategy: Complete WordPress Replacement

We'll safely replace your WordPress site with BlueTag Loans on `bluetagloans.co.za` while preserving your existing infrastructure.

## 📋 Pre-Deployment Checklist

### 1. Backup Current WordPress Site
```bash
# Create backup directory
mkdir -p /opt/backups/wordpress-$(date +%Y%m%d)

# Find and backup WordPress files
docker ps | grep -i wordpress
# If WordPress is in Docker, backup the container and volumes
# If WordPress is in Apache, backup /var/www/html or similar

# Backup any WordPress database
# This ensures we can rollback if needed
```

### 2. Identify Current Web Stack
From your VPS analysis, you have:
- **Apache** running (serving WordPress)
- **Caddy** as reverse proxy
- **Docker containers** for various services

## 🔧 Step-by-Step Replacement Process

### Step 1: Install Missing Dependencies
```bash
# Install docker-compose
apt update
apt install -y docker-compose net-tools

# Install Node.js and NPM (for build process)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt install -y nodejs
```

### Step 2: Backup Current Setup
```bash
# Create comprehensive backup
mkdir -p /opt/backups/$(date +%Y%m%d)
cd /opt/backups/$(date +%Y%m%d)

# Backup current Docker containers
docker ps -a > docker_containers_backup.txt
docker images > docker_images_backup.txt

# Export current container configurations
docker inspect $(docker ps -q) > docker_configs_backup.json

# Backup any web files
cp -r /var/www/* . 2>/dev/null || echo "No /var/www directory"

# Backup Caddy configuration
cp /etc/caddy/Caddyfile . 2>/dev/null || echo "Caddy config not in standard location"
```

### Step 3: Stop WordPress Services
```bash
# Find WordPress containers
docker ps | grep -E "(wordpress|apache|php)"

# Stop WordPress-related containers (replace with actual container names)
# docker stop <wordpress-container-name>

# Stop Apache if running directly
systemctl stop apache2 2>/dev/null || echo "Apache not running as service"
```

### Step 4: Prepare BlueTag Loans Deployment
```bash
# Create application directory
mkdir -p /opt/bluetag-loans
cd /opt/bluetag-loans

# Create logs directory
mkdir -p logs
```

### Step 5: Deploy BlueTag Loans
```bash
# Upload application files (from your local machine)
# scp bluetag-loans.tar.gz root@bluetagloans.co.za:/opt/bluetag-loans/

# Extract and setup
cd /opt/bluetag-loans
tar -xzf bluetag-loans.tar.gz
npm ci --only=production

# Build the application
npm run build

# Start with Docker Compose
docker-compose up -d --build
```

### Step 6: Update Reverse Proxy Configuration

#### Option A: Use Caddy (Recommended)
Update your Caddyfile:
```
bluetagloans.co.za, www.bluetagloans.co.za {
    reverse_proxy localhost:3000
    
    # Security headers
    header {
        X-Frame-Options DENY
        X-Content-Type-Options nosniff
        X-XSS-Protection "1; mode=block"
        Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"
    }
    
    # Gzip compression
    encode gzip
    
    # Rate limiting for API endpoints
    @api path /api/*
    rate_limit @api 10r/s
    
    # Rate limiting for login
    @login path /api/auth/login
    rate_limit @login 5r/m
    
    # Static file caching
    @static path /_next/static/*
    header @static Cache-Control "public, max-age=31536000, immutable"
}
```

#### Option B: Configure Nginx (Alternative)
If you prefer Nginx over Caddy:
```bash
# Install Nginx
apt install -y nginx

# Create Nginx configuration
cat > /etc/nginx/sites-available/bluetagloans.co.za << 'EOF'
server {
    listen 80;
    server_name bluetagloans.co.za www.bluetagloans.co.za;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name bluetagloans.co.za www.bluetagloans.co.za;
    
    # SSL configuration (Caddy can still handle SSL)
    ssl_certificate /path/to/ssl/cert;
    ssl_certificate_key /path/to/ssl/key;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF

# Enable the site
ln -sf /etc/nginx/sites-available/bluetagloans.co.za /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
```

## 🚀 Quick Deployment Script

Here's a complete script to execute the replacement:

```bash
#!/bin/bash

echo "🚀 Starting WordPress to BlueTag Loans migration..."

# Create backup
BACKUP_DIR="/opt/backups/wordpress-$(date +%Y%m%d-%H%M%S)"
mkdir -p $BACKUP_DIR
echo "📦 Creating backup in $BACKUP_DIR"

# Backup current containers
docker ps -a > $BACKUP_DIR/containers.txt
docker images > $BACKUP_DIR/images.txt

# Stop WordPress services
echo "⏹️ Stopping WordPress services..."
docker ps --format "table {{.Names}}\t{{.Image}}" | grep -E "(wordpress|apache|php)" | awk '{print $1}' | xargs -r docker stop

# Install dependencies
echo "📦 Installing dependencies..."
apt update
apt install -y docker-compose nodejs npm

# Setup BlueTag Loans
echo "🔧 Setting up BlueTag Loans..."
mkdir -p /opt/bluetag-loans
cd /opt/bluetag-loans

# Note: Application files should be uploaded here
# tar -xzf bluetag-loans.tar.gz
# npm ci --only=production
# docker-compose up -d --build

echo "✅ Migration preparation complete!"
echo "Next steps:"
echo "1. Upload BlueTag Loans application files"
echo "2. Run: docker-compose up -d --build"
echo "3. Update Caddy configuration"
echo "4. Test the application"
```

## 🔍 Verification Steps

### 1. Check Application Health
```bash
# Wait for container to start
sleep 30

# Check health endpoint
curl -f http://localhost:3000/api/health

# Check if site is accessible
curl -I https://bluetagloans.co.za
```

### 2. Test All Functionality
- [ ] Homepage loads correctly
- [ ] Customer portal login works
- [ ] Loan calculator functions
- [ ] All pages are accessible
- [ ] Mobile responsiveness works
- [ ] SSL certificate is valid

### 3. Monitor Resources
```bash
# Check container status
docker ps

# Monitor resource usage
docker stats

# Check logs
docker-compose logs -f bluetag-loans
```

## 🔄 Rollback Plan (If Needed)

If something goes wrong, you can quickly rollback:

```bash
# Stop BlueTag Loans
cd /opt/bluetag-loans
docker-compose down

# Restore WordPress from backup
cd /opt/backups/wordpress-YYYYMMDD-HHMMSS

# Restart WordPress containers (adjust container names)
# docker start <wordpress-container-name>

# Restore Caddy configuration
# cp Caddyfile.backup /etc/caddy/Caddyfile
# systemctl reload caddy
```

## 📊 Resource Optimization

Since your VPS is already using significant resources:

### Clean Up After Migration
```bash
# Remove WordPress Docker images (after confirming migration success)
docker image prune -a

# Clean up unused volumes
docker volume prune

# Clear package cache
apt autoremove && apt autoclean
```

### Monitor Resource Usage
```bash
# Check disk space
df -h

# Monitor memory
free -h

# Check swap usage (currently high)
swapon --show
```

## 🔒 Security Hardening

### Update Environment Variables
```bash
# Edit production environment file
nano /opt/bluetag-loans/.env.production

# Generate secure secrets
openssl rand -base64 32  # For JWT_SECRET
openssl rand -base64 32  # For NEXTAUTH_SECRET
```

### Configure Fail2ban
```bash
# Install fail2ban
apt install -y fail2ban

# Configure for web application
cat > /etc/fail2ban/jail.local << 'EOF'
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 3

[sshd]
enabled = true

[caddy-auth]
enabled = true
filter = caddy-auth
logpath = /var/log/caddy/access.log
maxretry = 5
EOF

systemctl enable fail2ban
systemctl start fail2ban
```

## ✅ Success Checklist

- [ ] WordPress backup created
- [ ] Dependencies installed (docker-compose, Node.js)
- [ ] WordPress services stopped
- [ ] BlueTag Loans deployed and running
- [ ] Reverse proxy configured
- [ ] SSL certificate working
- [ ] All application features tested
- [ ] Resource usage optimized
- [ ] Security measures in place
- [ ] Monitoring configured

---

**🎉 Ready to proceed?** 

The next step is to run the backup and preparation commands, then upload your BlueTag Loans application files to `/opt/bluetag-loans/` and execute the deployment!
