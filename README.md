# HR CENTER 2.0 — Project Starter

Starter frontend for the new HR CENTER 2.0. The existing Apps Script system remains untouched during development.

## Stack
- React + Vite
- GitHub Pages (frontend hosting)
- Supabase (planned backend, database, auth and storage)
- html5-qrcode (camera-based QR scanning)

## 1. Create the GitHub repository
1. Sign in to your personal GitHub account.
2. Create a repository named **hr-center-2**.
3. For GitHub Free + GitHub Pages, this starter assumes a **Public** repository.
4. Do not commit employee data, credentials, exports, or confidential company files.

## 2. Run locally
Install Node.js LTS, then open this folder in VS Code terminal:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Camera access is generally allowed on localhost.

## 3. Push to GitHub
Create an empty repository named `hr-center-2`, then run:

```bash
git init
git add .
git commit -m "Initial HR CENTER 2.0 scaffold"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/hr-center-2.git
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` with your GitHub username.

## 4. Enable GitHub Pages
1. Open repository Settings → Pages.
2. Under Build and deployment, choose **GitHub Actions**.
3. Pushes to `main` will trigger `.github/workflows/deploy.yml`.
4. Expected URL: `https://YOUR_GITHUB_USERNAME.github.io/hr-center-2/`.

If the repository name changes, update `base` in `vite.config.js` to `/<new-repository-name>/`.

## 5. Supabase setup (next milestone)
1. Create a Supabase project.
2. Copy Project URL and publishable/anon key into `.env.local` using `.env.example`.
3. Never put a `service_role` or secret key in this frontend.
4. Design tables, RLS policies and server-side functions before connecting real employee data.

`.env.local` is ignored by Git and must not be committed.

## 6. QR scanner test
The dashboard includes a QR scanner test component. Deploy on HTTPS or run on localhost, click **เปิดกล้อง**, and grant browser camera permission. It requests the environment-facing camera where available.

## Important security and migration notes
- This is a UI and deployment scaffold, not a production HR system.
- Login, authorization, database schema, approval rules, audit trail, backups and migration are not implemented yet.
- Do not connect real employee data until access-control policies and server-side authorization have been reviewed and tested.
- Keep the existing Apps Script HR CENTER operational until the new system passes acceptance testing.
- GitHub Pages serves public static assets. Never put secrets or private HR data in the repository or build output.
