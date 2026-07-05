# 🤓 Seriously Dorky — Premium Matte Stickers

Welcome to the **Seriously Dorky** frontend repository! This is a modern, responsive, and highly interactive landing page/storefront designed for selling premium matte vinyl stickers. 

Built using **HTML5**, **Vanilla JavaScript**, and **Tailwind CSS v4 (CLI)**, this project features a dark/light mode toggle, a custom draggable sticker collage, an interactive product slider, and seamless micro-animations.

---

## 📂 Project Structure

```text
seriously-dorky/
├── assets/
│   ├── css/
│   │   ├── input.css        # Source Tailwind CSS & custom CSS definitions
│   │   └── output.css       # Compiled CSS (referenced in index.html)
│   ├── images/              # Image assets (stickers, logos, layout graphics)
│   └── js/
│       └── custom.js        # Core interaction logic (theme toggle, draggable elements, sliders)
├── index.html               # Main landing page HTML structure
├── package.json             # NPM dependencies & scripts (Tailwind v4 compilation)
├── package-lock.json        # Locked dependency versions
└── .gitignore               # Ignored files (node_modules/)
```

---

## 🛠️ Prerequisites

Before setting up the project, make sure you have the following installed on your local machine:

1. **[Node.js](https://nodejs.org/)** (v18.0.0 or higher recommended)
2. **[npm](https://www.npmjs.com/)** (comes bundled with Node.js)
3. A local development server extension/tool (like VS Code's **Live Server** or `npx http-server`)

---

## 🚀 Setup & Installation (New System Setup)

Follow these step-by-step instructions to get the project running locally on a new machine.

### Step 1: Clone the Repository
Clone the repository to your local machine using Git:
```bash
git clone <repository-url>
cd seriously-dorky
```

### Step 2: Install Dependencies
Install Tailwind CSS v4 and the CLI tools configured in `package.json`:
```bash
npm install
```

### Step 3: Run Tailwind CSS Compilation
To watch for CSS changes or build the production stylesheet, use the pre-configured npm scripts:

* **For Development (Watch Mode):**
  This command will monitor `assets/css/input.css` and your HTML structure, automatically compiling any utility classes into `assets/css/output.css` whenever you save changes:
  ```bash
  npm run watch
  ```

* **For Production Build:**
  Compiles and minifies the CSS for production use:
  ```bash
  npm run build
  ```

---

## 🌐 Running Locally

Since this is a static frontend project, you need a local server to view it properly (especially to prevent CORS or path resolution issues for local modules/assets). 

Here are the easiest ways to launch the site:

### Option A: VS Code Live Server (Recommended)
1. Open the project folder in VS Code.
2. Install the **Live Server** extension by Ritwick Dey.
3. Click the **Go Live** button in the status bar (bottom right), or right-click `index.html` and select **Open with Live Server**.

### Option B: Node static server (Zero-install)
Run a local server instantly using npm without installing any global packages:
```bash
npx http-server -p 3000
```
Then, open `http://localhost:3000` in your web browser.

---

## ⚡ Tech Stack & Features

* **Tailwind CSS v4:** Modern styling utilizing CSS-first configuration and `@import "tailwindcss"` in `assets/css/input.css`.
* **Interactive Collage:** Click and drag sticker cards on the hero banner with real-time rotation, drag physics, and smooth spring limits.
* **Obsessing Slider:** A custom draggable showcase slider that feels snappy on desktop (mouse drag) and mobile (touch swipe).
* **System-Aware Dark Mode:** Automatically detects system preferences and allows manual overrides, storing user preference in `localStorage`.
* **Smooth Micro-Animations:** Tailored easing curves and interactive hover effects across buttons, logo, and search elements.

> [!NOTE]
> All primary styling edits should be done in `assets/css/input.css` using standard CSS variable definitions in the `@theme` block or custom utility classes. Do not modify `assets/css/output.css` directly as it gets overwritten on each build.
