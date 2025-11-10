# BeautyReserve

A modern salon booking platform built with React, TypeScript, and Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

Follow these steps to get the project up and running:

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd beautyreserve

# Step 3: Install the necessary dependencies
npm install

# Step 4: Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Build the project for production
- `npm run build:dev` - Build the project for development
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Technologies Used

This project is built with:

- **Vite** - Fast build tool and development server
- **React 18** - UI library
- **TypeScript** - Static type checking
- **shadcn/ui** - High-quality React components
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **React Hook Form** - Efficient form handling
- **TanStack Query** - Data fetching and caching
- **Zod** - Schema validation

## Project Structure

```
src/
├── components/      # Reusable React components
│   └── ui/         # shadcn/ui components
├── hooks/          # Custom React hooks
├── lib/            # Utility functions
├── pages/          # Page components
└── main.tsx        # Application entry point
```

## Development

To contribute to this project:

1. Create a new branch for your feature
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## Deployment

You can deploy this project to various platforms:

- **Vercel** - Recommended for Vite/React projects
- **Netlify** - Easy drag-and-drop deployment
- **GitHub Pages** - Free static hosting
- **Any Node.js hosting** - Using `npm run build`

## License

This project is licensed under the MIT License.

