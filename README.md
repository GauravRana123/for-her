# Falling in Love - Digital Love Letter

A romantic digital love letter portfolio with a cozy cafÃ© aesthetic.

## Deployment to Vercel

This project is optimized for deployment on [Vercel](https://vercel.com/).

### Steps to Deploy:

1.  **Connect to GitHub/GitLab/Bitbucket:**
    Push your code to a repository on one of these platforms.
2.  **Import to Vercel:**
    - Go to [Vercel Dashboard](https://vercel.com/dashboard).
    - Click **"Add New"** -> **"Project"**.
    - Select your repository.
3.  **Configure Project:**
    - Vercel should automatically detect **Vite** as the framework.
    - **Build Command:** `npm run build`
    - **Output Directory:** `dist`
4.  **Environment Variables:**
    - If you are using any API keys (like `GEMINI_API_KEY`), add them in the **"Environment Variables"** section of the Vercel project settings.
5.  **Deploy:**
    - Click **"Deploy"**.

### SPA Routing

A `vercel.json` file has been added to ensure that client-side routing (React Router) works correctly when users refresh the page or visit sub-routes directly.
