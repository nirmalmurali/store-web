# LESS Integration Guide

This project now supports LESS (Leaner Style Sheets) - a CSS preprocessor that extends CSS with dynamic behavior such as variables, mixins, functions and more.

## 📦 Installed Packages

- `less` - The LESS compiler
- `less-loader` - Webpack loader for LESS files
- `style-loader` - Injects CSS into the DOM
- `css-loader` - Resolves CSS imports

## 🎨 Using LESS in Your Project

### 1. Import LESS Files

You can import LESS files in your components:

```tsx
import "./styles.less";

export default function MyComponent() {
  return <div className="my-class">Hello</div>;
}
```

### 2. Module-Based LESS (Recommended)

For scoped styles, use `.module.less`:

```tsx
import styles from "./Component.module.less";

export default function MyComponent() {
  return <div className={styles.myClass}>Hello</div>;
}
```

### 3. Global Styles

Import global LESS in your `layout.tsx` or `_app.tsx`:

```tsx
import "./styles/global.less";
```

## 📁 Project Structure

```
src/
├── styles/
│   ├── variables.less    # Global variables and mixins
│   └── example.less      # Example LESS styles
└── types/
    └── less.d.ts         # TypeScript declarations for LESS
```

## 🔧 LESS Features Available

### Variables

```less
@primary-color: #1976d2;
@spacing-md: 16px;

.button {
  background: @primary-color;
  padding: @spacing-md;
}
```

### Nesting

```less
.card {
  padding: 20px;

  .title {
    font-size: 24px;
  }

  &:hover {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
}
```

### Mixins

```less
.flex-center() {
  display: flex;
  align-items: center;
  justify-content: center;
}

.container {
  .flex-center();
}
```

### Functions

```less
@base-color: #1976d2;

.button {
  background: @base-color;

  &:hover {
    background: darken(@base-color, 10%);
  }
}
```

## 📝 Example Usage

Check out `src/styles/example.less` for a complete example demonstrating:

- Variables usage
- Nesting
- Mixins
- Pseudo-selectors
- Functions (darken, lighten, etc.)

## 🎯 Global Variables

The project includes predefined variables in `src/styles/variables.less`:

- **Colors**: `@primary-color`, `@secondary-color`, etc.
- **Spacing**: `@spacing-xs`, `@spacing-sm`, `@spacing-md`, etc.
- **Border Radius**: `@border-radius-sm`, `@border-radius-md`, etc.
- **Shadows**: `@shadow-sm`, `@shadow-md`, `@shadow-lg`, etc.
- **Typography**: Font sizes and families
- **Breakpoints**: Responsive breakpoint values

### Importing Variables

```less
@import "@/styles/variables.less";

.my-component {
  padding: @spacing-lg;
  color: @primary-color;
  border-radius: @border-radius-md;
}
```

## 🚀 Best Practices

1. **Use Variables**: Define colors, spacing, and other design tokens in `variables.less`
2. **Organize Styles**: Keep component styles in the same folder as the component
3. **Module CSS**: Use `.module.less` for component-scoped styles
4. **Global Styles**: Use regular `.less` for global styles and themes
5. **Import Order**: Import variables at the top of your LESS files

## 🔄 Combining with MUI

You can use LESS alongside Material-UI:

```tsx
import { Box } from "@mui/material";
import styles from "./Component.module.less";

export default function MyComponent() {
  return (
    <Box className={styles.container}>
      <h1 className={styles.title}>Hello</h1>
    </Box>
  );
}
```

## 🛠️ Configuration

LESS is configured in `next.config.ts` with webpack loader settings. The configuration supports:

- JavaScript enabled in LESS files
- Standard LESS compilation
- Module imports
- CSS and style injection

---

For more information about LESS, visit: https://lesscss.org/
