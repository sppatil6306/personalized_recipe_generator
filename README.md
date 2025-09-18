# Personalized Recipe Generator

A standalone React application that generates personalized recipes based on user preferences using the Spoonacular API.

## Features

- 🍽️ **Personalized Recipe Generation** - Get recipes based on your dietary preferences, health restrictions, and cuisine preferences
- 🛒 **Shopping Cart** - Add ingredients from recipes to a local shopping cart
- 🎨 **Beautiful UI** - Modern, responsive design with Tailwind CSS
- 🚀 **Fast & Lightweight** - Built with Vite for optimal performance
- 📱 **Mobile Friendly** - Responsive design that works on all devices

## Quick Start

If you want to get up and running immediately:

```bash
# Clone and navigate to the project
git clone <repository-url>
cd personalized-recipe-generator

# Install all dependencies (this may take a few minutes)
npm install
npm install @radix-ui/react-label @radix-ui/react-select @radix-ui/react-checkbox @radix-ui/react-slot @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-aspect-ratio @radix-ui/react-avatar @radix-ui/react-collapsible @radix-ui/react-context-menu @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-hover-card @radix-ui/react-menubar @radix-ui/react-navigation-menu @radix-ui/react-popover @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-toggle @radix-ui/react-toggle-group @radix-ui/react-tooltip
npm install tailwindcss-animate

# Start the development server
npm run dev

# Open http://localhost:5173 in your browser
```

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**

```bash
git clone <repository-url>
cd personalized-recipe-generator
```

2. **Install base dependencies:**

```bash
npm install
```

3. **Install required Radix UI components:**

```bash
npm install @radix-ui/react-label @radix-ui/react-select @radix-ui/react-checkbox @radix-ui/react-slot @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-aspect-ratio @radix-ui/react-avatar @radix-ui/react-collapsible @radix-ui/react-context-menu @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-hover-card @radix-ui/react-menubar @radix-ui/react-navigation-menu @radix-ui/react-popover @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-toggle @radix-ui/react-toggle-group @radix-ui/react-tooltip
```

4. **Install Tailwind CSS animation plugin:**

```bash
npm install tailwindcss-animate
```

5. **Start the development server:**

```bash
npm run dev
```

6. **Open your browser and navigate to `http://localhost:5173`**

### Troubleshooting

If you encounter import errors for Radix UI components or Tailwind CSS issues:

1. **Stop the development server** (Ctrl+C)
2. **Clear node_modules and reinstall:**

```bash
rm -rf node_modules package-lock.json
npm install
```

3. **Reinstall the required dependencies** (steps 3-4 above)
4. **Restart the development server:**

```bash
npm run dev
```

### Common Issues

- **"Failed to resolve import @radix-ui/react-\*"** - Make sure all Radix UI packages are installed
- **"Cannot find module 'tailwindcss-animate'"** - Install the tailwindcss-animate package
- **Port 5173 already in use** - Kill existing processes: `pkill -f vite` or use a different port: `npm run dev -- --port 3000`

## Usage

1. **Fill out the survey form** with your preferences:

   - Describe what you'd like to cook or eat
   - Select dietary preferences (vegetarian, vegan, keto, etc.)
   - Choose health restrictions (gluten-free, dairy-free, etc.)
   - Pick cuisine preferences (Italian, Mexican, Asian, etc.)
   - Set additional preferences (calories, servings, number of recipes)

2. **Generate recipes** by clicking the "Generate Personalized Recipes" button

3. **View recipes** with:

   - Recipe images and details
   - Cooking time and serving information
   - Expandable ingredient lists
   - Recipe summaries

4. **Manage your shopping cart**:
   - Add ingredients from recipes to your cart
   - View grouped ingredients with quantities
   - Remove items or clear the entire cart

## API Configuration

The app uses the Spoonacular API for recipe data. The API key is included in the code, but for production use, you should:

1. Get your own API key from [Spoonacular](https://spoonacular.com/food-api)
2. Replace the API key in `src/App.tsx`
3. Consider using environment variables for security

## Technologies Used

- **React 18** - Frontend framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling with animations
- **Radix UI** - Accessible UI component primitives
- **Lucide React** - Icons
- **Spoonacular API** - Recipe data

## Project Structure

```
personalized-recipe-generator/
├── src/
│   ├── components/
│   │   └── ui/          # Reusable UI components
│   ├── lib/             # Utility functions
│   ├── App.tsx          # Main application component
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── package.json         # Dependencies and scripts
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── README.md           # This file
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Deployment

To deploy this application:

1. Build the project:

```bash
npm run build
```

2. Deploy the `dist` folder to your hosting service (Vercel, Netlify, etc.)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you have any questions or issues, please open an issue on GitHub.
