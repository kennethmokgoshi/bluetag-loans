# 🚀 BlueTag Loans Deployment Guide

This guide will help you deploy your BlueTag Loans application to your Contabo VPS using Docker.

## 📋 Prerequisites

- Contabo VPS with Ubuntu 20.04+ 
- Domain name (bluetagloans.co.za) pointing to your VPS IP
- SSH access to your VPS
- Local development environment with the application

## 🔧 Step 1: Prepare Your VPS

### 1.1 Connect to Your VPS
```bash
ssh root@bluetagloans.co.za
```

### 1.2 Run the Server Setup Script
```bash
# Download and run the setup script
wget https://raw.githubusercontent.com/your-repo/bluetag-loans/main/server-setup.sh
chmod +x server-setup.sh
./server-setup.sh
```

Or manually copy the `server-setup.sh` file to your server and run it:
```bash
scp server-setup.sh root@bluetagloans.co.za:/tmp/
ssh root@bluetagloans.co.za
chmod +x /tmp/server-setup.sh
/tmp/server-setup.sh
```

### 1.3 Obtain SSL Certificate
```bash
# After DNS is pointing to your server
certbot --nginx -d bluetagloans.co.za -d www.bluetagloans.co.za
```

## 🚀 Step 2: Deploy the Application

### 2.1 From Your Local Machine
```bash
# Make sure you're in the project directory
cd /path/to/bluetag-loans

# Make the deployment script executable (Linux/Mac)
chmod +x deploy.sh

# Run the deployment
./deploy.sh
```

### 2.2 For Windows Users
If you're on Windows, you can run the deployment manually:

```bash
# Build the application
npm run build

# Create deployment archive
tar -czf bluetag-loans.tar.gz --exclude=node_modules --exclude=.next --exclude=.git .

# Upload to server
scp bluetag-loans.tar.gz root@bluetagloans.co.za:/tmp/

# Connect to server and deploy
ssh root@bluetagloans.co.za
```

Then on the server:
```bash
cd /opt/bluetag-loans
mkdir -p new
cd new
tar -xzf /tmp/bluetag-loans.tar.gz
npm ci --only=production

# Stop existing containers
cd /opt/bluetag-loans/current 2>/dev/null && docker-compose down || true

# Switch deployments
cd /opt/bluetag-loans
mv current old 2>/dev/null || true
mv new current

# Start new deployment
cd current
docker-compose up -d --build

# Check health
curl http://localhost:3000/api/health
```

## 🔍 Step 3: Verify Deployment

### 3.1 Check Application Status
```bash
# On your VPS
docker-compose ps
docker-compose logs bluetag-loans
```

### 3.2 Test the Application
- Visit: https://bluetagloans.co.za
- Test login with: customer@example.com / Customer123!
- Check all major functionality

### 3.3 Monitor Logs
```bash
# Application logs
docker-compose logs -f bluetag-loans

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log

# System monitoring
tail -f /var/log/bluetag-loans/monitor.log
```

## 🔧 Step 4: Post-Deployment Configuration

### 4.1 Update Environment Variables
Edit `/opt/bluetag-loans/current/.env.production`:
```bash
nano /opt/bluetag-loans/current/.env.production
```

Update these values:
- `NEXTAUTH_SECRET` - Generate a secure secret
- `JWT_SECRET` - Generate a secure JWT secret
- Add any API keys or external service credentials

### 4.2 Set Up Database Backups
```bash
# Create backup script
cat > /opt/bluetag-loans/backup.sh << 'EOF'
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
cp /opt/bluetag-loans/current/bluetag_loans.db /opt/backups/bluetag_loans_$DATE.db
# Keep only last 30 backups
ls -t /opt/backups/bluetag_loans_*.db | tail -n +31 | xargs rm -f
EOF

chmod +x /opt/bluetag-loans/backup.sh

# Add to crontab (daily backup at 2 AM)
(crontab -l; echo "0 2 * * * /opt/bluetag-loans/backup.sh") | crontab -
```

### 4.3 Set Up Monitoring
The setup script already includes basic monitoring. You can enhance it by:

1. **Setting up email alerts**
2. **Integrating with monitoring services** (Uptime Robot, etc.)
3. **Setting up log aggregation**

## 🔄 Step 5: Future Deployments

For future updates, simply run:
```bash
./deploy.sh
```

The script will:
- Build the application
- Create a backup of the current deployment
- Deploy the new version
- Perform health checks
- Rollback if deployment fails

## 🛠 Troubleshooting

### Common Issues

1. **Application not starting**
   ```bash
   docker-compose logs bluetag-loans
   ```

2. **Database issues**
   ```bash
   # Check database file permissions
   ls -la /opt/bluetag-loans/current/bluetag_loans.db
   
   # Restore from backup if needed
   cp /opt/backups/bluetag_loans_YYYYMMDD_HHMMSS.db /opt/bluetag-loans/current/bluetag_loans.db
   ```

3. **SSL certificate issues**
   ```bash
   # Renew certificate
   certbot renew
   
   # Test certificate
   certbot certificates
   ```

4. **High memory usage**
   ```bash
   # Restart containers
   docker-compose restart
   
   # Check resource usage
   docker stats
   ```

### Useful Commands

```bash
# View all containers
docker ps -a

# Restart application
cd /opt/bluetag-loans/current && docker-compose restart

# View resource usage
htop
df -h

# Check firewall status
ufw status

# View fail2ban status
fail2ban-client status
```

## 📊 Monitoring & Maintenance

### Daily Tasks
- Check application health: `curl https://bluetagloans.co.za/api/health`
- Review logs for errors
- Monitor disk space and memory usage

### Weekly Tasks
- Review security logs
- Check for system updates
- Verify backups are working

### Monthly Tasks
- Update system packages
- Review and rotate logs
- Performance optimization

## 🔒 Security Best Practices

1. **Keep system updated**
   ```bash
   apt update && apt upgrade -y
   ```

2. **Monitor failed login attempts**
   ```bash
   fail2ban-client status sshd
   ```

3. **Regular security audits**
   ```bash
   # Check open ports
   netstat -tulpn
   
   # Check running services
   systemctl list-units --type=service --state=running
   ```

4. **Backup encryption** (recommended)
   ```bash
   # Encrypt backups
   gpg --symmetric --cipher-algo AES256 /opt/backups/bluetag_loans_backup.db
   ```

## 📞 Support

If you encounter issues:
1. Check the logs first
2. Review this guide
3. Check Docker and system resources
4. Contact your system administrator

---

**🎉 Congratulations!** Your BlueTag Loans application should now be live at https://bluetagloans.co.za
