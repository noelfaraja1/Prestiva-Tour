# Royal Tour East Africa 2027 - Deployment Guide

## Pre-Deployment Checklist

- [ ] All tests passing (backend, frontend, mobile)
- [ ] Environment variables configured
- [ ] Database backups created
- [ ] SSL certificates generated
- [ ] CDN configured
- [ ] Backup systems verified
- [ ] Monitoring tools setup
- [ ] Email services configured
- [ ] Payment gateways tested
- [ ] API documentation updated

---

## Development to Production Pipeline

### 1. Local Development
```bash
# Clone repository
git clone https://github.com/royaltourafrica/royal-tour.git
cd royal-tour

# Setup backend
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve

# Setup frontend
cd ../frontend
npm install
npm run dev

# Setup mobile
cd ../mobile
flutter pub get
flutter run
```

### 2. Staging Deployment

```bash
# SSH into staging server
ssh ubuntu@staging.royaltoureastafrica.com

# Pull latest code
cd /var/www/royal-tour
git pull origin develop

# Backend deployment
cd backend
composer install --no-dev
php artisan migrate
php artisan config:cache
php artisan view:cache
php artisan route:cache

# Frontend deployment
cd ../frontend
npm install
npm run build

# Nginx restart
sudo systemctl restart nginx
```

### 3. Production Deployment

#### Infrastructure Setup (AWS)

```bash
# Launch EC2 instances
aws ec2 run-instances \
  --image-id ami-0c55b159cbfafe1f0 \
  --instance-type t3.large \
  --key-name royal-tour-key \
  --security-groups royal-tour-sg \
  --iam-instance-profile Name=royal-tour-role \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=royal-tour-api}]'

# Create RDS database
aws rds create-db-instance \
  --db-instance-identifier royal-tour-db \
  --db-instance-class db.t3.large \
  --engine mysql \
  --master-username admin \
  --master-user-password $(openssl rand -base64 32) \
  --allocated-storage 100 \
  --storage-type gp3 \
  --backup-retention-period 30 \
  --multi-az

# Create ElastiCache Redis
aws elasticache create-cache-cluster \
  --cache-cluster-id royal-tour-cache \
  --cache-node-type cache.t3.micro \
  --engine redis \
  --num-cache-nodes 2
```

#### SSL/TLS Certificate

```bash
# Using Let's Encrypt
sudo certbot certonly --standalone \
  -d royaltoureastafrica.com \
  -d api.royaltoureastafrica.com \
  -d admin.royaltoureastafrica.com

# Auto-renewal
sudo certbot renew --quiet
```

#### Application Deployment

```bash
# SSH into production server
ssh ubuntu@api.royaltoureastafrica.com

# Clone and setup
git clone --branch main https://github.com/royaltourafrica/royal-tour.git
cd royal-tour

# Backend setup
cd backend
composer install --no-dev --optimize-autoloader
cp .env.production .env
php artisan migrate --force
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Frontend build
cd ../frontend
npm install
npm run build
# Copy to CDN or web server

# Start services
pm2 start ecosystem.config.js
sudo systemctl restart nginx
```

#### Database Initialization

```bash
# Load schema
mysql -h royal-tour-db.xxxxx.rds.amazonaws.com \
  -u admin \
  -p royal_tour_ea_2027 < backend/database/schema.sql

# Seed initial data
php artisan db:seed --class=ProductionSeeder
```

---

## Continuous Integration/Deployment (CI/CD)

### GitHub Actions Workflow

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]
  pull_request:
    branches: [develop]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup PHP
        uses: shivammathur/setup-php@v2
        with:
          php-version: 8.1
      
      - name: Install dependencies
        run: cd backend && composer install
      
      - name: Run tests
        run: cd backend && php artisan test
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install frontend deps
        run: cd frontend && npm install
      
      - name: Build frontend
        run: cd frontend && npm run build
      
      - name: Run ESLint
        run: cd frontend && npm run lint

  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to AWS
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
        run: |
          # Deployment script
          bash scripts/deploy.sh
```

---

## Monitoring & Maintenance

### Application Monitoring

```bash
# Install monitoring agents
# New Relic
curl -Ls https://download.newrelic.com/install/newrelic-cli/scripts/install.sh | bash

# DataDog
DD_AGENT_MAJOR_VERSION=7 \
DD_API_KEY=xxx \
DD_SITE="datadoghq.com" \
bash -c "$(curl -L https://s3.amazonaws.com/dd-agent/scripts/install_script.sh)"

# PM2 Monitoring
pm2 install pm2-auto-pull
pm2 install pm2-logrotate
pm2 link {secret_key} {public_key}
```

### Log Aggregation

```bash
# ELK Stack Setup
# Deploy Elasticsearch
docker run -d \
  --name elasticsearch \
  -e "discovery.type=single-node" \
  -p 9200:9200 \
  -v elasticsearch_data:/usr/share/elasticsearch/data \
  docker.elastic.co/elasticsearch/elasticsearch:8.0.0

# Deploy Kibana
docker run -d \
  --name kibana \
  -p 5601:5601 \
  -e ELASTICSEARCH_HOSTS=http://elasticsearch:9200 \
  docker.elastic.co/kibana/kibana:8.0.0

# Deploy Logstash
docker run -d \
  --name logstash \
  -v /var/log/royal-tour:/var/log/royal-tour:ro \
  docker.elastic.co/logstash/logstash:8.0.0
```

### Health Checks

```bash
# API Health Check
curl https://api.royaltoureastafrica.com/health

# Database Health Check
curl https://api.royaltoureastafrica.com/admin/health/db

# Cache Health Check
curl https://api.royaltoureastafrica.com/admin/health/cache
```

---

## Backup & Recovery

### Database Backups

```bash
# Automated daily backups
0 2 * * * mysqldump -h royal-tour-db.xxxxx.rds.amazonaws.com \
  -u admin -p{password} royal_tour_ea_2027 | \
  gzip > /backups/db-$(date +\%Y\%m\%d).sql.gz

# S3 backup
0 3 * * * aws s3 cp /backups/db-$(date +\%Y\%m\%d).sql.gz \
  s3://royal-tour-backups/databases/
```

### Restore from Backup

```bash
# Download backup
aws s3 cp s3://royal-tour-backups/databases/db-20260611.sql.gz .

# Restore database
gunzip db-20260611.sql.gz
mysql -h royal-tour-db.xxxxx.rds.amazonaws.com \
  -u admin -p royal_tour_ea_2027 < db-20260611.sql
```

---

## Scaling & Performance

### Horizontal Scaling

```bash
# Auto Scaling Group for API servers
aws autoscaling create-auto-scaling-group \
  --auto-scaling-group-name royal-tour-api-asg \
  --launch-configuration-name royal-tour-lc \
  --min-size 2 \
  --max-size 10 \
  --desired-capacity 3 \
  --availability-zones us-east-1a us-east-1b us-east-1c

# Database Read Replicas
aws rds create-db-instance-read-replica \
  --db-instance-identifier royal-tour-db-replica \
  --source-db-instance-identifier royal-tour-db
```

### CDN Configuration

```bash
# CloudFront distribution for frontend
aws cloudfront create-distribution \
  --distribution-config file://cf-config.json

# Cache invalidation
aws cloudfront create-invalidation \
  --distribution-id E1234567890 \
  --paths "/*"
```

---

## Security Hardening

### SSL/TLS

```bash
# Generate strong DH parameters
openssl dhparam -out /etc/nginx/dhparam.pem 4096

# HSTS header
add_header Strict-Transport-Security "max-age=31536000" always;

# Security headers
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
```

### Firewall Configuration

```bash
# AWS Security Group
aws ec2 authorize-security-group-ingress \
  --group-id sg-12345678 \
  --protocol tcp \
  --port 443 \
  --cidr 0.0.0.0/0

aws ec2 authorize-security-group-ingress \
  --group-id sg-12345678 \
  --protocol tcp \
  --port 80 \
  --cidr 0.0.0.0/0

aws ec2 authorize-security-group-ingress \
  --group-id sg-12345678 \
  --protocol tcp \
  --port 3306 \
  --cidr 10.0.0.0/8
```

### Secrets Management

```bash
# AWS Secrets Manager
aws secretsmanager create-secret \
  --name royal-tour/db-password \
  --secret-string '{"username":"admin","password":"secure_password"}'

# Retrieve secrets
aws secretsmanager get-secret-value \
  --secret-id royal-tour/db-password
```

---

## Troubleshooting

### High CPU Usage

```bash
# Check process usage
top -b -n 1 | head -20

# PHP profiling
php -d display_errors=0 \
  -d error_reporting=32767 \
  -d max_execution_time=0 \
  -dxdebug.profiler_enable=1 \
  artisan command
```

### Database Issues

```bash
# Check slow queries
mysql> SET GLOBAL slow_query_log = 'ON';
mysql> SET GLOBAL long_query_time = 2;

# Monitor connections
mysql> SHOW PROCESSLIST;

# Check table sizes
mysql> SELECT table_name, 
    ROUND(((data_length + index_length) / 1024 / 1024), 2) AS size_mb
  FROM information_schema.tables
  WHERE table_schema = 'royal_tour_ea_2027'
  ORDER BY size_mb DESC;
```

### Memory Leaks

```bash
# Monitor memory
free -h

# Check PHP memory usage
ps aux | grep php

# Restart services
sudo systemctl restart php-fpm
sudo systemctl restart nginx
```

---

## Disaster Recovery Plan

### Data Center Failure

1. **Failover to backup region**:
```bash
# Promote read replica to master
aws rds promote-read-replica \
  --db-instance-identifier royal-tour-db-replica
```

2. **Update DNS records**:
```bash
# Point to backup infrastructure
aws route53 change-resource-record-sets \
  --hosted-zone-id Z1234567890ABC \
  --change-batch file://dns-failover.json
```

3. **Restore from backups**:
```bash
# AWS S3 restore
aws s3 sync s3://royal-tour-backups/latest \
  /var/lib/royal-tour/
```

---

## Post-Deployment Verification

```bash
# Health checks
curl -I https://api.royaltoureastafrica.com
curl -I https://royaltoureastafrica.com
curl -I https://admin.royaltoureastafrica.com

# Database connectivity
mysql -h royal-tour-db.xxxxx.rds.amazonaws.com \
  -u admin -p royal_tour_ea_2027 -e "SELECT 1;"

# Cache connectivity
redis-cli -h royal-tour-cache.xxxxx.ng.0001.use1.cache.amazonaws.com ping

# Payment gateway testing
# Test with sandbox credentials

# Email service
php artisan tinker
Mail::raw('Test', fn($m) => $m->to('test@example.com')->send());
```

---

**Last Updated**: June 11, 2026
**Version**: 1.0.0
**Maintained By**: Royal Tour DevOps Team
