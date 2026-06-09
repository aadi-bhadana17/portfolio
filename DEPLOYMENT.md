# Deployment to GitHub Pages

Follow these step-by-step instructions to deploy your React + Vite portfolio to GitHub Pages.

## Prerequisites
Ensure your project is pushed to a GitHub repository. If you haven't done that yet, run:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git
git push -u origin main
```

## Step 1: Update `vite.config.js`
If you are deploying to `https://<USERNAME>.github.io/<REPO>/`, you must set the `base` path in `vite.config.js`. 

Open `vite.config.js` and add the `base` property:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/YOUR_REPOSITORY_NAME/', // <-- ADD THIS LINE
})
```
*(Note: If you are deploying to a custom domain or a user site like `https://<USERNAME>.github.io/`, you can skip this step or set `base: '/'`)*

## Step 2: Install `gh-pages` Package
Install the `gh-pages` npm package as a development dependency. This tool handles creating the `gh-pages` branch and pushing the built assets to it.
```bash
npm install gh-pages --save-dev
```

## Step 3: Update `package.json`
Add the `predeploy` and `deploy` scripts to your `package.json`. 

Open `package.json` and modify the `"scripts"` section:
```json
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
```

## Step 4: Deploy!
Run the deployment script. This will automatically build your app (`predeploy`) and push the `dist/` folder to the `gh-pages` branch (`deploy`).
```bash
npm run deploy
```

## Step 5: Configure GitHub Settings
1. Go to your repository on GitHub.
2. Click on **Settings** > **Pages** (on the left sidebar).
3. Under **Build and deployment**, ensure the **Source** is set to `Deploy from a branch`.
4. Under **Branch**, select `gh-pages` and `/ (root)`, then click **Save**.

Within a few minutes, your portfolio will be live at:
`https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/`
