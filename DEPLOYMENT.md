# Deployment Guide

This guide covers deploying the Money Manager Backend to various platforms.

## Prerequisites

1. MongoDB Atlas account and database URL
2. Git repository
3. Deployment platform account

---

## MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for all IPs)
5. Get your connection string:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/money-manager?retryWrites=true&w=majority
   ```

---

## Deploying to Render

1. **Create a new Web Service** on [Render](https://render.com)

2. **Connect your GitHub repository**

3. **Configure the service:**
   - **Name**: money-manager-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

4. **Add Environment Variables:**
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `NODE_ENV`: production

5. **Deploy** - Render will automatically deploy your app

6. **Get your URL** - Render provides a URL like:
   ```
   https://money-manager-backend.onrender.com
   ```

---

## Deploying to Railway

1. **Create a new project** on [Railway](https://railway.app)

2. **Deploy from GitHub repo**

3. **Add Environment Variables:**
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `PORT`: 5000
   - `NODE_ENV`: production

4. **Railway will auto-detect** Node.js and deploy

5. **Generate a domain** in the Settings tab

---

## Deploying to Heroku

1. **Install Heroku CLI:**
   ```bash
   npm install -g heroku
   ```

2. **Login to Heroku:**
   ```bash
   heroku login
   ```

3. **Create a new app:**
   ```bash
   heroku create money-manager-backend
   ```

4. **Set environment variables:**
   ```bash
   heroku config:set MONGODB_URI="your_mongodb_uri"
   heroku config:set NODE_ENV=production
   ```

5. **Deploy:**
   ```bash
   git push heroku main
   ```

6. **Open the app:**
   ```bash
   heroku open
   ```

---

## Deploying to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Create `vercel.json`** in your project root:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "server.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "server.js"
       }
     ]
   }
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Set environment variables** in Vercel dashboard:
   - `MONGODB_URI`
   - `NODE_ENV`

---

## Environment Variables

Make sure to set these on your deployment platform:

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/money-manager
PORT=5000
NODE_ENV=production
```

---

## Testing the Deployment

Once deployed, test your API:

```bash
# Replace with your deployment URL
curl https://your-app.com/

# Should return:
{
  "message": "Money Manager API running",
  "version": "1.0.0",
  "endpoints": { ... }
}
```

---

## CORS Configuration

If deploying the frontend to a different domain, update CORS in `server.js`:

```javascript
app.use(cors({
  origin: 'https://your-frontend-domain.com',
  credentials: true
}));
```

---

## Monitoring and Logs

- **Render**: Check logs in the dashboard
- **Railway**: View logs in the project dashboard
- **Heroku**: `heroku logs --tail`
- **Vercel**: View logs in the deployment dashboard

---

## Common Issues

### Database Connection Fails
- Check MongoDB Atlas IP whitelist
- Verify connection string is correct
- Ensure database user has proper permissions

### Port Issues
- Most platforms auto-assign PORT via environment variable
- Code uses `process.env.PORT || 5000`

### Build Failures
- Ensure `package.json` has all dependencies
- Check Node.js version compatibility

---

## Post-Deployment

1. Test all API endpoints
2. Monitor error logs
3. Set up error tracking (optional: Sentry)
4. Configure custom domain (optional)
5. Enable HTTPS (usually automatic)

---

## Updating the Deployment

### Automatic (GitHub Integration)
Most platforms auto-deploy on git push to main branch

### Manual
```bash
git add .
git commit -m "Update"
git push origin main
```

The platform will automatically redeploy.
