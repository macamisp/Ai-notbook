# 🚀 AI Notebook

A modern, AI-powered notebook application built with React, Tailwind CSS, and Tiptap. Write, format, and enhance your notes with AI assistance.

![AI Notebook Demo](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.17-38B2AC?style=for-the-badge&logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=for-the-badge&logo=vite)

## ✨ Features

### 📝 Rich Text Editor
- **Tiptap Integration**: Powerful headless editor with full markdown support
- **Formatting Toolbar**: Bold, Italic, Strike-through, Lists, Blockquotes
- **Undo/Redo**: Full history management
- **Keyboard Shortcuts**: Markdown-style shortcuts for faster writing

### 🤖 AI Assistant
- **Smart Suggestions**: Get AI-powered writing assistance
- **Text Generation**: Generate content based on prompts
- **Seamless Integration**: Insert AI responses directly into your notes
- **Mock Service**: Ready for real AI API integration (OpenAI, Gemini, etc.)

### 🎨 Modern UI/UX
- **Dark Theme**: Eye-friendly dark mode with glassmorphism effects
- **Responsive Design**: Works seamlessly on all screen sizes
- **Sidebar Navigation**: Easy access to all your notes
- **Search Functionality**: Quickly find what you need

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI Framework |
| **Vite** | Build Tool & Dev Server |
| **Tailwind CSS v4** | Styling |
| **Tiptap** | Rich Text Editor |
| **Zustand** | State Management |
| **Lucide React** | Icons |

## 📦 Installation

### Prerequisites
- Node.js 20+ (recommended)
- npm or yarn

### Setup

```bash
# Clone the repository
git clone https://github.com/macamisp/Ai-notbook.git
cd Ai-notbook

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Quick Start

1. **Start the dev server**:
   ```bash
   npm run dev
   ```

2. **Open your browser** and navigate to `http://localhost:5173`

3. **Start writing**:
   - Type in the editor
   - Use the toolbar for formatting
   - Click "Ask AI" to get AI assistance

## 📁 Project Structure

```
ai-notebook/
├── src/
│   ├── components/        # Reusable UI components
│   │   └── Sidebar.jsx
│   ├── features/          # Feature-specific modules
│   │   ├── editor/        # Editor components
│   │   │   ├── Editor.jsx
│   │   │   └── EditorToolbar.jsx
│   │   └── ai/            # AI Assistant
│   │       └── AIAssistant.jsx
│   ├── layouts/           # Layout components
│   │   └── MainLayout.jsx
│   ├── services/          # External services
│   │   └── aiService.js
│   ├── store/             # State management
│   │   └── editorStore.js
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── package.json
└── vite.config.js
```

## 🎯 Usage

### Writing Notes
- Click in the editor and start typing
- Use the title input at the top to name your note
- Format text using the toolbar or markdown shortcuts

### Using the AI Assistant
1. Click the **"Ask AI"** button in the top right
2. Type your prompt (e.g., "Write a paragraph about productivity")
3. Wait for the AI response
4. Click **"Insert into note"** to add it to your editor

### Formatting Shortcuts
- **Bold**: `Ctrl/Cmd + B` or `**text**`
- **Italic**: `Ctrl/Cmd + I` or `*text*`
- **Bullet List**: `Ctrl/Cmd + Shift + 8` or `- item`
- **Ordered List**: `Ctrl/Cmd + Shift + 7` or `1. item`

## 🔮 Future Enhancements

- [ ] **Note Persistence**: Local Storage or Backend integration
- [ ] **Real AI Integration**: Connect to OpenAI/Gemini API
- [ ] **Note Management**: Create, delete, and organize notes
- [ ] **Search & Filter**: Advanced search capabilities
- [ ] **Export Options**: PDF, Markdown, HTML export
- [ ] **Collaboration**: Real-time collaborative editing
- [ ] **Cloud Sync**: Sync notes across devices
- [ ] **Tags & Categories**: Organize notes with tags

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@macamisp](https://github.com/macamisp)

## 🙏 Acknowledgments

- [Tiptap](https://tiptap.dev/) - Amazing headless editor
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Lucide Icons](https://lucide.dev/) - Beautiful icon set
- [Zustand](https://zustand-demo.pmnd.rs/) - Lightweight state management

---

<div align="center">
  Made with ❤️ and AI
</div>
