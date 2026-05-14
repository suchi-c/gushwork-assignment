# Mangalam HDPE Pipes Product Page

A modern, responsive product page for Mangalam HDPE Pipes featuring an interactive image carousel with zoom functionality and a clean, professional design.

## Project Overview

This is a single-product landing page that showcases premium HDPE pipes and coils. The page includes:
- Professional product presentation
- Interactive image gallery with zoom feature
- Responsive design for mobile and desktop
- Certification badges (BIS, ISO, CE)
- Pricing and product information
- Sticky header navigation

## Features

### 1. **Sticky Header**
- Header appears at the top of the page initially
- Becomes sticky after the user scrolls past the first fold
- Hides when scrolling up, shows when scrolling down
- Prevents layout jump with a dynamic spacer element

### 2. **Image Zoom**
- Hover over the main product image to activate zoom
- Lens panel shows zoomed view in a separate area
- Touch-friendly (disabled on devices without hover capability)
- Responsive and works across all screen sizes

### 3. **Image Carousel**
- Navigate through product images using arrow buttons
- Click thumbnail images to change the main product image
- Active thumbnail is visually highlighted
- Circular navigation (loops back to start/end)

### 4. **Responsive Design**
- Fully responsive from mobile (360px+) to desktop (1240px+)
- Adaptive padding and spacing based on viewport width
- Mobile-friendly navigation toggle
- Touch-optimized interactive elements

### 5. **Product Information**
- Price range display
- Key features list with icons
- Certification badges (BIS, ISO, CE)
- Shipping and return information

## File Structure

```
assignment gushwork/
├── index.html          # Main HTML structure and content
├── styles.css          # Complete styling and responsive design
├── script.js           # Interactive functionality and event handlers
└── README.md           # Project documentation (this file)
```

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS custom properties (variables)
- **Vanilla JavaScript** - No frameworks, pure DOM manipulation
- **Font Awesome 6.5.1** - Icon library for UI elements
- **Google Fonts (Inter)** - Modern sans-serif typography

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Responsive design supports devices from 360px width and up

## Key Components

### HTML (index.html)
- Semantic HTML5 structure
- Breadcrumb navigation
- Two-column layout (image carousel + product details)
- Certification badges with fallback SVGs
- Thumbnail gallery
- Navigation menu with mobile toggle

### CSS (styles.css)
- CSS custom properties for responsive padding
- Mobile-first responsive breakpoints
- Flexbox and CSS Grid layouts
- Smooth transitions and animations
- Fixed positioning for sticky header
- Zoom lens styling

### JavaScript (script.js)
- Sticky header logic with scroll detection
- Image zoom functionality with lens panel
- Thumbnail gallery interaction
- Arrow navigation for image carousel
- Event delegation and DOM manipulation
- Mobile detection for touch devices

## Design Specifications

- **Primary Font**: Inter (400, 500, 600, 700 weights)
- **Border Accent**: Deep purple (#482035)
- **Background**: Light gray (#f8f9fa)
- **Responsive Breakpoints**:
  - 1200px and below
  - 1080px and below
  - 800px and below (tablet)
  - 360px and below (mobile)

## Usage

1. Open `index.html` in a web browser
2. Replace placeholder image references (`hero.jpg`, `carousel.png`, etc.) with actual product images
3. Update `logo.png` with the actual company logo
4. Modify navigation links and contact button as needed
5. Update pricing and product details as required

## External Dependencies

- **Font Awesome**: https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css
- **Google Fonts**: https://fonts.googleapis.com/css2?family=Inter

## Notes

- The page is designed as a reusable template for other HDPE products
- All JavaScript is vanilla (no jQuery or framework dependencies)
- Images should be optimized for web before deployment
- The breadcrumb links and navigation menu can be connected to actual routes/pages

## Future Enhancements

- Add shopping cart functionality
- Implement product quantity selector
- Connect to backend for dynamic pricing
- Add customer reviews section
- Implement product comparison feature
- Add video demonstration section
