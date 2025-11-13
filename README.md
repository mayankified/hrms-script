# 🚀 HRMS Theme Conversion Script

A lightweight tool that helps convert existing React/TypeScript components into the new HRMS theme by applying automated transformations. It processes your component using regex or AST-based rules and generates a theme-ready output file.

---

## 🔁 How It Works

The script follows a simple one-file conversion workflow:

1. **Paste Code**  
   Open `input.tsx`, delete everything, and paste the **entire component** you want to convert.

2. **Run Script**  
   Use the appropriate script depending on whether you're converting a table/list page or a form/action page.

3. **Copy Result**  
   Open `output.tsx` — the transformed, Prettier‑formatted code will be there.

4. **Paste & Verify**  
   Replace the original file in your project with the converted output.  
   Manually review the changes and fix:
   - TODO comments
   - Missing imports
   - TypeScript errors
   - Layout mismatches

---

## 🛠️ Available Scripts

Choose the script based on the type of component:

---

### 1. Table / List / Detail Pages

For components that mainly display **tables, lists, or read-only details**.

```bash
npm run table
```

Uses **regex transformations** (`table/convert.mjs`) to update class names, layouts, and basic structural patterns.

---

### 2. Form / Action Pages

For components that include **forms**, create/edit modals, and other input-heavy UI.

```bash
npm run form
```

Uses **Babel-based AST transforms** (`form/convert.mjs`) for deeper, safer structural modifications.

---

## 📦 Setup

Install everything once:

```bash
npm install
```

---

## 🔍 Best Practices

- Convert **one file at a time**.
- Commit before running conversion for easy diffs.
- After converting, run:

```bash
npm run build
```

- Search for leftover TODOs:

```bash
rg "TODO"
```

- Verify layout visually in the app.
- Clean up unused imports.

---

## 🧩 Extending the Scripts

You can add transformation rules here:

- **Regex:** `table/convert.mjs`
- **AST:** `form/convert.mjs`

---

## 📜 License

This script is part of the internal HRMS tooling. Use within your project as needed.