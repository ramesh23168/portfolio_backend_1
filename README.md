# Portfolio Website (Frontend Only)

This repository now contains the frontend React application for a personal portfolio. The original backend has been removed — this project is client-only.

## What changed
- The `server/` directory and backend code were removed.
- Use the `client/` folder to run and build the site.

## Project Structure

```
portfolio/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/               # Source code
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   ├── package.json       # Frontend dependencies
│   └── tailwind.config.js # Tailwind configuration
├── package.json            # Workspace scripts (client-focused)
└── README.md               # This file
```

## Getting Started (Frontend)

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install frontend dependencies
```bash
cd client
npm install
```

### Running the Application

```bash
# Run the React development server
cd client
npm start
```

### Build for Production

```bash
cd client
npm run build
```

## Customization

Update the files under `client/src/` (pages and components) to change content, styling, and project data.

## Notes

- If you previously relied on backend APIs (contact form, projects API), those endpoints are no longer available. You can replace API calls with static JSON or connect to an external service if needed.

**Happy Coding!**
