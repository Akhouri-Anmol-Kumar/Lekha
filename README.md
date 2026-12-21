# Lekha (लेख)

**Encrypted. Yours forever.**

Lekha is a zero-knowledge, end-to-end encrypted markdown note-taking application built for builders, developers, and privacy-conscious users. Originally prototyped as "MarkBase," Lekha reflects a minimalist, global, and clean identity.

## 🚀 Features

### 🛡️ Security & Privacy
- **Zero-Knowledge Encryption:** AES-256-GCM client-side encryption. Your password never leaves your device.
- **Local Key Derivation:** PBKDF2 (100,000 iterations). 
- **Auto-Lock:** Secure vault locking with persistent, encrypted local sessions.

### ✍️ The Editor
- **Jank-Free Native Engine:** Rock-solid `<textarea>` designed for mobile stability.
- **Live Split-Screen Preview:** Real-time Markdown rendering (Edit, Split, View modes).
- **Paste-as-Markdown:** Converts rich HTML pastes into clean, standardized Markdown.
- **Smart Auto-Continue:** Automatically continues lists and checkboxes on line breaks.

### 🤖 AI Integration (Powered by Groq)
- **One-Click Summarization:** Instantly generates concise, actionable bullet-point summaries.
- **AI Writing Improver:** Refines grammar, tone, and clarity while preserving meaning.

### 📊 Visuals & Data
- **Custom Graph Builder:** Interactive node-and-edge concept maps embedded as plain Markdown.
- **Interactive Charts:** Visual bar-chart builder rendering data visualizations inside notes.

### ⚡ Workflow & Productivity
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Notion-style fuzzy search and action launcher.
- **Live Word Count & Reading Time:** Real-time metrics in the topbar.
- **One-Click Daily Note:** Instantly generates a templated journal entry for the current date.
- **Real-Time Multi-Device Sync:** Powered by Supabase Realtime.
- **Live Presence Indicator:** Shows active contributors/devices currently viewing the vault.

### 📁 Organization & Portability
- **Drag-and-Drop Hierarchy:** Drag notes into folders, or nest folders within folders.
- **Total Data Portability:** One-click Export/Import of the entire vault as a `.zip` file containing raw `.md` files. **No vendor lock-in.**

## 🛠️ Tech Stack
- **Frontend:** Vanilla JavaScript (ES6+), HTML5, CSS3 (Glassmorphism UI)
- **Backend:** Supabase (PostgreSQL, Realtime Subscriptions, Row Level Security)
- **Encryption:** Web Crypto API (AES-256-GCM)
- **AI:** Groq API (Llama 3.1 / Mixtral models)
- **Libraries:** JSZip, KaTeX, Highlight.js, Vis.js

## 📖 The Story
Lekha V3.0 was built in **72 hours** by a solo 12-year-old founder. The development followed a strict **"Stable over Clever"** philosophy, rejecting heavy frameworks in favor of a rock-solid, zero-bloat native experience.

## 📄 License
Copyright (c) 2026 HYNAWEB. All rights reserved.
This project is proprietary software. Unauthorized copying, distribution, or modification is strictly prohibited.

---
*Built by Harun · HYNAWEB*
