# Developer Portfolio Demo

Welcome to the **Developer Portfolio** project! 🚀

This repository contains the source code for a modern, interactive portfolio website built with React and Three.js. This project is a companion to the YouTube tutorial: **"How to Host a Static Page via GitHub Pages"**.

## 📺 About the Tutorial

In this tutorial, you will learn how to:
1.  Set up a React project with Vite.
2.  Create a stunning 3D portfolio.
3.  Deploy your static site directly to **GitHub Pages** for free!

## ✨ Features

-   **3D Visuals:** Powered by `Three.js` and `@react-three/fiber`.
-   **Smooth Animations:** Implemented with `Framer Motion`.
-   **Responsive Design:** Styled using `Tailwind CSS`.
-   **Fast Development:** Built with `Vite`.

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your computer.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/kk-dev-portfolio.git
    cd kk-dev-portfolio
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

    Open your browser and navigate to the local URL (typically `http://localhost:5173`).

## 📦 Building for Production

To create an optimized production build:

```bash
npm run build
```

This command generates a `dist` folder containing the static files ready for deployment.

## 🌐 Deploying to GitHub Pages

To deploy this project:

1.  Update `vite.config.js` with your repository name in the `base` property:
    ```js
    export default defineConfig({
      base: '/your-repo-name/', // Replace 'your-repo-name' with your actual repository name
      plugins: [react()],
    })
    ```
2.  Push your code to GitHub.
3.  Configure your repository settings on GitHub to deploy from the `gh-pages` branch (or follow the specific steps in the tutorial for automated deployment).
4. Use the [Deployment.md](Deployment.md) file for Exact steps of deployment.

## 🛠️ Tech Stack

-   [React](https://react.dev/)
-   [Vite](https://vitejs.dev/)
-   [Tailwind CSS](https://tailwindcss.com/)
-   [Three.js](https://threejs.org/)
-   [Framer Motion](https://www.framer.com/motion/)

---

Enjoy building and deploying your portfolio! Don't forget to like and subscribe to the channel for more tutorials. 🎉
