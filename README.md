# Store Web

A modern e-commerce web application built with the latest technologies.

## 🚀 Tech Stack

- **Next.js 16.0.7** - Latest version with App Router
- **React 19.2.0** - Latest React with Server Components
- **TypeScript 5** - Full type safety
- **Material-UI (MUI) v7.3.6** - Comprehensive UI component library
- **Emotion** - CSS-in-JS styling
- **ESLint** - Code linting
- **Tailwind CSS v4** - Utility-first CSS framework

## 📦 Installed Packages

### Dependencies

- `@mui/material` - Core MUI components
- `@mui/icons-material` - Material Design icons
- `@emotion/react` - Styling engine for MUI
- `@emotion/styled` - Styled components support
- `next` - Next.js framework
- `react` & `react-dom` - React library

### Dev Dependencies

- `@types/node`, `@types/react`, `@types/react-dom` - TypeScript types
- `typescript` - TypeScript compiler
- `eslint` & `eslint-config-next` - Linting
- `tailwindcss` & `@tailwindcss/postcss` - Tailwind CSS

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

The project is already set up. To start development:

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## 📁 Project Structure

```
store-web/
├── src/
│   ├── app/
│   │   ├── ThemeRegistry.tsx   # MUI theme provider wrapper
│   │   ├── layout.tsx          # Root layout with MUI setup
│   │   ├── page.tsx            # Home page with MUI demo
│   │   └── globals.css         # Global styles
│   └── theme.ts                # MUI theme configuration
├── public/                     # Static assets
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
└── next.config.ts             # Next.js config
```

## 🎨 MUI Integration

The project includes a fully configured Material-UI setup:

- **ThemeRegistry**: Custom wrapper component that provides MUI theme to all pages
- **Custom Theme**: Defined in `src/theme.ts` with customizable colors and typography
- **CssBaseline**: Normalizes styles across browsers
- **Icons**: Full access to Material Design icons via `@mui/icons-material`

### Using MUI Components

```tsx
import { Button, Typography, Box } from "@mui/material";
import { ShoppingCart } from "@mui/icons-material";

export default function MyComponent() {
  return (
    <Box>
      <Typography variant="h4">Hello MUI</Typography>
      <Button variant="contained" startIcon={<ShoppingCart />}>
        Add to Cart
      </Button>
    </Box>
  );
}
```

## 🔧 Configuration

### Customizing the MUI Theme

Edit `src/theme.ts` to customize colors, typography, and other theme settings:

```typescript
const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2", // Change primary color
    },
    secondary: {
      main: "#dc004e", // Change secondary color
    },
  },
  // Add more customizations...
});
```

## 📝 Notes

- The project uses the **App Router** (Next.js 13+ pattern)
- Files in the `src/app` directory automatically become routes
- MUI components require `'use client'` directive for client-side interactivity
- Both Tailwind CSS and MUI are available - use based on your preference

## 🚀 Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

```bash
npm run build
```

Then deploy to Vercel or your preferred hosting platform.

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Material-UI Documentation](https://mui.com)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [React Documentation](https://react.dev)

## 🎯 Next Steps

1. Start building your store components
2. Set up API routes for backend integration
3. Add authentication
4. Implement product catalog
5. Set up payment processing
6. Configure SEO optimization

---

Built with ❤️ using Next.js and Material-UI
