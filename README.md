# Professional Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Material-UI featuring smooth animations and a sleek dark design.

## 🎨 Features

- **Responsive Design**: Fully responsive layout that works perfectly on mobile, tablet, and desktop
- **Smooth Animations**: Powered by Framer Motion for elegant transitions and interactive elements
- **Material-UI Components**: Professional UI built with Material-UI for consistent and beautiful design
- **Dark Theme**: Modern dark theme with green accent color for better visual appeal
- **Fast Performance**: Built with Vite for lightning-fast development and optimized production builds
- **Mobile-Friendly Navigation**: Adaptive navigation menu for seamless mobile experience
- **Modern Typography**: Using Poppins font for a contemporary look

## 📦 Tech Stack

- **React 18**: Latest React version for building UI components
- **Vite**: Next-generation frontend build tool for fast development
- **Material-UI (MUI)**: Comprehensive component library for React
- **Framer Motion**: Animation library for React components
- **Emotion**: CSS-in-JS library used by Material-UI

## 📂 Project Structure

```
src/
├── components/
│   ├── Navigation.jsx      # Responsive navigation bar with mobile drawer
│   ├── Hero.jsx            # Hero section with animated background
│   ├── About.jsx           # About section with profile image and stats
│   ├── Projects.jsx        # Projects showcase with cards
│   ├── Skills.jsx          # Skills display with progress bars
│   ├── Contact.jsx         # Contact form and information
│   └── Footer.jsx          # Footer with social links
├── App.jsx                 # Main app component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd portfolio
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

## 📦 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run linter (if configured)

## 🎯 Sections

### Hero Section
- Eye-catching introduction with animated background
- Call-to-action buttons
- Smooth scroll indicators

### About Section
- Personal introduction with profile image
- Statistics (years of experience, projects completed, satisfaction rate)
- Professional bio

### Projects Section
- Showcase of 6 featured projects
- Project cards with descriptions and technologies
- Links to GitHub and live demos
- Hover animations and visual feedback

### Skills Section
- Organized by categories (Frontend, Backend, Tools & Others)
- Progress bars showing proficiency levels
- Smooth animations on page load

### Contact Section
- Contact form with validation
- Contact information cards
- Responsive layout for all screen sizes

### Footer
- Social media links with hover effects
- Copyright information
- Privacy and terms links

## 🎨 Customization

### Color Scheme
The primary color is set to `#1DB954` (green). To change it, modify the `darkTheme` in `src/App.jsx`:

```javascript
primary: {
  main: '#1DB954',  // Change this color
}
```

### Content
Update the content in individual component files:
- `src/components/Hero.jsx` - Change hero text
- `src/components/About.jsx` - Update bio and stats
- `src/components/Projects.jsx` - Add your projects
- `src/components/Skills.jsx` - List your skills
- `src/components/Contact.jsx` - Update contact info

## 📱 Responsive Breakpoints

- **Mobile**: < 600px
- **Tablet**: 600px - 960px
- **Desktop**: > 960px

Material-UI's responsive system ensures seamless adaptation across all devices.

## ⚡ Performance

- Optimized with Vite for fast load times
- Lazy loading with Framer Motion
- Optimized images from Unsplash (placeholder)
- Efficient CSS-in-JS with Emotion

## 🔄 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this repository and customize it for your own portfolio!

## 📞 Support

If you have any questions or need help customizing this portfolio, feel free to reach out.

---

**Built with ❤️ using React, Vite, and Material-UI**

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
