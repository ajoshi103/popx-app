# PopX App

A React app for the PopX onboarding flow — 4 screens: Welcome, Login, Create Account, Account Settings.

## Run Locally

```bash
npm install
npm start
```

## Deploy to GitHub + Netlify

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial PopX app"
```
Go to https://github.com/new, create a repo named `popx-app`, then:
```bash
git remote add origin https://github.com/YOUR_USERNAME/popx-app.git
git branch -M main
git push -u origin main
```

### Step 2 — Deploy on Netlify
1. Go to https://app.netlify.com → **Add new site** → **Import from Git**
2. Connect GitHub and select `popx-app`
3. Set:
   - **Build command**: `npm run build`
   - **Publish directory**: `build`
4. Click **Deploy site**

Your live URL will be something like `https://popx-app.netlify.app` 🎉
