# Lawzy - Legal Workflow SaaS

A modern, full-featured React frontend for Lawzy, a Legal Workflow SaaS platform. Built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- 🎨 **Modern Design**: Glassmorphism effects, gradient themes, and smooth animations
- 📱 **Responsive**: Fully responsive design for desktop and tablet
- 🔐 **Authentication**: Login and Signup pages with form validation
- 📊 **Dashboard**: Overview cards, upcoming deadlines, and quick stats
- 👥 **Client Management**: Add, edit, delete clients with search and filtering
- 📋 **Case Management**: Comprehensive case tracking with status badges and priorities
- 📄 **Document Management**: Upload documents, create templates, track status
- ⏰ **Reminders**: Calendar and list views with deadline tracking
- 🎯 **UI Components**: Reusable Button, Card, Table, Modal, Form, Badge, and Alert components

## Design Theme

- **Base Gradient**: Deep Indigo (#4F46E5) → Electric Purple (#9333EA)
- **Accent Gradient**: Neon Cyan (#06B6D4) → Turquoise (#22D3EE)
- **Glassmorphism**: Semi-transparent cards with backdrop blur
- **Fonts**: Inter (primary), Poppins (headings)
- **Status Colors**: Success Green, Warning Yellow, Error Coral

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Lucide React** - Icon library

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Layout.jsx
│   │   ├── Sidebar.jsx
│   │   └── TopNav.jsx
│   └── ui/
│       ├── Alert.jsx
│       ├── Badge.jsx
│       ├── Button.jsx
│       ├── Card.jsx
│       ├── Input.jsx
│       ├── Modal.jsx
│       ├── Select.jsx
│       └── Textarea.jsx
├── pages/
│   ├── Cases.jsx
│   ├── Clients.jsx
│   ├── Dashboard.jsx
│   ├── Documents.jsx
│   ├── Login.jsx
│   ├── Reminders.jsx
│   └── Signup.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Pages

- **Login/Signup**: Authentication pages with gradient backgrounds
- **Dashboard**: Overview with stats cards and upcoming deadlines
- **Clients**: Client management with CRUD operations, search, and filtering
- **Cases**: Case management with status tracking and priorities
- **Documents**: Document upload, templates, and status tracking
- **Reminders**: Calendar and list views for deadline management

## Backend Integration

The frontend is ready to integrate with backend services (Firebase, Node.js, etc.). You'll need to:

1. Add authentication logic in `Login.jsx` and `Signup.jsx`
2. Connect API endpoints for CRUD operations
3. Implement real-time updates if needed
4. Add state management (Context API, Redux, etc.) for global state

## Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: {
    start: '#4F46E5',
    end: '#9333EA',
  },
  // ... more colors
}
```

### Fonts

Fonts are loaded from Google Fonts in `index.html`. To change fonts, update the font family in `tailwind.config.js` and the Google Fonts link.

## License

MIT
