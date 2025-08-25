# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# 🎯 Whack-a-Mole Game

A modern, responsive Whack-a-Mole game built with React, TypeScript, and Redux Toolkit. Test your reflexes by clicking on moles as they appear and disappear!

## ✨ Features

- **Adjustable Difficulty**: Choose from Easy, Medium, or Hard presets, or customize your own settings
- **Configurable Grid Size**: Play on grids from 3x3 to 6x6
- **Variable Mole Duration**: Adjust how long moles stay visible (500ms - 3000ms)
- **Customizable Game Time**: Set game duration from 30 to 180 seconds
- **Response Time Tracking**: Real-time logging of your reaction times with performance ratings
- **Single Mole Gameplay**: Only one mole appears at a time for focused gameplay
- **Smooth Animations**: Eye-catching mole pop-up and hit animations
- **Responsive Design**: Works great on desktop and mobile devices

## 🛠️ Technology Stack

- **React 19** with TypeScript for type-safe component development
- **Redux Toolkit** for predictable state management
- **CSS Grid & Flexbox** for responsive layouts
- **CSS Animations** for smooth visual effects
- **Vite** for fast development and building

## 🎮 How to Play

1. **Configure Settings**: Choose a difficulty preset or customize grid size, mole duration, and game time
2. **Start the Game**: Click "Start Game" to begin
3. **Whack Moles**: Click on moles as quickly as they appear (🐭)
4. **Track Performance**: Monitor your response times in the log table
5. **Beat Your Score**: Try to improve your reaction times and accuracy

## 📊 Performance Ratings

- 🏆 **Excellent**: < 300ms
- ⭐ **Good**: 300-500ms
- 👍 **Average**: 500-800ms
- ⏰ **Slow**: > 800ms

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd wack-a-mole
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

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── GameBoard.tsx   # Main game grid
│   ├── GameControls.tsx # Settings and controls
│   └── ScoreTable.tsx  # Response time logging
├── hooks/              # Custom React hooks
│   ├── redux.ts        # Typed Redux hooks
│   └── useGameLogic.ts # Game logic hook
├── store/              # Redux store configuration
│   ├── index.ts        # Store setup
│   └── gameSlice.ts    # Game state slice
├── types/              # TypeScript type definitions
│   └── index.ts
└── App.tsx             # Main application component
```

## 🎨 Customization

The game is highly customizable through the settings panel:

- **Grid Size**: 3x3 to 6x6 holes
- **Mole Duration**: 500ms to 3000ms visibility time
- **Game Duration**: 30 to 180 seconds
- **Difficulty Presets**: Quick setup for different challenge levels

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
