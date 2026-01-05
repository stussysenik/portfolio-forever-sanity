# 📝 Portfolio Content Studio

> **Sanity CMS Studio** for managing blog posts, series, and categories with rich content features.

![Sanity](https://img.shields.io/badge/Sanity-v5.1.0-FF4533?style=flat-square&logo=sanity) ![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript) ![React](https://img.shields.io/badge/React-19.1-61DAFB?style=flat-square&logo=react)

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The studio will be available at **`http://localhost:3333`**

---

## 📁 Project Structure

```
portfolio_2026_studio/
├── schemaTypes/           # Content schemas
│   ├── post.ts            # Blog posts with rich content
│   ├── category.ts        # Post categorization
│   ├── series.ts          # Multi-part series grouping
│   └── index.ts           # Schema exports
├── sanity.config.ts       # Studio configuration
├── sanity.cli.ts          # CLI configuration
└── static/                # Static assets
```

---

## 📋 Content Schemas

### Post

The main content type with comprehensive features:

| Field Group    | Fields |
|----------------|--------|
| **Content**    | Title, Slug, Excerpt, Cover Image, Body (rich text) |
| **Metadata**   | Published Date, Difficulty Level, Reading Time, Tags |
| **Organization** | Category, Series, Series Order, Prerequisites, Related Posts |
| **Changelog**  | Version history with dates and descriptions |

#### Rich Content Blocks

The body field supports:

- 📝 **Rich Text** — Standard blocks with footnote annotations
- 🖼️ **Images** — With captions and alt text
- 💻 **Code Blocks** — Syntax highlighting for Zig, WGSL, GLSL, TypeScript, Rust, Python, and more
- 📊 **Tables** — Data tables via `@sanity/table`
- 💡 **Callouts** — Note, Warning, Tip, Danger, Info blocks
- 📐 **Math Equations** — LaTeX/KaTeX support
- 💻 **Terminal Output** — Styled CLI output blocks

### Category

Organize posts by topic with visual color coding:

- Title, Slug, Description
- Hex color for UI distinction

### Series

Group related posts into multi-part series:

- Title, Slug, Description
- Cover Image

---

## 🔌 Installed Plugins

| Plugin | Purpose |
|--------|---------|
| `@sanity/code-input` | Syntax-highlighted code blocks |
| `@sanity/table` | Data table editing |
| `@sanity/vision` | GROQ query testing |
| `structureTool` | Document organization |

---

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build production bundle |
| `npm run deploy` | Deploy to Sanity hosting |
| `npm run deploy-graphql` | Deploy GraphQL API |

---

## 🔧 Configuration

### Environment

| Variable | Value |
|----------|-------|
| Project ID | `py21y2h1` |
| Dataset | `production` |

### Code Style

This project uses Prettier with the following settings:

```json
{
  "semi": false,
  "printWidth": 100,
  "bracketSpacing": false,
  "singleQuote": true
}
```

---

## 🔗 Useful Links

- [Sanity Documentation](https://www.sanity.io/docs)
- [GROQ Query Language](https://www.sanity.io/docs/groq)
- [Schema Configuration](https://www.sanity.io/docs/schema-types)
- [Sanity Community](https://www.sanity.io/community)

---

## 📄 License

**UNLICENSED** — Private project
