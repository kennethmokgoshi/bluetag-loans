# 🚀 Windows Deployment Guide for BlueTag Loans

## 📋 Simple Deployment from Windows to Your VPS

Since you're on Windows, here's the easiest way to deploy:

## 🔧 **Method 1: Using PowerShell/Git Bash (Recommended)**

### Step 1: Prepare Local Environment
```powershell
# Open PowerShell or Git Bash in your project directory
cd "c:\Visual Code\Bluetag loans\bluetag-loans"

# Build the application
npm run build

# Verify files exist
dir deploy-to-vps.sh
dir vps-migration-script.sh
```

### Step 2: Run Deployment Script
```bash
# If you have Git Bash or WSL
bash deploy-to-vps.sh

# Or if using PowerShell with bash available
bash .\deploy-to-vps.sh
```

## 🔧 **Method 2: Manual Upload (Windows-Friendly)**

### Step 1: Build Application
```powershell
# In your project directory
npm install
npm run build
```

### Step 2: Create Deployment Package
Create a ZIP file with these files/folders:
- `src/` folder
- `public/` folder  
- `.next/` folder (after build)
- `scripts/` folder
- `drizzle/` folder (if exists)
- `package.json`
- `package-lock.json`
- `next.config.ts`
- `tailwind.config.js`
- `postcss.config.mjs`
- `tsconfig.json`
- `drizzle.config.ts`
- `Dockerfile`
- `docker-compose.yml`
- `.env.production`
- `Caddyfile`
- `vps-migration-script.sh`
- `bluetag_loans.db` (if exists)

### Step 3: Upload to VPS
```powershell
# Using SCP (if available)
scp bluetag-loans.zip root@bluetagloans.co.za:/tmp/

# Or use WinSCP, FileZilla, or similar FTP client
# Upload to /tmp/ directory on your VPS
```

### Step 4: Deploy on VPS
```bash
# SSH to your VPS
ssh root@bluetagloans.co.za

# Navigate and extract
cd /opt
mkdir -p bluetag-loans
cd bluetag-loans

# Extract (adjust filename if different)
unzip /tmp/bluetag-loans.zip

# Make script executable and run
chmod +x vps-migration-script.sh
./vps-migration-script.sh
```

## 🔧 **Method 3: Direct File Transfer**

### Using WinSCP or FileZilla:

1. **Connect to your VPS:**
   - Host: `bluetagloans.co.za`
   - Username: `root`
   - Port: `22`

2. **Create directory:** `/opt/bluetag-loans`

3. **Upload these files:**
   ```
   /opt/bluetag-loans/
   ├── src/
   ├── public/
   ├── .next/ (after npm run build)
   ├── package.json
   ├── docker-compose.yml
   ├── Dockerfile
   ├── .env.production
   ├── Caddyfile
   ├── vps-migration-script.sh
   └── (other config files)
   ```

4. **SSH and run migration:**
   ```bash
   ssh root@bluetagloans.co.za
   cd /opt/bluetag-loans
   chmod +x vps-migration-script.sh
   ./vps-migration-script.sh
   ```

## 🚀 **Quick Commands for Your VPS**

Once files are uploaded, run these on your VPS:

```bash
# SSH to VPS
ssh root@bluetagloans.co.za

# Go to application directory
cd /opt/bluetag-loans

# Install dependencies if needed
apt update
apt install -y docker-compose nodejs npm

# Install app dependencies
npm ci --only=production

# Run the migration script
chmod +x vps-migration-script.sh
./vps-migration-script.sh
```

## 🔍 **Troubleshooting Windows Issues**

### If you get "command not found" errors:

1. **Install Git for Windows** (includes bash)
2. **Use WSL (Windows Subsystem for Linux)**
3. **Use PowerShell with Docker Desktop**

### If SCP doesn't work:

1. **Use WinSCP** (GUI FTP client)
2. **Use FileZilla** (free FTP client)
3. **Use VS Code SSH extension**

### If npm build fails:

```powershell
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules
npm install
npm run build
```

## 📋 **Pre-Upload Checklist**

Before uploading, make sure you have:
- [ ] Built the application (`npm run build`)
- [ ] All necessary files included
- [ ] Database file (if you have data)
- [ ] Environment configuration
- [ ] Migration script

## 🎯 **Expected Result**

After successful deployment:
- ✅ BlueTag Loans live at `https://bluetagloans.co.za`
- ✅ WordPress replaced safely
- ✅ All other VPS services still running
- ✅ SSL certificate working
- ✅ Application fully functional

## 📞 **If You Need Help**

If you encounter issues:

1. **Check build output** for errors
2. **Verify file upload** completed
3. **Check VPS logs:** `docker-compose logs`
4. **Test SSH connection** first

## 🔒 **Don't Forget Security**

After deployment:
```bash
# Generate secure secrets
openssl rand -base64 32  # For JWT_SECRET
openssl rand -base64 32  # For NEXTAUTH_SECRET

# Update /opt/bluetag-loans/.env.production
# Restart: docker-compose restart
```

---

**Choose the method that works best for your Windows setup!** 🚀
