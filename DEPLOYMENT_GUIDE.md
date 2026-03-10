# Deployment Guide

Complete guide to deploy the Car Wash Center application to production.

## Table of Contents
1. [Backend Deployment](#backend-deployment)
2. [Frontend Deployment](#frontend-deployment)
3. [Database Setup](#database-setup)
4. [Security Checklist](#security-checklist)
5. [Monitoring & Maintenance](#monitoring--maintenance)

---

## Backend Deployment

### Option 1: Deploy to Heroku (Easiest)

#### Prerequisites
- Heroku account
- Heroku CLI installed
- Git installed

#### Steps

1. **Initialize Git Repository**
```bash
cd backend
git init
```

2. **Create Heroku App**
```bash
heroku login
heroku create your-app-name
```

3. **Add Remote & Configure**
```bash
heroku addons:create cleardb:ignite
```

4. **Set Environment Variables**
```bash
heroku config:set JWT_SECRET=your_secret_key
heroku config:set NODE_ENV=production
```

5. **Deploy**
```bash
git add .
git commit -m "Initial commit"
git push heroku main
```

Your backend is now live at: `https://your-app-name.herokuapp.com`

---

### Option 2: Deploy to DigitalOcean (Recommended)

#### Prerequisites
- DigitalOcean account
- SSH key configured
- Droplet created (Ubuntu 20.04+)

#### Steps

1. **SSH into Droplet**
```bash
ssh root@your_droplet_ip
```

2. **Update System**
```bash
apt update && apt upgrade -y
```

3. **Install Node.js**
```bash
curl -sL https://deb.nodesource.com/setup_16.x | sudo -E bash -
apt install -y nodejs
```

4. **Install MySQL**
```bash
apt install -y mysql-server
mysql_secure_installation
```

5. **Clone Your Repository**
```bash
cd /var/www
git clone https://github.com/your-repo.git
cd your-repo/backend
```

6. **Install Dependencies**
```bash
npm install --production
```

7. **Create .env File**
```bash
nano .env
```

Add production environment variables.

8. **Install PM2**
```bash
npm install -g pm2
pm2 start server.js --name "carwash-api"
pm2 startup
pm2 save
```

9. **Install & Configure Nginx**
```bash
apt install -y nginx

# Create Nginx config
nano /etc/nginx/sites-available/default
```

Add:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

10. **Enable SSL (Let's Encrypt)**
```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d your-domain.com
```

---

### Option 3: Deploy to AWS EC2

#### Steps (Simplified)

1. **Launch EC2 Instance**
   - Ubuntu 20.04 LTS
   - t2.micro (free tier)
   - Security group: Allow SSH (22), HTTP (80), HTTPS (443)

2. **Connect via SSH**
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

3. **Install Node.js and MySQL**
```bash
curl -sL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt install -y nodejs mysql-server
```

4. **Follow DigitalOcean steps from above (steps 5-10)**

---

## Frontend Deployment

### Option 1: Deploy to Netlify (Easiest)

#### Steps

1. **Build Frontend**
```bash
cd frontend
npm run build
```

2. **Connect Git Repository**
   - Go to https://netlify.com
   - Click "New site from Git"
   - Select GitHub/GitLab/Bitbucket
   - Select your repository

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

4. **Set Environment Variables**
   - Go to Site settings → Build & deploy → Environment
   - Add `VITE_API_URL`: `https://your-backend-url.com/api`

5. **Deploy**
   - Netlify automatically deploys when you push to main branch

Your frontend is now live at: `https://your-site.netlify.app`

---

### Option 2: Deploy to Vercel (Recommended)

#### Steps

1. **Push to GitHub**
```bash
git push origin main
```

2. **Connect Vercel**
   - Go to https://vercel.com
   - Click "Import Project"
   - Select your GitHub repository

3. **Configure Build Settings**
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Set Environment Variables**
   - `VITE_API_URL`: `https://your-backend-url.com/api`

5. **Deploy**
   - Click "Deploy"
   - Your site is live on vercel.app domain

---

### Option 3: Deploy to Your Own Server

#### Steps

1. **Build Frontend**
```bash
cd frontend
npm run build
```

2. **Upload dist folder**
   - Upload entire `dist` folder to your server's web directory
   - Common locations: `/var/www/html`, `/home/user/public_html`

3. **Configure Web Server**

**Nginx:**
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/your-app/dist;
    
    location / {
        try_files $uri /index.html;
    }
}
```

**Apache:**
```apache
<Directory /var/www/your-app/dist>
    RewriteEngine On
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
</Directory>
```

4. **Enable HTTPS**
```bash
certbot --nginx -d your-domain.com  # For Nginx
certbot --apache -d your-domain.com  # For Apache
```

---

## Database Setup

### Production MySQL Setup

1. **Create Dedicated Database User**
```sql
CREATE USER 'carwash_user'@'localhost' IDENTIFIED BY 'strong_password_123';
GRANT ALL PRIVILEGES ON car_wash_db.* TO 'carwash_user'@'localhost';
FLUSH PRIVILEGES;
```

2. **Import Schema**
```bash
mysql -u carwash_user -p car_wash_db < schema.sql
```

3. **Backup Strategy**
```bash
# Daily backup
mysqldump -u carwash_user -p car_wash_db > backup_`date +%Y%m%d`.sql

# Or use automated tools like:
# - MySQL Workbench
# - Percona XtraBackup
# - AWS RDS automated backups
```

### Cloud Database (Recommended for Production)

**AWS RDS:**
1. Create RDS instance (MySQL 8.0+)
2. Configure Security Groups
3. Update backend `.env` with RDS endpoint
4. Restore database schema

**AWS RDS Connection String:**
```
DB_HOST=mydb.c9akciq32.us-east-1.rds.amazonaws.com
DB_USER=admin
DB_PASSWORD=your_password
DB_NAME=car_wash_db
DB_PORT=3306
```

---

## Security Checklist

### Backend Security

- [ ] JWT_SECRET is strong and unique
- [ ] CORS_ORIGIN set to frontend domain only
- [ ] NODE_ENV set to 'production'
- [ ] Database user has limited privileges
- [ ] SQL injection prevention (parameterized queries) ✓
- [ ] Rate limiting implemented
- [ ] HTTPS/SSL enabled
- [ ] Secrets not in code (using .env)
- [ ] Dependencies updated and audited
- [ ] Error details not exposed in responses
- [ ] CSRF protection if applicable
- [ ] Input validation on all endpoints
- [ ] Logs monitored for suspicious activity

### Frontend Security

- [ ] No API keys in code ✓
- [ ] Environment variables not exposed
- [ ] HTTPS enabled
- [ ] Content Security Policy headers
- [ ] Only communicate over HTTPS
- [ ] Dependencies audited for vulnerabilities
- [ ] No sensitive data in localStorage

### Database Security

- [ ] Strong passwords for database users
- [ ] Database backups automated
- [ ] Database not publicly accessible
- [ ] Firewall rules restrict access
- [ ] Regular security updates applied
- [ ] Binary logging enabled for recovery
- [ ] Principle of least privilege applied

### Deployment Security

- [ ] SSH keys for server authentication
- [ ] Firewall configured (only needed ports open)
- [ ] DDoS protection enabled
- [ ] Regular security patches applied
- [ ] Intrusion detection enabled
- [ ] Access logs monitored
- [ ] Automated vulnerability scanning

---

## Monitoring & Maintenance

### Application Monitoring

**Set up Error Tracking:**

1. **Sentry (Recommended)**
```bash
# Backend
npm install @sentry/node
```

```javascript
// In server.js
const Sentry = require("@sentry/node");
Sentry.init({ dsn: "YOUR_SENTRY_DSN" });
```

2. **Loggly**
   - Cloud-based log management
   - Real-time alerting
   - Easy setup

3. **New Relic**
   - Full stack APM
   - Performance monitoring
   - Cost: Free tier available

### Performance Monitoring

- Monitor response times
- Track error rates
- Check database query performance
- Monitor server CPU/Memory usage
- Monitor bandwidth usage

### Regular Maintenance

**Daily:**
- Check error logs
- Monitor uptime
- Check backup completion

**Weekly:**
- Review security logs
- Check for updates
- Performance analysis

**Monthly:**
- Update dependencies
- Security audit
- Database optimization
- Disaster recovery test

---

## Automatic Deployments (CI/CD)

### Using GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy Backend
        run: |
          # Your deployment commands
      - name: Deploy Frontend
        run: |
          # Your deployment commands
```

---

## Troubleshooting Production Issues

### Application Not Starting

1. Check PM2 logs: `pm2 logs`
2. Check environment variables: `pm2 env carwash-api`
3. Check port availability: `netstat -tlnp | grep 5000`

### Database Connection Issues

1. Test connection: `mysql -u user -p -h host`
2. Check firewall rules
3. Verify credentials
4. Check database status

### Performance Issues

1. Check server resources: `top`, `df`
2. Analyze database queries
3. Enable caching
4. Optimize images/assets
5. Use CDN for static files

### SSL/HTTPS Issues

1. Check certificate validity: `certbot certificates`
2. Renew if needed: `certbot renew`
3. Check Nginx configuration
4. Test with: `https://www.ssllabs.com`

---

## Rollback Procedure

If deployment fails:

```bash
# PM2 Rollback
pm2 restart carwash-api
pm2 restart all

# Git Rollback
git revert HEAD~1
git push
```

---

## Domain & DNS Setup

### Configure Domain

1. Purchase domain from registrar (GoDaddy, Namecheap, etc.)
2. Point domain to server:
   - A Record: `your-domain.com` → `server-ip`
   - CNAME Record: `www.your-domain.com` → `your-domain.com`
3. Wait for DNS propagation (24-48 hours)

### DNS Configuration Example

```
Type    Name            Value
----    ----            -----
A       your-domain.com 192.0.2.1
CNAME   www             your-domain.com
MX      @               mail.your-domain.com (if using email)
```

---

## Advanced Deployment

### Load Balancing

For high traffic, use:
- Nginx/HAProxy
- AWS Load Balancer
- CloudFlare Load Balancing

### Database Replication

For reliability:
- MySQL Replication
- AWS RDS Multi-AZ
- Managed database services

### Caching Layer

For performance:
- Redis
- Memcached
- CloudFlare Caching

---

## Backup & Recovery

### Automated Backup Strategy

```bash
#!/bin/bash
# backup.sh
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups"

mysqldump -u carwash_user -p$MYSQL_PASS car_wash_db | gzip > $BACKUP_DIR/db_$DATE.sql.gz

# Keep only last 30 days
find $BACKUP_DIR -type f -mtime +30 -delete
```

Schedule with cron:
```bash
0 2 * * * /path/to/backup.sh
```

---

## Cost Estimation

### Typical Monthly Costs

- **Backend Hosting** (DigitalOcean): $4-12/month
- **Frontend Hosting** (Netlify/Vercel): Free-$19/month
- **Database** (AWS RDS): $10-50/month
- **Domain**: $10-15/year
- **SSL Certificate**: Free (Let's Encrypt)
- **Email**: $5-10/month (optional)

**Total: $20-80/month** for small to medium usage

---

## Support & Resources

- [Heroku Deployment](https://devcenter.heroku.com/)
- [DigitalOcean Tutorials](https://www.digitalocean.com/community/tutorials)
- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Docs](https://vercel.com/docs)
- [AWS Documentation](https://docs.aws.amazon.com/)

---

**Version:** 1.0.0 | **Last Updated:** February 2026
