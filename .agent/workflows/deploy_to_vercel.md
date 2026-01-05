---
description: How to deploy the application to Vercel
---

# Deploying to Vercel

This workflow guides you through deploying your Next.js application to Vercel, the optimal hosting platform for Next.js.

## Prerequisites
- A GitHub, GitLab, or Bitbucket account.
- A [Vercel account](https://vercel.com/signup).
- The project pushed to a git repository.

## Steps

1.  **Push to Git**
    Ensure all your local changes are committed and pushed to your remote repository (GitHub/GitLab/etc.).
    ```bash
    git add .
    git commit -m "Final polish before deployment"
    git push origin main
    ```

2.  **Import Project in Vercel**
    - Go to your [Vercel Dashboard](https://vercel.com/dashboard).
    - Click **"Add New..."** -> **"Project"**.
    - Select your git provider and find the `swiss-motion` repository.
    - Click **"Import"**.

3.  **Configure Project**
    - **Framework Preset**: Next.js (should be auto-detected).
    - **Root Directory**: `./` (default).
    - **Build Command**: `next build` (default).
    - **Environment Variables**: If you used any `.env` variables (e.g., API keys), add them here.
      *(Currently, your project uses mostly static content, so this might not be needed unless you added sensitive keys).*

4.  **Deploy**
    - Click **"Deploy"**.
    - Wait for the build to complete. Vercel will build your project using the commands we verified locally.

5.  **Verify**
    - Once deployed, Vercel will provide a live URL (e.g., `swiss-motion.vercel.app`).
    - Visit the URL on your mobile and desktop to verify everything looks correct.

## Troubleshooting
- If the build fails on Vercel, check the "Logs" tab in the Vercel dashboard.
- Ensure your `package.json` scripts are correct (we verified `npm run build` locally).
