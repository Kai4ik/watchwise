# WatchWise Chrome Extension

A Chrome extension built with **React**, **Vite**, and **TypeScript** using Manifest V3.

## 🚀 Features

- ⚡ Fast development with Vite HMR
- ⚛️ React with TypeScript
- 📦 Manifest V3 support
- 🔧 Modern tooling with ESLint
- 🎨 Easy to customize and extend

## 📁 Project Structure

```
watchwise/
├── src/
│   ├── pages/
│   │   ├── popup/          # Popup UI (React)
│   │   ├── background/     # Service worker
│   │   └── content/        # Content scripts
│   ├── components/         # Shared React components
│   ├── utils/              # Utility functions
│   └── assets/             # Images, icons, etc.
├── manifest.json           # Extension manifest
├── vite.config.ts          # Vite configuration
└── package.json
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (v20.19.0 or >=22.12.0 recommended)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Generate placeholder icons (if needed)
npm run generate-icons
```

### Development

```bash
# Start development server with hot reload
npm run dev
```

The extension will be built in the `dist/` folder. To load it in Chrome:

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select the `dist` folder from this project

### Building for Production

```bash
# Build the extension
npm run build
```

The production-ready extension will be in the `dist/` folder.

### Packaging

```bash
# Build and create a zip file for Chrome Web Store
npm run package
```

This will create `watchwise-extension.zip` that you can upload to the Chrome Web Store.

## 📝 Icons

The extension requires PNG icons at different sizes. Placeholder icons have been generated automatically.

### Using Placeholder Icons

```bash
# Generate placeholder icons (already done during setup)
npm run generate-icons
```

### Adding Your Own Icons

1. Create PNG files at sizes: 16x16, 32x32, 48x48, 128x128 pixels
2. Replace the files in `src/assets/`:
   - `icon-16.png`
   - `icon-32.png`
   - `icon-48.png`
   - `icon-128.png`

See `src/assets/create-icons.md` for more information.

## 🎯 Customization

### Popup

Edit `src/pages/popup/App.tsx` to customize the popup interface.

### Background Service Worker

Edit `src/pages/background/index.ts` to add background functionality.

### Content Scripts

Edit `src/pages/content/index.ts` to inject scripts into web pages.

## 📚 Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Manifest V3 Migration Guide](https://developer.chrome.com/docs/extensions/migrating/)
- [CRXJS Vite Plugin](https://crxjs.dev/vite-plugin)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)

## 📄 License

MIT
