# ThemeToggle

Theme switcher with preview - A UI and state management project.

## Features

- 🎨 4 built-in themes (Light, Dark, Ocean, Forest)
- 🔄 Instant theme switching
- 💾 localStorage persistence
- 📱 Responsive design

## State Concepts Demonstrated

- **Global state**: Theme accessible throughout the app
- **CSS variables**: Dynamic styling without JS
- **Persistence**: Saving preferences
- **State-driven UI**: UI updates based on theme state

## Getting Started

```bash
npm install
npm run dev
```

## How It Works

CSS variables are scoped to the `:root[data-theme]` selector. Changing the `data-theme` attribute updates all variables instantly.

```css
:root[data-theme="dark"] {
  --bg-primary: #1a1a2e;
  --text-primary: #eaeaea;
}
```

The JavaScript manages:
1. Reading saved preference on load
2. Updating the `data-theme` attribute
3. Persisting selection to localStorage
4. Syncing UI (active button states)
