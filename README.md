# Tiny Projects

A minimal portfolio website showcasing projects focused on iPaaS, payroll integrations, and HRIS systems expertise.

## About

This is a simple, clean website inspired by [tinyprojects.dev](https://tinyprojects.dev/), designed to showcase small project ideas and completed work. The site positions expertise in Integration Platform as a Service (iPaaS), payroll system integrations, and HRIS implementations.

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Project Structure

```
src/
├── components/      # Reusable components
│   ├── Navbar.tsx  # Navigation component
│   └── Footer.tsx  # Footer component
├── pages/          # Page components
│   ├── Home.tsx    # Landing page
│   ├── Projects.tsx # Projects listing
│   └── About.tsx   # About page
├── App.tsx         # Root component with routing
├── App.css         # App-specific styles
├── index.css       # Global styles
└── main.tsx        # Entry point
```

## Pages

- **Home** - Introduction and story about exploring project ideas
- **Projects** - List of completed and in-progress projects
- **About** - Personal story and expertise areas

## Future Enhancements

- Paper-to-digital workflow for project ideas (handwritten notes → HTML)
- Backend integration for dynamic project management
- Image upload and processing capabilities
