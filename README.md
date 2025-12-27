# DevRel Site for Appwrite

A one-page personal site showcasing motivation for joining Appwrite, DevRel background, and technical content. Built with Next.js and optimized for deployment on Appwrite Sites.

## Features

- Clean, modern developer aesthetic
- Mobile-first responsive design
- Fast load times with static export
- Accessible and semantic HTML
- Optimized for Appwrite Sites deployment

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Static Export** - Optimized for Appwrite Sites

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

This generates a static export in the `out/` directory, ready for deployment to Appwrite Sites.

## Deployment to Appwrite Sites

1. Build the project: `npm run build`
2. Upload the contents of the `out/` directory to Appwrite Sites
3. Your site will be live!

## Project Structure

```
.
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main page with all sections
│   └── globals.css     # Global styles with Tailwind
├── public/             # Static assets (if needed)
├── next.config.js      # Next.js configuration (static export)
├── tailwind.config.js  # Tailwind CSS configuration
└── package.json        # Dependencies and scripts
```

## Sections

1. **Hero Section** - Name, tagline, and intro
2. **Why Appwrite** - Motivation and alignment
3. **Why I'm a Good Fit** - Key strengths and experience
4. **Technical Content** - Links to created content
5. **Something Cool About Me** - Personal interests
6. **Footer** - Credits and links

## Customization

All content is in `app/page.tsx`. You can easily customize:
- Colors in `tailwind.config.js` (Appwrite brand color: #FD366E)
- Typography and spacing
- Section content and structure

