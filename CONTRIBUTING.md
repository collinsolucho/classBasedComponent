# Contributing to React Class Component Demo

Thank you for your interest in contributing to this project! This document provides guidelines for contributing to the React Class Component Demo.

## 🤝 How to Contribute

### Reporting Bugs

1. **Check existing issues** - Search the issues to see if the bug has already been reported
2. **Create a new issue** - Use the bug report template and provide:
   - Clear description of the problem
   - Steps to reproduce
   - Expected vs actual behavior
   - Browser/OS information
   - Screenshots if applicable

### Suggesting Features

1. **Check existing issues** - Search to see if the feature has already been suggested
2. **Create a new issue** - Use the feature request template and provide:
   - Clear description of the feature
   - Use cases and benefits
   - Mockups or examples if applicable

### Code Contributions

#### Prerequisites

- Node.js (version 18.0.0 or higher)
- npm (version 8.0.0 or higher)
- Git

#### Development Setup

1. **Fork the repository**

   ```bash
   git clone https://github.com/collinsolucho/react-class-component-demo.git
   cd react-class-component-demo
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create a feature branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Make your changes**
   - Follow the coding standards below
   - Test your changes thoroughly
   - Update documentation if needed

5. **Test your changes**

   ```bash
   npm run dev
   # Test in browser at http://localhost:5173
   ```

6. **Commit your changes**

   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

7. **Push to your fork**

   ```bash
   git push origin feature/your-feature-name
   ```

8. **Create a Pull Request**
   - Go to your fork on GitHub
   - Click "New Pull Request"
   - Select your feature branch
   - Fill out the PR template

## 📋 Coding Standards

### Code Style

- Use **2 spaces** for indentation
- Use **single quotes** for strings
- Use **semicolons** at the end of statements
- Use **camelCase** for variables and functions
- Use **PascalCase** for components
- Use **kebab-case** for CSS classes

### React Guidelines

- Use **class components** for this demo (as it's a class component demonstration)
- Use **arrow functions** for class methods to avoid binding issues
- Use **destructuring** for props and state
- Use **functional setState** when updating state based on previous state
- Clean up **intervals and event listeners** in `componentWillUnmount()`

### Example Code Structure

```jsx
import React, { Component } from "react";

export default class ExampleComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      // Initialize state
    };
  }

  componentDidMount() {
    // Setup
  }

  componentWillUnmount() {
    // Cleanup
  }

  handleClick = () => {
    // Event handler
  };

  render() {
    const { prop1, prop2 } = this.props;
    const { state1, state2 } = this.state;

    return <div className="example-component">{/* JSX content */}</div>;
  }
}
```

### Commit Message Format

Use conventional commit format:

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Example: `feat: add timer functionality to home component`

## 🧪 Testing

### Manual Testing

Before submitting a PR, please test:

1. **Development mode**

   ```bash
   npm run dev
   ```

2. **Production build**

   ```bash
   npm run build
   npm run start
   ```

3. **Cross-browser compatibility**
   - Chrome, Firefox, Safari, Edge
   - Mobile browsers

4. **Responsive design**
   - Desktop, tablet, mobile views

### Testing Checklist

- [ ] Component renders without errors
- [ ] State updates work correctly
- [ ] Lifecycle methods function properly
- [ ] Event handlers respond correctly
- [ ] UI is responsive and accessible
- [ ] No console errors or warnings

## 📝 Documentation

### Code Comments

- Add comments for complex logic
- Document component props and state
- Explain lifecycle method purposes

### README Updates

- Update README if adding new features
- Include screenshots for UI changes
- Update installation instructions if needed

## 🚀 Pull Request Guidelines

### Before Submitting

1. **Test thoroughly** - Ensure all functionality works
2. **Update documentation** - Update README, comments, etc.
3. **Check formatting** - Ensure code follows style guidelines
4. **Squash commits** - Combine related commits into logical units

### PR Description

Include in your PR description:

- **Summary** - Brief description of changes
- **Motivation** - Why this change is needed
- **Changes** - Detailed list of changes made
- **Testing** - How you tested the changes
- **Screenshots** - If UI changes are involved

### Review Process

1. **Automated checks** - CI/CD will run tests
2. **Code review** - Maintainers will review your code
3. **Feedback** - Address any feedback or requested changes
4. **Merge** - Once approved, your PR will be merged

## 🐛 Bug Reports

When reporting bugs, please include:

- **Environment**: OS, browser, Node.js version
- **Steps to reproduce**: Clear, step-by-step instructions
- **Expected behavior**: What should happen
- **Actual behavior**: What actually happens
- **Screenshots**: If applicable
- **Console errors**: Any error messages

## 💡 Feature Requests

When suggesting features, please include:

- **Description**: Clear explanation of the feature
- **Use cases**: How it would be used
- **Benefits**: Why it would be valuable
- **Mockups**: Visual examples if applicable

## 📞 Questions?

If you have questions about contributing:

1. **Check existing issues** - Your question might already be answered
2. **Create an issue** - Use the "Question" template
3. **Join discussions** - Participate in existing issue discussions

## 🙏 Recognition

All contributors will be:

- Listed in the README (if desired)
- Mentioned in release notes
- Given credit in commit history

Thank you for contributing to this project! 🎉

---

**Happy Contributing! 🚀**
