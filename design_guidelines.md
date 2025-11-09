# Design Guidelines: FKK-Sharks.de Pixel-Perfect Clone

## Design Approach
**Reference-Based Approach**: Pixel-perfect recreation of https://www.fkk-sharks.de with dark luxury aesthetic targeting premium adult entertainment venue experience.

## Color System
- **Background**: `#0a0a0a` (rich black)
- **Secondary Background**: `#1a1a1a`
- **Primary Text**: `#f5f5f5` (off-white)
- **Accent Gold**: `#b1976b` (luxury highlight)
- **Error State**: `#ff5050` (form validation)

## Typography
- **Headings**: "Playfair Display", serif (elegant, sophisticated)
- **Body Text**: "Open Sans", sans-serif (clean, readable)
- **Line Height**: Generous spacing
- **Letter Spacing**: Slightly reduced for refined appearance

## Layout System
**Spacing Scale**:
- Section padding: `py-24` desktop, `py-12` mobile
- Grid gaps: `gap-8`
- Horizontal padding: `px-8` desktop, `px-4` mobile

**Grid Patterns**:
- Gallery: 3-4 columns desktop, 2 tablet, 1 mobile
- Content sections: Max-width containers with generous breathing room

## Component Library

### Navigation
- Sticky header with scroll-triggered background opacity
- Logo left, menu links right
- Hover underline/accent effects on links
- Mobile hamburger menu with smooth transitions

### Hero Section
- Full-width background image with dark gradient overlay
- Large heading with Playfair Display
- Prominent CTA button with gold accent
- Fade-in animation on load, subtle parallax on scroll

### Pricing Tables
- Clear weekday/weekend differentiation
- Special tariff highlights
- Grid layout for included services
- Gold accents for premium offerings

### Gallery Grid
- Responsive masonry-style layout
- Hover effects: image zoom + dark overlay + caption reveal
- Lightbox modal with keyboard navigation (←, →, ESC)
- Lazy loading for performance

### Contact Form
- Fields: Name, Email, Message, Privacy consent checkbox
- Client-side validation with error states
- Success/error message feedback
- Map embed with location marker

### Footer
- Address, contact info, social links
- Legal links (Impressum, Datenschutz)
- Copyright notice
- Consistent dark background

## Animations (Framer Motion)
- **Scroll Animations**: Fade-in and slide-up on section entry
- **Hero**: Text fade-in + parallax background
- **Gallery**: Image zoom on hover, smooth modal transitions
- **Navigation**: Background opacity changes on scroll
- **Minimal Motion**: Keep animations subtle and sophisticated

## Images
**Hero Images**: Full-width luxury spa/club photography with dark overlays
**Gallery**: High-quality interior shots - sauna, bar, pool areas, wellness facilities
**Buttons on Images**: Blurred glass-morphism backgrounds for readability

## Special Features
- **Age Verification Modal**: 18+ confirmation on first visit
- **Cookie Consent Banner**: GDPR-compliant with localStorage
- **Multi-language Support**: Language selector in header
- **VIP Section**: Highlighted premium offerings with exclusive styling

## Accessibility & SEO
- Proper heading hierarchy (h1-h3)
- Alt text for all images
- Meta tags, Open Graph, Twitter cards
- Mobile-first responsive design
- ARIA labels for interactive elements

## Performance Requirements
- WebP/AVIF optimized images
- Lazy loading throughout
- Lighthouse score >90
- Next.js Image component for optimization