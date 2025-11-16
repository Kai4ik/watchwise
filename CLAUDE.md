# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

WatchWise is a Chrome extension built with React, Vite, and TypeScript using Manifest V3. The project uses the CRXJS Vite plugin for seamless development and hot module reloading.

## Development Commands

### Basic Commands
- `npm run dev` - Start development server with HMR (builds to `dist/`)
- `npm run build` - Production build with TypeScript compilation
- `npm run build:watch` - Build in watch mode for continuous development
- `npm run lint` - Run ESLint on all TypeScript files
- `npm run package` - Build and create `watchwise-extension.zip` for Chrome Web Store
- `npm run generate-icons` - Generate placeholder icons (creates 16x16, 32x32, 48x48, 128x128 PNG files)

### Loading Extension in Chrome
After running `npm run dev` or `npm run build`:
1. Navigate to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `dist/` folder

## Commit Message Convention

This project uses **Conventional Commits** enforced by commitlint and husky.

### Format
```
<type>[optional scope]: <description>

[optional body]

[optional footer]
```

### Allowed Types
- `feat:` - New feature for the user
- `fix:` - Bug fix
- `refactor:` - Code change that neither fixes a bug nor adds a feature
- `docs:` - Documentation only changes
- `style:` - Formatting, missing semicolons, etc. (no code change)
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks, dependency updates
- `perf:` - Performance improvements
- `ci:` - CI/CD configuration changes
- `build:` - Build system or external dependency changes
- `revert:` - Reverts a previous commit

### Examples
```
feat(popup): add settings panel
fix: resolve extension crash on reload
refactor(background): optimize message handling
docs: update installation instructions
chore: upgrade React to v19.1.1
```

### Rules
- Use imperative mood ("add" not "added")
- Subject line under 72 characters
- No period at end of subject
- Commits that don't follow this format will be rejected by the git hook

## Architecture

### Core Components

**Three-Part Extension Structure:**
1. **Popup** (`src/pages/popup/`) - React-based UI shown when clicking the extension icon
   - Entry point: `main.tsx` (React 19 with StrictMode)
   - Main component: `App.tsx`
   - Styles: `popup.css` + root `index.css`

2. **Background Service Worker** (`src/pages/background/index.ts`) - Manifest V3 service worker
   - Handles extension lifecycle events (install, update)
   - Message passing hub between popup and content scripts
   - Tab monitoring capabilities

3. **Content Scripts** (`src/pages/content/index.ts`) - Injected into all web pages
   - Runs on `<all_urls>` (configured in manifest.json)
   - Can manipulate DOM and communicate with background script

### Communication Pattern

The extension uses `webextension-polyfill` for cross-browser message passing:
- Content scripts send messages via `browser.runtime.sendMessage()`
- Background script listens via `browser.runtime.onMessage.addListener()`
- Message format: `{ type: string, payload?: unknown }`

### Build System

- **Vite** with `@crxjs/vite-plugin` automatically processes `manifest.json` and handles:
  - TypeScript compilation for all entry points
  - React JSX transformation
  - Asset bundling and icon copying
  - Hot module reloading during development

- **TypeScript Config**: Uses strict mode with bundler module resolution
  - Target: ES2022
  - No emit (Vite handles bundling)
  - Separate configs for app (`tsconfig.app.json`) and node tools (`tsconfig.node.json`)

### Permissions

Current manifest permissions:
- `storage` - Chrome storage API access
- `activeTab` - Access to currently active tab

## Key Files

- `manifest.json` - Extension manifest (processed by CRXJS plugin during build)
- `vite.config.ts` - Vite configuration with React and CRXJS plugins
- `src/assets/` - Icons (16, 32, 48, 128px PNG files required)
