# Product Comparison Blocks Backend Deployment

## Production URLs

- Marketing site: `https://tetratrack.top`
- Backend app: `https://app.tetratrack.top`
- Support page: `https://tetratrack.top/support.html`
- Privacy policy: `https://tetratrack.top/privacy.html`

## Shopify app config

The app is configured for production with:

- `application_url = "https://app.tetratrack.top"`
- auth redirects on `app.tetratrack.top`
- compliance webhooks under `/webhooks/app/*`

## GitHub to VPS flow

1. Push this project to GitHub.
2. Clone the repo on the VPS.
3. Copy `.env.example` to `.env` and fill real values.
4. Install dependencies with `npm install`.
5. Run `npm run setup`.
6. Run `npm run build`.
7. Start the app with PM2 using `pm2 start ecosystem.config.cjs`.
8. Put Nginx or Caddy in front of the app for HTTPS on `app.tetratrack.top`.
9. Update the Shopify app version if URLs or config change.

## Local git commands

Run these from the backend app folder:

```powershell
cd "C:\Users\Aqib\Documents\New project\shopify-products\apps\product-comparison-tables\backend-app\pcb-backend"
```

### First push

```powershell
git init
git branch -M main
git remote add origin https://github.com/Qadeer89/product-comparison-blocks.git
git add .
git commit -m "Initial backend app setup"
git push -u origin main
```

### Future changes

```powershell
git add .
git commit -m "Describe your changes"
git push
```

### Pull latest changes

```powershell
git pull origin main
```

### Check status

```powershell
git status
git remote -v
```

## VPS deploy commands

Assuming Ubuntu and app path `/var/www/product-comparison-blocks`:

```bash
git clone https://github.com/Qadeer89/product-comparison-blocks.git /var/www/product-comparison-blocks
cd /var/www/product-comparison-blocks
cp .env.example .env
npm install
npm run setup
npm run build
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

## Required production environment values

At minimum, configure:

- `SHOPIFY_API_KEY`
- `SHOPIFY_API_SECRET`
- `SCOPES`
- `SHOPIFY_APP_URL=https://app.tetratrack.top`
- `DATABASE_URL=file:./prisma/prod.sqlite`
- `NODE_ENV=production`
- `PORT=3000`

## Suggested reverse proxy setup

Point `app.tetratrack.top` to the VPS and terminate SSL with Nginx or Caddy.
Proxy traffic to the Node app running on an internal port.

### Nginx example

```nginx
server {
    listen 80;
    server_name app.tetratrack.top;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

After Nginx is working, issue SSL with Certbot for `app.tetratrack.top`.

## GitHub deploy checklist

1. Create a GitHub repo for this backend app.
2. Push the contents of this folder.
3. On the VPS:
   - install Node 20+
   - install PM2
   - clone the repo
   - create the `.env`
   - run `npm install`
   - run `npm run setup`
   - run `npm run build`
   - run `pm2 start ecosystem.config.cjs`
   - confirm app responds on port `3000`
4. Point `app.tetratrack.top` DNS to the VPS IP.
5. Add SSL and reverse proxy rules.

## Review-critical checks

Before App Store submission, verify:

1. `https://app.tetratrack.top` loads over valid HTTPS
2. auth redirects complete successfully
3. compliance webhooks are registered
4. webhook HMAC verification passes
5. theme extension is included in the same Shopify app
