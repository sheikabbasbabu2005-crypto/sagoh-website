# SAGOH Website

A fresh four-page React + Vite website for SAGOH.

## Pages
- Home (`/`)
- About Us (`/about`)
- Our Impact (`/impact`)
- Get Involved (`/get-involved`)

The Get Involved page includes the contact section. The four pillars are Give (கொடுப்போம்), Teach (கற்பிப்போம்), Support (ஆதரிப்போம்), and Connect (இணைப்போம்).

## Run on your Mac

1. Install Node.js LTS from https://nodejs.org if you do not already have it.
2. Extract this ZIP.
3. Open the extracted `sagoh-website` folder in VS Code.
4. In VS Code, choose Terminal → New Terminal.
5. Run:

   ```bash
   npm install
   npm run dev
   ```

6. Open the local address shown in the terminal (usually http://localhost:5173).

## Publish free with Vercel

1. Create/sign in to GitHub and create a new repository named `sagoh-website`.
2. In VS Code terminal, from this project folder, run:

   ```bash
   git init
   git add .
   git commit -m "Create SAGOH website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/sagoh-website.git
   git push -u origin main
   ```

   Replace `YOUR-USERNAME` with your GitHub username.

3. Sign in at https://vercel.com using GitHub.
4. Choose **Add New → Project**, import `sagoh-website`, and click **Deploy**.
5. Vercel detects Vite automatically. The free `*.vercel.app` address will be public.

## Publish later edits

Edit the files in VS Code, then run:

```bash
git add .
git commit -m "Update SAGOH website"
git push
```

Vercel automatically builds and publishes the new version. You can preview the deployment in Vercel before sharing it.

## Before launch
- Replace `hello@sagoh.org` with SAGOH's confirmed contact email if different.
- Replace sample social links with official SAGOH profiles.
- The contact link currently opens the visitor's email app; it does not store submissions in a database.
- This is a placeholder/early-community website. It does not claim the SAGOH app is already available.
- The generated hero photo is included locally in `public/images/teacher-students.jpg`.
