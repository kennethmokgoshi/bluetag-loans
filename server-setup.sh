#!/bin/bash

# Server Setup Script for Contabo VPS
# Run this script on your VPS to prepare it for deployment

set -e

echo "🔧 Setting up Contabo VPS for BlueTag Loans..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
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

# Update system
print_status "Updating system packages..."
apt update && apt upgrade -y

# Install required packages
print_status "Installing required packages..."
apt install -y \
    curl \
    wget \
    git \
    nginx \
    ufw \
    fail2ban \
    htop \
    unzip \
    software-properties-common \
    apt-transport-https \
    ca-certificates \
    gnupg \
    lsb-release

# Install Docker
print_status "Installing Docker..."
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null
apt update
apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# Install Docker Compose (standalone)
print_status "Installing Docker Compose..."
curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose

# Start and enable Docker
systemctl start docker
systemctl enable docker

# Configure firewall
print_status "Configuring firewall..."
ufw default deny incoming
ufw default allow outgoing
ufw allow ssh
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable

# Configure fail2ban
print_status "Configuring fail2ban..."
cat > /etc/fail2ban/jail.local << 'EOF'
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 3

[sshd]
enabled = true
port = ssh
logpath = /var/log/auth.log
maxretry = 3

[nginx-http-auth]
enabled = true
filter = nginx-http-auth
logpath = /var/log/nginx/error.log
maxretry = 3

[nginx-limit-req]
enabled = true
filter = nginx-limit-req
logpath = /var/log/nginx/error.log
maxretry = 3
EOF

systemctl enable fail2ban
systemctl start fail2ban

# Create application directories
print_status "Creating application directories..."
mkdir -p /opt/bluetag-loans
mkdir -p /opt/backups
mkdir -p /var/log/bluetag-loans

# Set up SSL certificate directory
print_status "Setting up SSL certificate directory..."
mkdir -p /opt/bluetag-loans/ssl

# Install Certbot for Let's Encrypt
print_status "Installing Certbot..."
apt install -y certbot python3-certbot-nginx

# Create a simple nginx configuration for initial setup
print_status "Creating initial nginx configuration..."
cat > /etc/nginx/sites-available/bluetagloans.co.za << 'EOF'
server {
    listen 80;
    server_name bluetagloans.co.za www.bluetagloans.co.za;
    
    location / {
        return 301 https://$server_name$request_uri;
    }
    
    location /.well-known/acme-challenge/ {
        root /var/www/html;
    }
}

server {
    listen 443 ssl http2;
    server_name bluetagloans.co.za www.bluetagloans.co.za;
    
    # Temporary self-signed certificate (replace with Let's Encrypt)
    ssl_certificate /etc/ssl/certs/ssl-cert-snakeoil.pem;
    ssl_certificate_key /etc/ssl/private/ssl-cert-snakeoil.key;
    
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
rm -f /etc/nginx/sites-enabled/default

# Test nginx configuration
nginx -t

# Start nginx
systemctl start nginx
systemctl enable nginx

# Create a systemd service for automatic container startup
print_status "Creating systemd service..."
cat > /etc/systemd/system/bluetag-loans.service << 'EOF'
[Unit]
Description=BlueTag Loans Application
Requires=docker.service
After=docker.service

[Service]
Type=oneshot
RemainAfterExit=yes
WorkingDirectory=/opt/bluetag-loans/current
ExecStart=/usr/local/bin/docker-compose up -d
ExecStop=/usr/local/bin/docker-compose down
TimeoutStartSec=0

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable bluetag-loans

# Set up log rotation
print_status "Setting up log rotation..."
cat > /etc/logrotate.d/bluetag-loans << 'EOF'
/var/log/bluetag-loans/*.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 root root
    postrotate
        docker-compose -f /opt/bluetag-loans/current/docker-compose.yml restart bluetag-loans 2>/dev/null || true
    endscript
}
EOF

# Create monitoring script
print_status "Creating monitoring script..."
cat > /opt/bluetag-loans/monitor.sh << 'EOF'
#!/bin/bash

# Simple monitoring script for BlueTag Loans
LOG_FILE="/var/log/bluetag-loans/monitor.log"
DATE=$(date '+%Y-%m-%d %H:%M:%S')

# Check if application is responding
if curl -f -s http://localhost:3000/api/health > /dev/null; then
    echo "$DATE - Application is healthy" >> $LOG_FILE
else
    echo "$DATE - Application health check failed" >> $LOG_FILE
    # Restart the application
    cd /opt/bluetag-loans/current
    docker-compose restart bluetag-loans
    echo "$DATE - Application restarted" >> $LOG_FILE
fi

# Check disk space
DISK_USAGE=$(df / | awk 'NR==2 {print $5}' | sed 's/%//')
if [ $DISK_USAGE -gt 80 ]; then
    echo "$DATE - WARNING: Disk usage is ${DISK_USAGE}%" >> $LOG_FILE
fi

# Check memory usage
MEMORY_USAGE=$(free | awk 'NR==2{printf "%.2f", $3*100/$2}')
if (( $(echo "$MEMORY_USAGE > 80" | bc -l) )); then
    echo "$DATE - WARNING: Memory usage is ${MEMORY_USAGE}%" >> $LOG_FILE
fi
EOF

chmod +x /opt/bluetag-loans/monitor.sh

# Add monitoring to crontab
print_status "Setting up monitoring cron job..."
(crontab -l 2>/dev/null; echo "*/5 * * * * /opt/bluetag-loans/monitor.sh") | crontab -

print_status "✅ Server setup completed!"
print_warning "Next steps:"
echo "1. Obtain SSL certificate: certbot --nginx -d bluetagloans.co.za -d www.bluetagloans.co.za"
echo "2. Update DNS records to point to this server"
echo "3. Run the deployment script from your local machine"
echo "4. Test the application thoroughly"

print_warning "Security reminders:"
echo "1. Change default passwords"
echo "2. Set up SSH key authentication"
echo "3. Disable password authentication for SSH"
echo "4. Regularly update the system"
echo "5. Monitor logs in /var/log/bluetag-loans/"
