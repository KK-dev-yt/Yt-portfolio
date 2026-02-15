# 🚀 Deploy Vite + React Project to GitHub Pages

This guide explains how to deploy a Vite + React project to GitHub Pages.

---

## 📦 Step 1 — Install gh-pages

```bash
npm install gh-pages --save-dev
````

---

## 🔧 Step 2 — Update vite.config.js

Open `vite.config.js` and add your repository name inside `base`.

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/test-repo/',
})
```

⚠️ Replace `test-repo` with your exact GitHub repository name.

---

## 🌍 Step 3 — Update package.json

### Add homepage

```json
"homepage": "https://KK-dev-yt.github.io/test-repo",
```

⚠️ Format:

```
https://YOUR_USERNAME.github.io/REPO_NAME
```

---

### Add deploy scripts inside "scripts"

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

---

## 🏗 Step 4 — Build the Project

```bash
npm run build
```

---

## 🗂 Step 5 — Initialize Git (if not already)

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/KK-dev-yt/test-repo.git
git push -u origin main
```

⚠️ Make sure the remote URL matches your actual repository.

---

## 🚀 Step 6 — Deploy

```bash
npm run deploy
```

This will:

* Build the project
* Create a `gh-pages` branch
* Push the `dist` folder to GitHub

---

## ⚙️ Step 7 — Enable GitHub Pages

Go to:

```
GitHub → Repository → Settings → Pages
```

Under **Source**:

* Select: `Deploy from branch`
* Branch: `gh-pages`
* Folder: `/ (root)`

Save.

---

## 🌐 Your Site Will Be Live At:

```
https://KK-dev-yt.github.io/test-repo/
```

---

## ❗ Common Errors

### 404 on CSS or JS

Make sure:

* `base` in `vite.config.js` matches repo name
* `homepage` matches deployment URL
* You rebuilt after changing config

Then run:

```bash
npm run build
npm run deploy
```
