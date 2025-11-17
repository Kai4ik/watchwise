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

### Supabase Integration

This project uses **Supabase** for PostgreSQL database operations in the background service worker.

**Setup:**
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Add your Supabase credentials to `.env`:
   - Get these from your Supabase project: Settings → API
   - `VITE_SUPABASE_URL` - Your project URL
   - `VITE_SUPABASE_ANON_KEY` - Your anonymous/public API key

3. Never commit the `.env` file (already in `.gitignore`)

**Client Configuration:**
- Supabase client: `src/lib/supabase.ts`
- Configured for Manifest V3 service workers:
  - `autoRefreshToken: false` - Manual token management required
  - `persistSession: false` - No automatic session persistence
  - `detectSessionInUrl: false` - Disable URL-based session detection

**Usage Pattern:**
```typescript
import { supabase } from "../../lib/supabase";

// Query example
const { data, error } = await supabase
  .from("table_name")
  .select("*")
  .limit(10);
```

**Important Notes:**
- Supabase client is only available in the **background service worker**
- All async database operations must use the message passing pattern
- Popup/content scripts send `{ type: "DB_QUERY" }` messages to background
- Background worker handles database operations and responds with results

### Permissions

Current manifest permissions:
- `storage` - Chrome storage API access
- `activeTab` - Access to currently active tab

Host permissions:
- `https://*.supabase.co/*` - Required for Supabase API calls

## Key Files

- `manifest.json` - Extension manifest (processed by CRXJS plugin during build)
- `vite.config.ts` - Vite configuration with React and CRXJS plugins
- `src/assets/` - Icons (16, 32, 48, 128px PNG files required)
