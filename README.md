# The Coffee Spot - Premium Coffee Cafe Website

A beautiful, modern website for "The Coffee Spot" cafe built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI**: Beautiful coffee-themed design with warm colors and smooth animations
- **Multiple Pages**: Home, Menu, About, and Contact pages
- **Interactive Components**: Contact forms, testimonials, and interactive menu
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Fast Performance**: Built with Next.js 14 for optimal performance

## Pages

### Home Page
- Hero section with cafe introduction
- Featured menu items showcase
- About preview section
- Customer testimonials
- Newsletter signup

### Menu Page
- Interactive menu categories (Espresso, Specialty, Cold Brew, Seasonal)
- Detailed menu items with descriptions and prices
- Customization options

### About Page
- Cafe story and history
- Team member profiles
- Company values
- Coffee journey from farm to cup

### Contact Page
- Contact form with validation
- Location information and map
- Business hours
- Contact details and amenities

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icons
- **Responsive Design**: Mobile-first approach

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── menu/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AboutHero.tsx
│   ├── AboutPreview.tsx
│   ├── BusinessHours.tsx
│   ├── CoffeeJourney.tsx
│   ├── ContactForm.tsx
│   ├── ContactHero.tsx
│   ├── ContactInfo.tsx
│   ├── FeaturedMenu.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── LocationMap.tsx
│   ├── MenuCategories.tsx
│   ├── MenuHeader.tsx
│   ├── MenuItems.tsx
│   ├── Newsletter.tsx
│   ├── OurStory.tsx
│   ├── OurTeam.tsx
│   ├── OurValues.tsx
│   └── Testimonials.tsx
├── public/
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## Customization

### Colors
The website uses a custom coffee-themed color palette defined in `tailwind.config.js`:
- Coffee colors: Various shades of brown
- Cream colors: Warm beige tones
- Accent colors: Complementary colors for highlights

### Content
All content is easily customizable by editing the component files in the `components/` directory.

### Styling
The design system is built with Tailwind CSS, making it easy to modify colors, spacing, and layouts.

## Deployment

The website is ready for deployment on platforms like:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Any hosting platform that supports Node.js

## License

This project is created for demonstration purposes. Feel free to use it as a starting point for your own cafe website.

## Support

For questions or support, please contact the development team.



