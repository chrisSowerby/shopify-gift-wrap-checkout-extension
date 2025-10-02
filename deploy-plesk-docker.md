# Deploy Gift Wrap App via Plesk Docker Admin

This approach uploads the Docker image to Plesk's main Docker interface and proxies requests from your domain.

## Step 1: Build Docker Image Locally

```bash
# Build the image
docker build -t gift-wrap-app-v2:latest .

# Save as tar file for upload
docker save gift-wrap-app-v2:latest > gift-wrap-app-v2.tar
```

## Step 2: Upload to Plesk Docker

1. **Access Plesk Server Admin Panel** (not domain panel)
2. Go to **Docker** extension
3. Click **"Upload Image"**
4. Upload `gift-wrap-app-v2.tar`
5. Wait for import to complete

## Step 3: Create Docker Container

In Plesk Docker admin:

1. **Create New Container** from `gift-wrap-app-v2:latest`
2. **Container Settings**:
   - **Name**: `gift-wrap-app-v2`
   - **Port Mapping**: `3000` → `random port` (e.g., 32769)
   - **Auto-restart**: Enabled

3. **Environment Variables**:
   ```
   NODE_ENV=production
   SHOPIFY_APP_URL=https://apps.chrissowerby.uk
   DATABASE_URL=file:./data/production.sqlite
   SHOPIFY_API_KEY=3737e4a4fbda43bd55994033ca639b4a
   SHOPIFY_API_SECRET=your_actual_secret_here
   SHOPIFY_API_SCOPES=read_checkouts,write_cart_transforms,write_checkouts,write_products
   SHOPIFY_API_SESSION_SECRET=your_32_character_random_string
   ```

4. **Volume Mounts** (for SQLite persistence):
   - **Host Path**: `/var/lib/docker/volumes/gift_wrap_data`
   - **Container Path**: `/app/data`

5. **Start Container**

## Step 4: Configure Domain Nginx

In your `apps.chrissowerby.uk` subscription:

1. Go to **Hosting Settings**
2. **Apache & nginx Settings**
3. Add to **nginx directives**:

```nginx
# Gift Wrap App V2 - replace 32769 with your actual mapped port
location / {
    proxy_pass http://127.0.0.1:32769;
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

**Important**: Replace `32769` with the actual port assigned by Plesk Docker.

## Step 5: Verify App Configuration

The app configuration should be automatically updated since we deployed with `npm run deploy --force`.

**Check the current settings:**
1. Run `npm run shopify app info` to verify URLs are correct
2. The app should show:
   - **Application URL**: `https://apps.chrissowerby.uk`
   - **Redirect URLs**: `https://apps.chrissowerby.uk/api/auth`

**If URLs need manual update:**
1. Go to Shopify Partner Dashboard
2. Navigate to your app → **App setup** or **Configuration**
3. Look for **App URL** or **Application URL** field
4. Update to: `https://apps.chrissowerby.uk`
5. Update **Allowed redirection URL(s)** to: `https://apps.chrissowerby.uk/api/auth`

## Step 6: Test Deployment

```bash
# Check if app responds
curl https://apps.chrissowerby.uk/

# Check health endpoint
curl https://apps.chrissowerby.uk/healthz
```

## Container Management via Plesk

- **View Logs**: Docker admin → Container → View Logs
- **Restart**: Docker admin → Container → Restart
- **Update**: Upload new image, stop old container, create new one
- **Monitor**: Check CPU/Memory usage in container stats

## Troubleshooting

**Container won't start**:
- Check environment variables are set correctly
- Verify SHOPIFY_API_SECRET is not empty
- Check container logs for specific errors

**502 Bad Gateway**:
- Confirm container is running and healthy
- Verify port mapping in nginx matches Docker port
- Check nginx configuration syntax

**App won't load in Shopify**:
- Verify SHOPIFY_APP_URL matches exactly
- Check SSL certificate is valid
- Ensure webhooks can reach the app

## File Structure (Not Needed)

Since we're using Plesk Docker admin, you don't need to upload any files to your domain directory - everything runs from the Docker container!

## Benefits of This Approach

✅ **Clean separation**: App runs in isolated container
✅ **Easy updates**: Just upload new Docker image
✅ **Resource monitoring**: Full container stats in Plesk
✅ **Simple routing**: App runs from domain root
✅ **Persistent data**: SQLite database survives container restarts
✅ **Auto-restart**: Container restarts automatically if it crashes