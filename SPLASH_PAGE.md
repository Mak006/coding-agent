# Splash Page Documentation

## Overview

The Coding Agent now features a professional splash page that serves as the main entry point for users. The splash page provides a clean, modern interface that showcases the key features and capabilities of the AI-powered coding agent.

## Features

### Hero Section
- Professional branding with robot emoji and clean typography
- Compelling headline with gradient text effect
- Clear value proposition and feature highlights
- Call-to-action buttons for immediate engagement
- Interactive terminal simulation showing typical usage

### Feature Showcase
- Six key feature cards with emoji icons
- Comprehensive descriptions of capabilities
- Clean grid layout with hover effects
- Professional animations and transitions

### Capabilities Section
- Detailed explanation of advanced workflows
- Code preview with syntax highlighting
- Three key capability highlights
- Visual code editor simulation

### Call-to-Action Section
- Purple gradient background for visual impact
- Clear next steps for users
- Links to playground and GitHub repository
- Professional button styling with hover effects

### Footer
- Complete navigation with organized sections
- Links to documentation and external resources
- Proper attribution to Mastra AI and E2B
- Consistent branding throughout

## Technical Implementation

### Architecture
The splash page is implemented using a custom Node.js proxy server that:
1. Serves the splash page files at the root path (`/`)
2. Proxies all other requests to the Mastra server
3. Maintains full compatibility with existing Mastra functionality

### Files Structure
```
public/
├── index.html    # Main splash page HTML
├── styles.css    # Comprehensive styling with responsive design
└── script.js     # Interactive features and animations

server.js         # Custom proxy server for routing
```

### Styling Features
- Modern CSS with CSS Grid and Flexbox
- Fully responsive design (desktop, tablet, mobile)
- Professional color scheme with consistent branding
- Smooth animations and hover effects
- Typography using Inter font family
- Gradient effects and modern UI patterns

### Interactive Features
- Animated terminal with typing effect
- Smooth scrolling navigation
- Hover effects on feature cards
- Responsive navigation design
- Professional button interactions

## Usage

### Development Server
Start the development server with splash page:
```bash
npm run dev:splash
```

This will:
- Start the Mastra server on port 4112
- Start the proxy server on port 4111
- Serve the splash page at `http://localhost:4111/`
- Maintain all Mastra functionality at `/agents`, `/api`, etc.

### Production
The splash page is designed to work with the existing Mastra build and deployment process. The custom server can be used in production environments.

## Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive design
- Progressive enhancement for older browsers
- Accessible design with proper semantic HTML

## Customization
The splash page can be easily customized by modifying:
- `public/index.html` for content changes
- `public/styles.css` for visual styling
- `public/script.js` for interactive features

All branding, colors, and content can be updated to match specific requirements while maintaining the professional design structure.