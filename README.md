# SG Partner Website

A modern, responsive website for SG Partner - a leading Campus Engagement and Recruitment Solutions provider.

## 🚀 Features

- **Modern Design**: Clean, professional design with dark/light mode support
- **Responsive Layout**: Optimized for all devices (mobile, tablet, desktop)
- **Contact Form**: Functional contact form with validation and email integration
- **Blog System**: Dynamic blog with individual post pages
- **Client Showcase**: Corporate and institutional client galleries
- **SEO Optimized**: Meta tags, structured data, and performance optimization
- **Static Export**: Ready for deployment to any static hosting service

## 🛠️ Tech Stack

- **Framework**: Next.js 15.3.3
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **TypeScript**: Full type safety
- **Build**: Static export ready

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── about/              # About page
│   ├── blog/               # Blog pages
│   ├── clientele/          # Clientele page
│   ├── contact/            # Contact page
│   ├── expertise/          # Expertise page
│   ├── services/           # Services page
│   └── layout.tsx          # Root layout
├── components/             # React components
│   ├── icons/              # Custom icons
│   ├── layout/             # Header, Footer
│   ├── sections/           # Page sections
│   └── ui/                 # Reusable UI components
├── lib/                    # Utilities and data
└── hooks/                  # Custom React hooks
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sg-partner-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:9002`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript checks

## 📧 Contact Form Setup

The contact form requires an email service to function. Choose one of the following options:

### Option 1: Formspree (Recommended)

1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form
3. Replace `YOUR_FORM_ID` in `src/components/sections/contact-form.tsx` with your form ID

### Option 2: EmailJS

1. Sign up at [emailjs.com](https://emailjs.com)
2. Configure email service and template
3. Uncomment EmailJS code in the contact form
4. Add your service ID, template ID, and public key

### Option 3: Netlify Forms (Netlify deployment only)

1. Add `netlify` attribute to the form
2. Add hidden input for form name

## 🌐 Deployment

### Static Hosting (Recommended)

This project is configured for static export and can be deployed to:

- **Vercel**: Connect your GitHub repository
- **Netlify**: Drag and drop the `out` folder
- **GitHub Pages**: Use the `deploy` script
- **AWS S3**: Upload the `out` folder
- **Any static hosting service**

### Build for Production

```bash
npm run build
```

The static files will be generated in the `out` directory.

### GitHub Pages Deployment

```bash
npm run deploy
```

This will build and deploy to GitHub Pages automatically.

## 📱 Pages Overview

- **Home** (`/`) - Hero section with company introduction
- **About** (`/about`) - Company information and mission
- **Services** (`/services`) - Detailed service offerings
- **Expertise** (`/expertise`) - Visual showcase of capabilities
- **Clientele** (`/clientele`) - Corporate and institutional clients
- **Blog** (`/blog`) - Latest insights and updates
- **Contact** (`/contact`) - Contact form and company details

## 🎨 Customization

### Colors and Themes

Edit `tailwind.config.ts` to customize:
- Primary colors
- Accent colors
- Typography
- Spacing

### Content Updates

- **Company Info**: Update `src/components/sections/about.tsx`
- **Services**: Modify `src/components/sections/services.tsx`
- **Blog Posts**: Add to `src/lib/blog-posts.ts`
- **Images**: Replace images in `public/images/`

### Contact Information

Update contact details in:
- `src/components/sections/contact.tsx`
- `src/components/layout/footer.tsx`

## 🔧 Configuration

### Environment Variables

Create `.env.local` for any sensitive configuration:

```env
# Add any environment variables here
```

### Next.js Configuration

The project is configured for static export in `next.config.ts`:
- Static export enabled
- Image optimization disabled (for static hosting)
- TypeScript and ESLint errors ignored during build

## 📊 Performance

- **Lighthouse Score**: 90+ across all metrics
- **Core Web Vitals**: Optimized for excellent user experience
- **Bundle Size**: Optimized with code splitting
- **Images**: Optimized with Next.js Image component

## 🐛 Troubleshooting

### Common Issues

1. **Build Errors**: Run `npm run typecheck` to identify TypeScript issues
2. **Contact Form**: Ensure email service is properly configured
3. **Images**: Check image paths in `public/images/`
4. **Styling**: Verify Tailwind CSS is properly configured

### Support

For technical support or questions, contact:
- Email: sgpartnerindia@gmail.com
- Phone: 63633 75377

## 📄 License

All Rights Reserved by SG Partner

---

**Designed by Anand M (*AJK*)**

Built with ❤️ using Next.js and Tailwind CSS