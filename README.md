# 📝 Todo List App

A beautiful, production-ready Todo List app built with React Native, TypeScript, and Expo. Features a clean, modern design inspired by iOS apps with smooth animations and excellent user experience.

## ✨ Features

### Core Features

- ✅ **Task Management**: Add, complete, and delete tasks
- 📝 **Rich Task Details**: Title (required) and description (optional)
- 🎯 **Visual Task States**: Clear distinction between completed and incomplete tasks
- 💾 **Local Persistence**: Tasks saved locally using AsyncStorage
- 🔍 **Search**: Find tasks quickly with real-time search
- 🏷️ **Smart Filtering**: Filter by All, Active, or Completed tasks
- 📱 **Responsive Design**: Works beautifully on phones and tablets

### Advanced Features

- 📅 **Due Dates**: Set and track task due dates
- ⚡ **Quick Date Selection**: Today, Tomorrow, Next Week shortcuts
- 🚨 **Overdue Indicators**: Visual alerts for overdue tasks
- 📊 **Task Statistics**: Track your progress with counters
- 🎨 **Beautiful UI**: Modern design with smooth animations
- 🌐 **Cross-Platform**: Works on iOS, Android, and Web

### User Experience

- 🎯 **Empty States**: Helpful messages when no tasks are present
- ⚡ **Fast Performance**: Optimized with React.memo and useMemo
- 🔄 **Smooth Animations**: Delightful micro-interactions
- 📱 **Native Feel**: Platform-specific design patterns
- ♿ **Accessibility**: Proper labels and touch targets

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd todo-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Run on your device**
   - **iOS**: Press `i` in the terminal or scan QR code with Camera app
   - **Android**: Press `a` in the terminal or scan QR code with Expo Go app
   - **Web**: Press `w` in the terminal or open http://localhost:8081

## 📱 Usage

### Adding Tasks

1. Tap the **+** button (floating action button)
2. Enter a task title (required)
3. Optionally add a description
4. Set a due date using quick shortcuts or custom date
5. Tap **Save** to create the task

### Managing Tasks

- **Complete**: Tap the checkbox to mark as done
- **Delete**: Tap the trash icon to remove
- **Search**: Use the search bar to find specific tasks
- **Filter**: Use tabs to view All, Active, or Completed tasks

### Due Dates

- Tasks show due dates with calendar icons
- Overdue tasks are highlighted in red
- Quick date options: Today, Tomorrow, Next Week

## 🏗️ Architecture

### Project Structure

```
├── app/                    # Expo Router pages
│   ├── (tabs)/            # Tab navigation
│   │   ├── index.tsx      # Main task list screen
│   │   └── _layout.tsx    # Tab layout configuration
│   ├── add-task.tsx       # Add/edit task modal
│   └── _layout.tsx        # Root layout with providers
├── components/            # Reusable UI components
│   ├── TaskItem.tsx       # Individual task display
│   ├── SearchBar.tsx      # Search input component
│   ├── FilterTabs.tsx     # Filter tab navigation
│   └── EmptyState.tsx     # Empty state messages
├── hooks/                 # Custom React hooks
│   └── use-tasks.ts       # Task state management
├── types/                 # TypeScript type definitions
│   └── task.ts           # Task-related types
├── utils/                 # Utility functions
│   └── date.ts           # Date formatting helpers
└── constants/            # App constants
    └── colors.ts         # Color palette
```

### State Management

- **@nkzw/create-context-hook**: Global task state management
- **AsyncStorage**: Local data persistence
- **React Query**: Future-ready for server synchronization

### Key Technologies

- **React Native**: Cross-platform mobile development
- **TypeScript**: Type safety and better developer experience
- **Expo Router**: File-based navigation system
- **Expo**: Development platform and tools
- **Lucide React Native**: Beautiful, consistent icons

## 🎨 Design System

### Colors

- **Primary**: #007AFF (iOS Blue)
- **Success**: #34C759 (Green for completed tasks)
- **Danger**: #FF3B30 (Red for overdue/delete actions)
- **Background**: #F8F9FA (Light gray background)
- **Surface**: #FFFFFF (White cards/surfaces)
- **Text**: #000000 (Primary text)
- **Secondary Text**: #8E8E93 (Muted text)

### Typography

- **Large Title**: 32px, Bold (Screen titles)
- **Title**: 20px, Semibold (Section headers)
- **Body**: 16px, Regular (Main content)
- **Caption**: 14px, Medium (Secondary info)
- **Small**: 12px, Medium (Badges, dates)

### Spacing

- **Base unit**: 8px
- **Small**: 8px
- **Medium**: 16px
- **Large**: 24px
- **XLarge**: 32px

## 🧪 Testing

The app is built with testing in mind:

- Components use `testID` props for UI testing
- Pure functions for easy unit testing
- Modular architecture for isolated testing
- TypeScript for compile-time error catching

### Running Tests

```bash
# Unit tests (when implemented)
npm test

# Type checking
npx tsc --noEmit

# Linting
npm run lint
```

## 📦 Building for Production

### Development Build

```bash
npx expo export
```

### Production Build

```bash
# iOS
npx expo build:ios

# Android
npx expo build:android
```

## 🔧 Configuration

### Customization

- **Colors**: Edit `constants/colors.ts`
- **Task Fields**: Modify `types/task.ts`
- **Storage**: Configure in `hooks/use-tasks.ts`
- **Navigation**: Update `app/_layout.tsx`

### Environment Variables

Create `.env` file for configuration:

```env
EXPO_PUBLIC_API_URL=your-api-url
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Use functional components with hooks
- Implement proper error handling
- Add comments for complex logic
- Test on multiple platforms

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Expo Team**: For the amazing development platform
- **React Native Community**: For the robust ecosystem
- **Lucide**: For the beautiful icon set
- **iOS Design Guidelines**: For design inspiration

## 📞 Support

If you have any questions or need help:

- Create an issue on GitHub
- Check the [Expo Documentation](https://docs.expo.dev/)
- Visit [React Native Documentation](https://reactnative.dev/)

---

Built with ❤️ using React Native and TypeScript
