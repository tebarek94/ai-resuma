# Resume Auditor

An AI-powered resume screening and auditing platform built as a monorepo using pnpm workspaces.

## Overview

This project provides a comprehensive solution for automated resume screening, featuring:

- AI-driven resume analysis and scoring
- Web-based screening interface
- RESTful API for integrations
- Database management with Drizzle ORM
- OpenAI AI integrations for advanced analysis

## Project Structure

This is a pnpm workspace monorepo containing the following packages:

### Core Libraries
- **`lib/api-client-react`**: React client library for API interactions
- **`lib/api-spec`**: OpenAPI specification and documentation
- **`lib/api-zod`**: Zod schemas for type-safe API validation
- **`lib/db`**: Database schema and utilities using Drizzle ORM

### AI Integrations
- **`lib/integrations-openai-ai-react`**: React components for OpenAI AI features
- **`lib/integrations-openai-ai-server`**: Server-side OpenAI AI integrations and utilities

### Utilities
- **`scripts`**: Build scripts, git hooks, and utility tools

## Installation

Ensure you have [pnpm](https://pnpm.io/) installed (version 8+ recommended).

```bash
# Install dependencies
pnpm install
```

## Development

```bash
# Build all packages
pnpm run build

# Run type checking
pnpm run typecheck

# Format code
pnpm run format
```

## Usage

The project is designed as a set of libraries and tools. Individual packages can be used independently or together to build resume screening applications.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and type checking
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Technologies

- **TypeScript**: For type-safe development
- **React**: For UI components
- **Drizzle ORM**: For database management
- **OpenAI API**: For AI-powered analysis
- **pnpm**: For efficient package management
- **Zod**: For schema validation