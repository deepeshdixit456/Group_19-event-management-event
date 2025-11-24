# Contributing to Event Management System

Thank you for your interest in contributing to the Group 19 Event Management System!

## Team Workflow

### Branch Strategy
- `main` - Production-ready code
- `develop` - Development branch for integration
- `feature/*` - Feature branches for new functionality
- `bugfix/*` - Bug fix branches

### Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/[your-username]/group19_event-management-system.git
   cd group19_event-management-system
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clean, readable code
   - Follow the existing code style
   - Add comments where necessary

4. **Test your changes**
   ```bash
   npm test
   ```

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: Add your feature description"
   ```

### Commit Message Guidelines

Follow the conventional commits format:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

**Examples:**
```
feat: Add event registration form
fix: Resolve date formatting issue
docs: Update API documentation
```

### Pull Request Process

1. Update the README.md or relevant documentation
2. Ensure all tests pass
3. Create a pull request with a clear description
4. Request review from team members
5. Address review feedback
6. Merge after approval

### Code Style Guidelines

- Use meaningful variable and function names
- Keep functions small and focused
- Add JSDoc comments for functions
- Use ES6+ features consistently
- Indent with 4 spaces

### Testing

- Write unit tests for new features
- Ensure existing tests pass
- Aim for good code coverage

### Questions?

Contact Group 19 team members for any questions or clarifications.
