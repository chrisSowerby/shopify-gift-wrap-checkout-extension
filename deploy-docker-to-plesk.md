# Deploying Gift Wrap App to Plesk with Docker

## Prerequisites

1. **Plesk Docker Extension**: Ensure Docker extension is installed in Plesk
2. **Domain Setup**: `https://apps.chrissowerby.uk` configured in Plesk
3. **Reverse Proxy**: Configure Plesk to proxy all traffic to Docker container

## Step 1: Upload Files to Plesk

Upload these files to your Plesk domain directory:

```
gift-wrap-app-v2/
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .env.docker
├── package.json
├── package-lock.json
├── app/
├── prisma/
├── public/
├── extensions/
└── ... (all source files)
```

## Step 2: Configure Environment

1. **Copy environment template**:
   ```bash
   cp .env.docker .env.docker.local
   ```

2. **Update `.env.docker.local` with your actual values**:
   ```bash
   SHOPIFY_API_SECRET=your_actual_secret_here
   SHOPIFY_API_SESSION_SECRET=your_32_char_random_string_here
   ```

## Step 3: Configure Plesk Reverse Proxy

In Plesk control panel:

1. Go to **Hosting Settings** for your domain
2. Add **Apache & nginx Settings**
3. Add this to nginx configuration:

```nginx
location / {
    proxy_pass http://localhost:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-Host $host;
    proxy_set_header X-Forwarded-Port $server_port;

    proxy_read_timeout 300;
    proxy_connect_timeout 300;
    proxy_send_timeout 300;
}
```

## Step 4: Build and Deploy with Docker

1. **Build the Docker image**:
   ```bash
   docker build -t gift-wrap-app-v2 .
   ```

2. **Run with Docker Compose**:
   ```bash
   docker-compose --env-file .env.docker.local up -d
   ```

## Step 5: Update Shopify Partner Dashboard

1. Go to: https://partners.shopify.com/4522351/apps/284091809793/overview
2. Update **App URL** to: `https://apps.chrissowerby.uk`
3. Update **Redirect URLs** to: `https://apps.chrissowerby.uk/api/auth`
4. Save changes

## Step 6: Health Check

Test your deployment:

```bash
# Check container status
docker ps

# Check app health
curl https://apps.chrissowerby.uk/healthz

# View container logs
docker logs gift-wrap-app-v2
```

## Container Management

```bash
# Stop the app
docker-compose down

# Update and restart
docker-compose pull
docker-compose up -d

# View logs
docker-compose logs -f
```

## Troubleshooting

- **502 Bad Gateway**: Check if container is running (`docker ps`)
- **404 Not Found**: Verify nginx proxy configuration
- **App Won't Load**: Check SHOPIFY_API_SECRET and session secret are set
- **Database Issues**: SQLite data persists in Docker volume `gift_wrap_data`

## File Structure After Deployment

```
/apps.chrissowerby.uk/
├── gift-wrap-app-v2/           # Your app files
│   ├── docker-compose.yml
│   ├── .env.docker.local       # Your secrets
│   └── ... (app files)
└── (space for future apps)
```

## URLs After Deployment

- **App URL**: `https://apps.chrissowerby.uk`
- **Auth URL**: `https://apps.chrissowerby.uk/api/auth`
- **Health Check**: `https://apps.chrissowerby.uk/healthz`