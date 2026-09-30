# Batch Files Guide

I've created 3 convenient batch files in the `frontend` folder that you can **double-click** to run without PowerShell issues:

## 📦 install.bat
**Purpose:** Install all npm dependencies

**When to use:** First time setup, or after pulling new changes

**What it does:**
- Runs `npm install`
- Installs all required packages
- Shows completion message

---

## 🚀 start-dev.bat
**Purpose:** Start the development server

**When to use:** After dependencies are installed, to start coding

**What it does:**
- Checks if dependencies are installed
- Runs `npm run dev`
- Starts Vite dev server on http://localhost:5173
- Keeps running until you press Ctrl+C

---

## ⚡ setup-and-start.bat (Recommended for first time)
**Purpose:** Complete setup in one click

**When to use:** First time setup, or if you want to do everything at once

**What it does:**
- Installs all dependencies
- Starts the dev server automatically
- One command to rule them all!

---

## 🎯 Quick Start

**For first time:**
1. Double-click `setup-and-start.bat`
2. Wait for installation (may take 2-3 minutes)
3. Dev server will start automatically
4. Open http://localhost:5173 in your browser

**For daily development:**
1. Double-click `start-dev.bat`
2. Start coding!

---

## 💡 Tips

- Make sure your backend is running on port 9090
- Press `Ctrl+C` in the command window to stop the server
- If you see errors, try running `install.bat` again
- These files bypass PowerShell restrictions

---

## 🧪 Test Credentials

- **Admin:** admin@school.com / Admin@123
- **Teacher:** john.smith@school.com / Admin@123
- **Student:** alice.brown@student.com / Admin@123
