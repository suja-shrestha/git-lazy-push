# 🚀 Lazy Push CLI (`lazypush`)

Automate your Git workflow with a single command.

`lazypush` is a Node.js CLI tool that combines `git add`, `git commit`, `git pull`, and `git push` into one streamlined workflow — no quotation marks needed for commit messages.

---

## 📖 Table of Contents
- [Technical Overview](#-technical-overview)
- [Installation](#-installation)
- [Usage](#-usage)
- [Author](#-author)

---

## 🛠 Technical Overview

This tool runs on **Node.js** and uses the native `child_process` module to execute Git commands in your terminal.

### **Key Features**

#### ⭐ 1. Smart Argument Handling  
Automatically merges all words after the command into a single commit message string — no quotes needed.

```javascript
// Joins all words after the command into a single string
const message = process.argv.slice(2).join(' ') || "Auto-save";
```

#### ⭐ 2. Safety First (Interactive Pull)  
Before pushing, the tool **asks if you want to pull** the latest changes → prevents merge conflicts and rejected pushes.

#### ⭐ 3. Complete Workflow Automation  
1. `git status` — Check modified files  
2. `git add .` — Stage everything  
3. `git commit -m "message"` — Commit  
4. `git pull` — Optional, interactive  
5. `git push` — Push to remote  

---

## ⚙️ Installation

### **Prerequisites**
- Node.js (verify with `node -v`)
- Git (verify with `git --version`)

---

### **1. Clone the Repository**

```bash
git clone https://github.com/suja-shrestha/git-lazy-push.git
```

### **2. Navigate to the Folder**

```bash
cd git-lazy-push
```

### **3. Link the Command (Important)**  
This registers the `lazypush` command globally.

#### **Windows**
```bash
npm link
```

#### **Mac / Linux**
```bash
sudo npm link
```

---

## 💻 Usage

Use it inside any Git-enabled project.

### **1. Basic Usage**

Commit and push all changes with the default `"Auto-save"` message:

```bash
lazypush
```

---

### **2. Custom Commit Message**

No need for quotes — just type:

```bash
lazypush "fixed navbar and updated colors"
```

---

### **3. Pull Prompt During Execution**

You’ll be asked:

```
❓ Do you want to pull latest changes first? (y/n):
```

- Type **y** → if you're on a team or have commits on another device  
- Type **n** → if you're working solo and know your repo is up to date  

---

## 👤 Author

**Sujal Shrestha**  
Learning React & Node.js  
Built with ❤️ in Node.js CLI
