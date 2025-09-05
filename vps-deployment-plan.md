# 🚀 BlueTag Loans VPS Deployment Plan

## 📊 Current VPS Status Analysis

### ✅ What's Working
- Ubuntu 22.04 LTS (stable)
- Docker v28.3.3 installed
- UFW firewall configured (ports 22, 80, 443 open)
- Domain bluetagloans.co.za responding (WordPress site)
- Good resources: 12GB RAM, 6 CPU cores, 96GB storage

### ⚠️ Current Setup
- WordPress site running on main domain
- Multiple Docker containers running (Flowise, n8n, etc.)
- Apache + Caddy handling web traffic
- High resource usage (66GB disk used)
- Missing: docker-compose, Node.js/NPM

## 🎯 Deployment Strategy: Subdomain Approach

**Recommended:** Deploy BlueTag Loans on `app.bluetagloans.co.za`

### Why Subdomain?
- ✅ Preserves existing WordPress site
- ✅ No conflicts with current setup
- ✅ Easy to manage separately
- ✅ Can migrate to main domain later if needed

## 📋 Step-by-Step Deployment Plan

### Step 1: Install Missing Dependencies
```bash
# Install docker-compose
apt update
apt install -y docker-compose net-tools

# Install Node.js and NPM (for build process)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt install -y nodejs
```

### Step 2: Create Application Directory
```bash
# Create dedicated directory for BlueTag Loans
mkdir -p /opt/bluetag-loans
cd /opt/bluetag-loans
```

### Step 3: Configure Subdomain
```bash
# Add DNS A record for app.bluetagloans.co.za pointing to your VPS IP
# This needs to be done in your domain registrar's DNS settings
```

### Step 4: Deploy Application
```bash
# Upload and extract application files
# (We'll use a modified docker-compose for subdomain)
```

### Step 5: Configure Reverse Proxy
Since you have Caddy running, we'll configure it to handle the subdomain routing.

## 🔧 Modified Configuration Files

### Modified docker-compose.yml (Port 3001 to avoid conflicts)
```yaml
version: '3.8'

services:
  bluetag-loans:
    build: .
    ports:
      - "3001:3000"  # Changed from 3000 to avoid conflicts
    environment:
      - NODE_ENV=production
      - DATABASE_URL=./bluetag_loans.db
      - NEXT_PUBLIC_APP_URL=https://app.bluetagloans.co.za
    volumes:
      - ./bluetag_loans.db:/app/bluetag_loans.db
      - ./drizzle:/app/drizzle
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
```

### Caddy Configuration Addition
Add this to your existing Caddyfile:
```
app.bluetagloans.co.za {
    reverse_proxy localhost:3001
    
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
}
```

## 🚀 Quick Deployment Commands

### 1. Prepare VPS
```bash
# Install missing packages
apt update && apt install -y docker-compose net-tools nodejs npm

# Create application directory
mkdir -p /opt/bluetag-loans
cd /opt/bluetag-loans
```

### 2. Upload Application
```bash
# From your local machine, upload the application
scp bluetag-loans.tar.gz root@bluetagloans.co.za:/opt/bluetag-loans/
```

### 3. Deploy
```bash
# On VPS
cd /opt/bluetag-loans
tar -xzf bluetag-loans.tar.gz
npm ci --only=production
docker-compose up -d --build
```

### 4. Configure Caddy
```bash
# Add subdomain configuration to Caddyfile
# Reload Caddy configuration
systemctl reload caddy
```

## 🔍 Resource Management

### Current Resource Usage
- **Disk:** 66GB/96GB used (69% - needs monitoring)
- **RAM:** 4.9GB/12GB used (good)
- **Swap:** 3.5GB/4GB used (high - needs attention)

### Recommendations
1. **Clean up Docker images:** `docker system prune -a`
2. **Monitor disk space:** Set up alerts at 80%
3. **Optimize swap usage:** Consider increasing RAM allocation
4. **Log rotation:** Implement for all applications

## 🔒 Security Considerations

### Current Security Status
- ✅ UFW firewall active
- ✅ SSH, HTTP, HTTPS ports open
- ⚠️ Multiple applications exposed
- ⚠️ No fail2ban detected

### Additional Security Steps
```bash
# Install fail2ban
apt install -y fail2ban

# Configure fail2ban for multiple services
systemctl enable fail2ban
systemctl start fail2ban
```

## 📊 Monitoring Setup

### Health Checks
```bash
# Check BlueTag Loans health
curl http://localhost:3001/api/health

# Check all Docker containers
docker ps

# Monitor resources
htop
df -h
```

### Log Monitoring
```bash
# BlueTag Loans logs
docker-compose logs -f bluetag-loans

# System logs
journalctl -f
```

## 🎯 Migration Path (Future)

If you want to move BlueTag Loans to the main domain later:

1. **Backup WordPress site**
2. **Update DNS to point to BlueTag Loans**
3. **Change port from 3001 to 3000**
4. **Update Caddy configuration**
5. **Test thoroughly**

## ⚠️ Potential Issues & Solutions

### Issue 1: Port Conflicts
- **Solution:** Use port 3001 instead of 3000
- **Check:** `netstat -tulpn | grep :3000`

### Issue 2: Resource Constraints
- **Solution:** Monitor and optimize existing containers
- **Action:** `docker stats` to check resource usage

### Issue 3: SSL Certificate
- **Solution:** Caddy will automatically handle SSL for subdomain
- **Verify:** Check certificate after deployment

## 📞 Emergency Rollback

If something goes wrong:
```bash
# Stop BlueTag Loans
cd /opt/bluetag-loans
docker-compose down

# Remove from Caddy config
# Reload Caddy
systemctl reload caddy

# Your existing WordPress site will continue running normally
```

## ✅ Success Criteria

- [ ] BlueTag Loans accessible at https://app.bluetagloans.co.za
- [ ] WordPress site still working at https://bluetagloans.co.za
- [ ] All existing applications still running
- [ ] SSL certificate working for subdomain
- [ ] Health checks passing
- [ ] No resource conflicts

---

**Next Step:** Would you like to proceed with this subdomain approach, or would you prefer to replace the WordPress site entirely?
