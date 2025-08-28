# AI Studio

A modern React web application that simulates an AI image transformation studio. Upload images, apply different styles, and generate AI-powered transformations with a beautiful, accessible interface.

![AI Studio Screenshot](./docs/screenshot.png)

## ✨ Features

### Core Functionality

- **Image Upload & Preview**: Drag-and-drop or click to upload PNG/JPG images (≤10MB)
- **Client-side Image Processing**: Automatic downscaling to ≤1920px while maintaining aspect ratio
- **Style Selection**: Choose from Editorial, Streetwear, and Vintage styles
- **Prompt Input**: Describe your desired transformation with a text prompt
- **Live Preview**: Real-time summary of your image, prompt, and style selection
- **Mock API Generation**: Simulated AI generation with realistic delays and error handling
- **Generation History**: Automatic saving of last 5 generations in localStorage
- **Retry Logic**: Automatic retry with exponential backoff for failed requests
- **Abort Functionality**: Cancel in-flight generation requests

### Technical Features

- **TypeScript Strict Mode**: Full type safety throughout the application
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Accessibility**: WCAG compliant with keyboard navigation and ARIA attributes
- **Performance Optimized**: Image optimization, memoization, and efficient state management
- **Error Boundaries**: Graceful error handling with user-friendly messages
- **Loading States**: Clear visual feedback during operations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Modern web browser with JavaScript enabled

### Installation

```bash
# Clone the repository
git clone [your-repo-url]
cd ai-studio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Available Scripts

```bash
# Development
npm run dev          # Start development server with hot reload
npm run build        # Build production version
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors automatically
npm run format       # Format code with Prettier
npm run format:check # Check code formatting

# Testing
npm test             # Run unit tests with Jest
npm run test:watch   # Run tests in watch mode
npm run test:e2e     # Run E2E tests with Playwright
npm run test:e2e:ui  # Run E2E tests with UI mode
```

## 📁 Project Structure

```
ai-studio/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── layout.tsx       # Root layout with metadata
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles
│   ├── components/          # React components
│   │   ├── AIStudio.tsx     # Main application component
│   │   ├── ImageUpload.tsx  # File upload with drag-and-drop
│   │   ├── ImagePreview.tsx # Image display component
│   │   ├── PromptInput.tsx  # Text input for prompts
│   │   ├── StyleSelector.tsx # Style dropdown selection
│   │   ├── LiveSummary.tsx  # Real-time preview
│   │   ├── GenerateButton.tsx # Generation trigger with states
│   │   ├── History.tsx      # Generation history display
│   │   └── __tests__/       # Component unit tests
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts         # Shared types and constants
│   └── utils/               # Utility functions
│       ├── imageUtils.ts    # Image processing and validation
│       ├── storage.ts       # localStorage management
│       ├── api.ts           # Mock API service
│       └── __tests__/       # Utility unit tests
├── tests/
│   └── e2e/                 # End-to-end tests
├── public/                  # Static assets
├── docs/                    # Documentation assets
└── config files            # Jest, Playwright, ESLint, etc.
```

## 🎨 Design Philosophy

### User Experience

- **Intuitive Interface**: Clear visual hierarchy and familiar interaction patterns
- **Progressive Enhancement**: Core functionality works without JavaScript
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Loading States**: Clear feedback during operations
- **Error Recovery**: Helpful error messages with recovery options

### Code Quality

- **TypeScript First**: Strict typing for reliability and developer experience
- **Component Architecture**: Modular, reusable components with single responsibilities
- **Separation of Concerns**: Clear distinction between UI, business logic, and data
- **Testing Strategy**: Unit tests for logic, integration tests for components
- **Performance**: Optimized images, efficient renders, and minimal bundle size

## 🧪 Testing Strategy

### Unit Tests

- **Components**: React Testing Library for user-centric testing
- **Utilities**: Jest for business logic and helper functions
- **Coverage**: High coverage for critical paths and edge cases

### End-to-End Tests

- **User Flows**: Playwright for complete user journeys
- **Accessibility**: Automated a11y testing with keyboard navigation
- **Cross-Browser**: Testing across Chrome, Firefox, and Safari

### Running Tests

```bash
# Unit tests
npm test                    # Run all unit tests
npm run test:watch         # Watch mode for development

# E2E tests
npm run test:e2e           # Run all E2E tests
npm run test:e2e:ui        # Interactive test runner
npx playwright test --headed  # Run with browser UI
```

## ♿ Accessibility Features

- **Keyboard Navigation**: Full tab navigation support
- **Screen Reader Support**: Proper ARIA labels and descriptions
- **Focus Management**: Visible focus indicators and logical tab order
- **Error Announcements**: Screen reader notifications for errors
- **Semantic HTML**: Proper use of headings, labels, and landmarks
- **Color Contrast**: WCAG AA compliant color combinations

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for local development:

```env
# Optional configurations
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_DEBUG_MODE=true
```

### Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📊 Performance Optimizations

- **Image Processing**: Client-side resizing and compression
- **Code Splitting**: Dynamic imports for reduced initial bundle
- **Memoization**: React.memo and useMemo for expensive operations
- **Lazy Loading**: Images loaded on demand
- **Bundle Analysis**: Webpack bundle analyzer for optimization

## 🐛 Known Issues & Limitations

1. **File Size**: Large images (>10MB) are rejected and must be resized
2. **Browser Compatibility**: Some features require modern browser APIs
3. **Offline Support**: Currently requires internet connection (PWA features planned)
4. **Image Formats**: Only PNG and JPG supported (GIF/WebP planned)

## 🔮 Future Enhancements

- **PWA Support**: Offline functionality and app installation
- **Real AI Integration**: Connect to actual AI image generation APIs
- **Advanced Editing**: Crop, rotate, and filter tools
- **User Accounts**: Save generations across devices
- **Batch Processing**: Multiple image generation
- **Export Options**: Download in various formats and sizes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes with tests
4. Run the test suite: `npm test && npm run test:e2e`
5. Commit with conventional commits: `git commit -m 'feat: add amazing feature'`
6. Push to your branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/your-username/ai-studio/issues)
- **Documentation**: Check this README and inline code comments
- **Community**: [GitHub Discussions](https://github.com/your-username/ai-studio/discussions)

---

Built with ❤️ using Next.js, TypeScript, and TailwindCSS
