# React Class Component Demo

A comprehensive demonstration of React class components featuring state management, lifecycle methods, and interactive features. This project showcases traditional React patterns and concepts through a practical, hands-on example.

## 🚀 Features

- **Class Component Implementation**: Demonstrates React class components with state management
- **Interactive Profile Display**: Toggle button to show/hide person profile
- **Real-time Timer**: Live counter showing time since component mount
- **Lifecycle Methods**: Proper use of `componentDidMount()` and `componentWillUnmount()`
- **State Management**: Complex state with objects and boolean flags
- **Modern UI**: Beautiful interface with Tailwind CSS
- **Dark Mode Support**: Responsive design with dark/light theme
- **Server-Side Rendering**: Built with React Router for optimal performance

## 🎯 What You'll Learn

This demo covers essential React concepts:

- **State Management**: Using `this.state` and `this.setState()`
- **Lifecycle Methods**: Component mounting, unmounting, and cleanup
- **Event Handling**: Custom methods and event callbacks
- **Conditional Rendering**: Dynamic UI based on state
- **Timer Implementation**: Using `setInterval` with proper cleanup
- **Component Architecture**: Organizing complex components

## 📋 Prerequisites

- Node.js (version 18.0.0 or higher)
- npm (version 8.0.0 or higher)

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/collinsolucho/react-class-component-demo.git
   cd react-class-component-demo
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
my-react-router-app/
├── app/
│   ├── routes/
│   │   └── home.jsx          # Main class component demo
│   ├── welcome/
│   │   └── welcome.jsx       # Welcome component
│   └── root.jsx              # App root
├── public/                   # Static assets
├── package.json              # Dependencies and scripts
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🎮 How to Use

1. **Timer Display**: The top section shows a live timer counting seconds since the component mounted
2. **Toggle Button**: Click the "Show Profile" button to display the person's profile
3. **Profile Card**: When visible, shows a person's information with image, name, profession, and bio
4. **Welcome Section**: Original React Router welcome content at the bottom

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run preview` - Build and preview production build

## 🏛️ Architecture

### Class Component Structure

```jsx
export default class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        /* person data */
      },
      shows: false,
      timeSinceMount: 0,
    };
  }

  componentDidMount() {
    // Start timer
  }

  componentWillUnmount() {
    // Cleanup timer
  }

  toggleShow = () => {
    // Toggle profile visibility
  };

  render() {
    // JSX return
  }
}
```

### State Management

The component manages three main pieces of state:

1. **`person`**: Object containing profile information
2. **`shows`**: Boolean controlling profile visibility
3. **`timeSinceMount`**: Counter for elapsed time

### Lifecycle Methods

- **`componentDidMount()`**: Initializes timer using `setInterval`
- **`componentWillUnmount()`**: Cleans up timer to prevent memory leaks

## 🎨 Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) for styling with:

- Responsive design
- Dark mode support
- Modern UI components
- Smooth transitions and animations

## 🚀 Deployment

### Local Production Build

```bash
npm run build
npm run start
```

### Docker Deployment

```bash
docker build -t react-class-demo .
docker run -p 3000:3000 react-class-demo
```

### Vercel/Netlify

The project is ready for deployment on Vercel, Netlify, or any static hosting platform.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [React Router](https://reactrouter.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Bundled with [Vite](https://vitejs.dev/)

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Happy Coding! 🎉**
