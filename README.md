# Personalized Recipe Generator

A standalone React application that generates personalized recipes based on user preferences using the Spoonacular API.

## Features

- 🍽️ **Personalized Recipe Generation** - Get recipes based on your dietary preferences, health restrictions, and cuisine preferences
- 🛒 **Shopping Cart** - Add ingredients from recipes to a local shopping cart
- 🎨 **Beautiful UI** - Modern, responsive design with Tailwind CSS
- 🚀 **Fast & Lightweight** - Built with Vite for optimal performance
- 📱 **Mobile Friendly** - Responsive design that works on all devices

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd personalized-recipe-generator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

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
- **Tailwind CSS** - Styling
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
