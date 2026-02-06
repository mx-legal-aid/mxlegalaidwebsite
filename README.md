# MX Legal Aid - Professional Law Firm Website

A high-converting, corporate, professional solicitor/law firm website built with React and Tailwind CSS.

## Features

✅ **Complete Brand Identity**
- Custom color palette (burgundy, gold, charcoal - NO blue)
- Professional typography (Merriweather for headings, Inter for body)
- Premium gradient accents

✅ **All Required Sections**
- Header & Navigation (sticky, mobile-responsive)
- Hero Section with stats
- Certifications / Associations
- Practice Areas Overview
- Why Choose Us
- Key Legal Services
- Firm Experience & Achievements (with timeline)
- Client Testimonials
- Team / Solicitor Profiles
- Case Studies / Results
- Legal Insights / Blog
- Practice Areas Detail Cards
- CTA Banner
- FAQ (expandable accordions)
- Contact Form
- Footer (comprehensive)

✅ **Advanced Card Features**
- Decorative corner accents on cards (multiple design patterns)
- Mobile carousel with progressive dot indicators
- Smooth scroll snapping on mobile
- Responsive grid layout on desktop
- Hover effects and animations

✅ **Mobile-First Design**
- Fully responsive across all devices
- Touch-optimized carousels
- Hidden scrollbars for clean appearance
- Progressive dot navigation on mobile

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "MX Legal Aid"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
MX Legal Aid/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Certifications.jsx
│   │   ├── PracticeAreas.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── KeyServices.jsx
│   │   ├── Experience.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Team.jsx
│   │   ├── CaseStudies.jsx
│   │   ├── BlogInsights.jsx
│   │   ├── PracticeAreaDetails.jsx
│   │   ├── CTABanner.jsx
│   │   ├── FAQ.jsx
│   │   ├── ContactForm.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

## Color Palette

| Color Name | Hex Code | Usage |
|------------|----------|-------|
| Deep Charcoal | `#1A1A1C` | Main text, headings, nav |
| Legal Burgundy | `#7A1E2E` | Primary accents, CTAs |
| Gold Accent | `#C7A86E` | Premium highlights, dividers |
| Olive Slate | `#5A5F3B` | Subtle backgrounds, icons |
| Off-White | `#F7F5F2` | Backgrounds |
| Soft Stone Grey | `#DAD5CE` | Borders, subtle fills |
| Warm Graphite | `#3D3D40` | Sub-headings, surfaces |

## Typography

- **Headings:** Merriweather (serif) - Authoritative and professional
- **Body Text:** Inter (sans-serif) - High readability
- **CTA Buttons:** Merriweather Semi-bold

## Card Styling Patterns

Cards feature decorative corner accents from the JSON rules:

1. **Quarter Circle** - Soft, organic look (Testimonials, Case Studies)
2. **Diagonal Cut** - Modern, dynamic (Practice Areas, Services)
3. **Rounded Square** - Clean, minimalist (Key Services)

## Mobile Carousel Implementation

The site includes responsive carousels on mobile/tablet that automatically convert to grids on desktop:

- **Practice Areas** - 6 cards
- **Key Services** - 6 cards  
- **Testimonials** - 5 cards
- **Team** - 5 cards
- **Case Studies** - 4 cards
- **Blog Insights** - 4 cards
- **Practice Area Details** - 6 cards

Features:
- Scroll snap to center
- Progressive dot indicators
- Smooth scrolling
- Hidden scrollbars
- Touch-optimized

## Customization

### Update Contact Information

Edit the following files:
- `src/components/Header.jsx` - Top bar contact info
- `src/components/ContactForm.jsx` - Office details
- `src/components/Footer.jsx` - Footer contact info

### Modify Content

All content is stored directly in component files for easy editing. Simply open the relevant component and update the text, images, or data arrays.

### Change Images

Replace placeholder image URLs in:
- `src/components/Team.jsx` - Team member photos
- `src/components/BlogInsights.jsx` - Article images

### Add More Practice Areas

Edit the `areas` array in:
- `src/components/PracticeAreas.jsx`
- `src/components/PracticeAreaDetails.jsx`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

© 2024 MX Legal Aid. All rights reserved.

## Support

For questions or support, contact: info@mxlegalaid.com

