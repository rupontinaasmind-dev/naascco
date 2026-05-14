# Responsive Admin Dashboard - Naascco

## Project Overview

This is a modern, responsive admin dashboard UI built with HTML, CSS (Vanilla + Tailwind), and JavaScript. It features a professional layout with a focus on clean aesthetics and responsive design.

## Folder Structure

The project follows a clean, standalone structure without the need for `node_modules` or `npm`.

```
naasco/
├── index.html                 # Main dashboard page
├── tailwindcss.exe           # Standalone Tailwind CLI (v3.4.17)
├── tailwind.config.js        # Tailwind configuration file
├── .gitignore                # Git configuration
├── README.md                 # Project documentation
├── pages/                    # Additional dashboard pages
└── assets/                   # Static assets folder
    ├── css/
    │   ├── style.css         # Source CSS with @tailwind directives
    │   └── tailwind.css      # Compiled and ready-to-use CSS
    ├── js/
    │   └── main.js           # Main JavaScript file
    └── images/               # Image assets
```

## Tailwind CSS Development

This project uses the **Tailwind Standalone CLI**, meaning you don't need to install Node.js. All CSS processing is handled by the `tailwindcss.exe` file.

### How to Watch for Changes
To automatically recompile your CSS whenever you save a file, run this command in your terminal:
```powershell
.\tailwindcss.exe -i ./assets/css/style.css -o ./assets/css/tailwind.css --watch
```

### How to Build for Production (Minify)
To generate a minified, optimized CSS file for production, run:
```powershell
.\tailwindcss.exe -i ./assets/css/style.css -o ./assets/css/tailwind.css --minify
```

## Features

- **Fully Responsive**: Optimized for Desktop, Tablet, and Mobile devices.
- **Standalone Build**: Zero dependencies on Node.js/NPM.
- **Modern UI**: Clean navigation, stats cards, and interactive components.
- **Clean Structure**: Separated source styles and compiled assets.

## How to Run
1. Open `index.html` directly in any modern browser.
2. (Optional) Use a local server like VS Code "Live Server" for the best experience.

---
*Last updated: May 2026*
