# Contributing to Aurelius

Thank you for your interest in contributing to Aurelius! This document provides guidelines and instructions for contributing.

## Code of Conduct

We are committed to providing a welcoming and inspiring community for all. Please read and follow our Code of Conduct.

## How to Contribute

### Reporting Bugs
- Check if the bug has already been reported in [Issues](https://github.com/your-org/aurelius/issues)
- If not, create a new issue using the Bug Report template
- Provide as much detail as possible about the bug and how to reproduce it

### Suggesting Features
- Check if the feature has already been suggested in [Issues](https://github.com/your-org/aurelius/issues)
- If not, create a new issue using the Feature Request template
- Explain the use case and why you think this feature would be useful

### Submitting Changes

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/aurelius.git
   cd aurelius
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the existing code style
   - Use TypeScript for type safety
   - Write meaningful commit messages
   - Add tests for new functionality

4. **Build and test**
   ```bash
   npm install
   npm run build
   npm run lint
   npm test
   ```

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Use the Pull Request template
   - Link any related issues
   - Provide a clear description of your changes

## Development Setup

See [docs/GETTING_STARTED.md](../docs/GETTING_STARTED.md) for detailed setup instructions.

## Code Style

- Use TypeScript with strict mode
- Follow ESLint and Prettier rules
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

## Commit Messages

Use conventional commit format:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation
- `style:` for formatting
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance

Example:
```
feat: add duplicate detection algorithm

- Implement image similarity analysis
- Add confidence scoring
- Update API endpoints
```

## Testing

- Write tests for new features
- Ensure all tests pass before submitting PR
- Aim for >80% code coverage
- Test edge cases and error handling

## Documentation

- Update README.md if needed
- Add JSDoc comments for public APIs
- Update docs/ files for significant changes
- Include examples for new features

## Review Process

All pull requests will be reviewed by maintainers. We may ask for:
- Changes to the code
- Additional tests
- Documentation updates
- Clarification on your implementation

Please be patient and responsive during the review process.

## License

By contributing to Aurelius, you agree that your contributions will be licensed under the MIT License.

## Questions?

- Check existing documentation in `docs/` folder
- Review similar code in the repository
- Ask questions in issues or pull request discussions

Thank you for contributing! 🎉
