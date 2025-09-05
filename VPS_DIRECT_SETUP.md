# 🚀 Direct VPS Setup Commands

Since you're already on your VPS, here are the commands to create the essential files directly:

## 📋 **Run These Commands on Your VPS**

### Step 1: Prepare Directory
```bash
# You're already on your VPS as root
cd /opt
mkdir -p bluetag-loans
cd bluetag-loans

# Install dependencies
apt update && apt install -y docker-compose nodejs npm git curl
```

### Step 2: Create package.json
```bash
cat > package.json << 'EOF'
{
  "name": "bluetag-loans",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@headlessui/react": "^2.2.0",
    "@heroicons/react": "^2.2.0",
    "@hookform/resolvers": "^3.10.0",
    "@radix-ui/react-accordion": "^1.2.1",
    "@radix-ui/react-alert-dialog": "^1.1.2",
    "@radix-ui/react-avatar": "^1.1.1",
    "@radix-ui/react-button": "^1.1.1",
    "@radix-ui/react-card": "^1.1.0",
    "@radix-ui/react-dialog": "^1.1.2",
    "@radix-ui/react-dropdown-menu": "^2.1.2",
    "@radix-ui/react-input": "^1.1.0",
    "@radix-ui/react-label": "^2.1.0",
    "@radix-ui/react-select": "^2.1.2",
    "@radix-ui/react-separator": "^1.1.0",
    "@radix-ui/react-slider": "^1.2.1",
    "@radix-ui/react-switch": "^1.1.1",
    "@radix-ui/react-tabs": "^1.1.1",
    "@radix-ui/react-textarea": "^1.1.0",
    "@radix-ui/react-toast": "^1.2.2",
    "@tanstack/react-query": "^5.62.2",
    "bcryptjs": "^2.4.3",
    "better-sqlite3": "^11.5.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "drizzle-orm": "^0.36.4",
    "jsonwebtoken": "^9.0.2",
    "lucide-react": "^0.468.0",
    "next": "15.5.2",
    "react": "19.0.0",
    "react-dom": "19.0.0",
    "react-hook-form": "^7.54.0",
    "tailwind-merge": "^2.5.4",
    "tailwindcss-animate": "^1.0.7",
    "zod": "^3.24.1"
  },
  "devDependencies": {
    "@types/bcryptjs": "^2.4.6",
    "@types/jsonwebtoken": "^9.0.7",
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "drizzle-kit": "^0.28.1",
    "eslint": "^8",
    "eslint-config-next": "15.5.2",
    "postcss": "^8",
    "tailwindcss": "^3.4.1",
    "typescript": "^5"
  }
}
EOF
```

### Step 3: Create Docker Configuration
```bash
cat > Dockerfile << 'EOF'
FROM node:18-alpine AS base

FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --only=production

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN echo "NODE_ENV=production" > .env.production
RUN echo "DATABASE_URL=./bluetag_loans.db" >> .env.production
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
RUN mkdir .next
RUN chown nextjs:nodejs .next
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=deps /app/node_modules ./node_modules
USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
CMD ["node", "server.js"]
EOF
```

### Step 4: Create Docker Compose
```bash
cat > docker-compose.yml << 'EOF'
version: '3.8'

services:
  bluetag-loans:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=./bluetag_loans.db
      - NEXT_PUBLIC_APP_URL=https://bluetagloans.co.za
      - PORT=3000
      - HOSTNAME=0.0.0.0
    volumes:
      - ./bluetag_loans.db:/app/bluetag_loans.db
      - ./drizzle:/app/drizzle
      - ./logs:/app/logs
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"
    networks:
      - bluetag-network

networks:
  bluetag-network:
    driver: bridge

volumes:
  db_data:
  logs:
EOF
```

### Step 5: Create Environment File
```bash
cat > .env.production << 'EOF'
NODE_ENV=production
DATABASE_URL=./bluetag_loans.db
NEXT_PUBLIC_APP_URL=https://bluetagloans.co.za
NEXTAUTH_URL=https://bluetagloans.co.za
PORT=3000
HOSTNAME=0.0.0.0
NEXTAUTH_SECRET=CHANGE-THIS-TO-A-SECURE-SECRET-IN-PRODUCTION
JWT_SECRET=CHANGE-THIS-TO-A-SECURE-JWT-SECRET-IN-PRODUCTION
NEXT_PUBLIC_COMPANY_NAME=BlueTag Loans
NEXT_PUBLIC_COMPANY_EMAIL=info@bluetagloans.co.za
NEXT_PUBLIC_COMPANY_PHONE=065 866 9404
EOF
```

### Step 6: Create Caddy Configuration
```bash
cat > Caddyfile << 'EOF'
bluetagloans.co.za, www.bluetagloans.co.za {
    reverse_proxy localhost:3000
    
    header {
        X-Frame-Options DENY
        X-Content-Type-Options nosniff
        X-XSS-Protection "1; mode=block"
        Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"
        -Server
    }
    
    encode gzip
    
    @api path /api/*
    rate_limit @api {
        zone api
        key {remote_host}
        events 100
        window 1m
    }
    
    @static path /_next/static/*
    header @static Cache-Control "public, max-age=31536000, immutable"
    
    log {
        output file /var/log/caddy/bluetagloans.log
        format json
    }
}
EOF
```

### Step 7: Create Migration Script
```bash
cat > vps-migration-script.sh << 'EOF'
#!/bin/bash
set -e

echo "🚀 Starting BlueTag Loans deployment..."

# Create backup
BACKUP_DIR="/opt/backups/wordpress-$(date +%Y%m%d-%H%M%S)"
mkdir -p $BACKUP_DIR
docker ps -a > $BACKUP_DIR/containers.txt

# Stop WordPress containers
WORDPRESS_CONTAINERS=$(docker ps --format "{{.Names}}" | grep -E "(wordpress|apache|php)" || true)
if [ ! -z "$WORDPRESS_CONTAINERS" ]; then
    echo "$WORDPRESS_CONTAINERS" | xargs -r docker stop
fi

# Install dependencies
npm ci --only=production

# Start application
docker-compose up -d --build

# Wait and test
sleep 30
curl -f http://localhost:3000/api/health || echo "Health check failed"

echo "✅ Deployment completed!"
EOF

chmod +x vps-migration-script.sh
```

## 🚀 **Now Run the Deployment**

After creating all files above, run:

```bash
# Install dependencies and build
npm install

# Run the migration
./vps-migration-script.sh
```

## 📋 **Alternative: Use Git Method**

If you prefer the Git approach:

1. **Push your local code to GitHub first**
2. **Then on VPS run:**
```bash
cd /opt/bluetag-loans
git clone https://github.com/YOUR-USERNAME/bluetag-loans.git .
npm ci --only=production
./vps-migration-script.sh
```

Which method would you prefer to use?
EOF
