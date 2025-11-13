# 🚀 Theme Codemod Scripts

This project contains a set of local codemod scripts to help automate the refactoring of JSX components from an old theme to a new one.

It works by reading a single file (`input.tsx`), applying a series of transformations (either regex-based or AST-based), and writing the result to a new file (`output.tsx`).

## ⚙️ Core Workflow

This tool is designed for a simple, manual, file-by-file conversion process.

1.  **Paste Code:** Open the `input.tsx` file. Delete its contents and paste in the **entire** source code of the component you want to convert.
2.  **Run Script:** In your terminal, run the correct script for the type of component you are converting (see below).
3.  **Copy Result:** Open the `output.tsx` file. The converted code will be here, formatted by Prettier.
4.  **Paste & Verify:** Copy the code from `output.tsx` and paste it back into its original file in your main project. **Manually review the changes** and fix any `TODO` comments or other issues the script couldn't handle automatically.

## 🛠️ Available Scripts

Choose the script that matches the component you are converting.

### 1. For Table / List / Detail Pages

Use this script for components that are primarily for **displaying data in tables** or detailed lists.

```bash
npm run table

This script (`table/convert.mjs`) runs a series of regex replacements to update class names and structure for the new theme's table layout.

### 2. For Form / Action Pages

Use this script for components that are primarily **forms** (e.g., create modals, edit pages, settings forms).

```bash
npm run form


This script (`form/convert.mjs`) uses Babel and AST (Abstract Syntax Tree) to perform more complex structural changes to form elements.

## 📦 Setup

You only need to do this once.

```bash
# Install all dependencies
npm install# hrms-script
