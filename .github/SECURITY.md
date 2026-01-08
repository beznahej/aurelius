# Security Policy

## Reporting Security Vulnerabilities

If you discover a security vulnerability in Aurelius, please **DO NOT** create a public GitHub issue. Instead, please follow these steps:

### How to Report

1. **Email**: Send a detailed report to security@example.com (replace with actual email)
2. **Include**:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Any proof-of-concept code (if applicable)

3. **What to expect**:
   - Acknowledgment of receipt within 48 hours
   - Updates on progress within 7 days
   - Responsible disclosure timeline (typically 90 days)

## Security Best Practices

### For Users
- Keep Node.js and npm updated
- Use strong credentials for Google OAuth
- Store API keys securely (never commit them)
- Use HTTPS in production
- Enable CORS restrictions appropriately

### For Contributors
- Never commit sensitive information (API keys, passwords, tokens)
- Use environment variables for configuration
- Follow OWASP guidelines for security
- Validate and sanitize user input
- Keep dependencies up to date

## Known Security Issues

Currently, there are no known security issues. If you discover one, please report it as described above.

## Supported Versions

| Version | Supported          |
|---------|-------------------|
| 1.0.x   | :white_check_mark: |

## Dependencies

We regularly update our dependencies to patch known vulnerabilities. Run:
```bash
npm audit
npm audit fix
```

## Security Headers

Production deployments should include:
- Content-Security-Policy
- X-Frame-Options
- X-Content-Type-Options
- Strict-Transport-Security
- X-XSS-Protection

## OAuth Security

- Always use HTTPS for OAuth redirects
- Store refresh tokens securely
- Implement proper session management
- Validate OAuth scopes
- Monitor for suspicious authentication patterns

## Contact

For security concerns, please contact: security@example.com
