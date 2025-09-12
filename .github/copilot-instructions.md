# Mastra AI Coding Agent

Always reference these instructions first and fallback to search or bash commands only when you encounter unexpected information that does not match the info here.

## Working Effectively

- **Bootstrap and build the repository:**
  - `npm install -g pnpm` -- Install pnpm package manager if not available
  - `pnpm install` -- Install all dependencies. Takes ~45 seconds. NEVER CANCEL.
  - `pnpm run build` -- Build the application. Takes 15-20 minutes. NEVER CANCEL. Set timeout to 30+ minutes.
- **Environment setup:**
  - `cp .env.example .env`
  - Edit `.env` and add real API keys:
    ```
    E2B_API_KEY=your-e2b-api-key-here
    OPENAI_API_KEY=your-openai-api-key-here
    ```
- **Run the development server:**
  - ALWAYS run the bootstrapping steps first
  - `pnpm run dev` -- Start development server
- **Run the production server:**
  - ALWAYS build first with `pnpm run build`
  - `pnpm run start` -- Start production server

## Validation

- **CRITICAL**: This project requires valid E2B_API_KEY and OPENAI_API_KEY to function properly
- **Build validation**: Build succeeds even with PostHog network errors (domain blocked). Creates output in `.mastra/output/`
- **No tests available**: `pnpm run test` fails with "Error: no test specified" - do not attempt to run tests
- **No linting tools**: No ESLint, Prettier, or other code quality tools are configured
- **Manual testing**: Test functionality by accessing the development server and verifying the AI agent can create sandboxes and execute code

## Common Tasks

The following are outputs from frequently run commands. Reference them instead of viewing, searching, or running bash commands to save time.

### Repo root
```
ls -a [repo-root]
.
..
.env.example
.git
.gitignore
README.md
package.json
pnpm-lock.yaml
src
tsconfig.json
```

### Project structure
```
src/mastra/
├── agents/
│   └── coding-agent.ts    # Main AI coding agent with E2B integration
├── tools/
│   └── e2b.ts            # E2B sandbox tools and utilities
└── index.ts              # Mastra application entry point
```

### package.json scripts
```json
{
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "mastra dev",
    "build": "mastra build", 
    "start": "mastra start"
  }
}
```

### Dependencies overview
- **@mastra/core**: Main Mastra framework
- **@e2b/code-interpreter**: E2B sandbox execution
- **@ai-sdk/openai**: OpenAI API integration
- **@mastra/memory**: Conversation memory system
- **Node.js 20+**: Required runtime version
- **TypeScript**: Development language

## Architecture Overview

This is a **Mastra AI coding agent** that provides:
- **Secure Code Execution**: Runs Python, JavaScript, TypeScript in isolated E2B sandboxes
- **File Management**: Complete CRUD operations for files and directories
- **Live Development Monitoring**: Watches directory changes and monitors workflows
- **Command Execution**: Runs shell commands, installs packages, manages dependencies
- **Memory System**: Persistent conversation memory with semantic recall

### Key Components

- **Coding Agent** (`src/mastra/agents/coding-agent.ts`): Main agent with comprehensive development capabilities
- **E2B Tools** (`src/mastra/tools/e2b.ts`): Complete toolkit for sandbox interaction including createSandbox, runCode, file operations
- **Mastra Configuration** (`src/mastra/index.ts`): Application setup with LibSQL storage and Pino logging

## Build Process Details

- **NEVER CANCEL BUILDS**: Build takes 15-20 minutes and may appear to hang during "Installing dependencies" phase
- **Network Warnings**: PostHog analytics errors are normal due to blocked domains - build still succeeds
- **Output Location**: Build creates files in `.mastra/output/` directory
- **Bundle Files**: Creates `index.mjs`, `mastra.mjs`, and other bundled JavaScript files

## Environment Requirements

- **Node.js**: Version 20.9.0 or higher required
- **Package Manager**: Must use pnpm (not npm or yarn)
- **API Keys**: Both E2B_API_KEY and OPENAI_API_KEY are required for functionality
- **Network**: Some analytics domains are blocked but don't affect core functionality

## Common Issues

### "E2B_API_KEY is not set"
- Ensure `.env` file exists with valid E2B API key
- Verify E2B account has sufficient credits
- Check E2B API key permissions

### "OPENAI_API_KEY is not set"  
- Ensure `.env` file exists with valid OpenAI API key
- Verify OpenAI account has sufficient credits
- Check API key permissions for GPT-4 models

### "Build hangs during dependency installation"
- This is normal behavior - build takes 15-20 minutes total
- NEVER CANCEL - wait for completion
- Check `.mastra/output/` for successful build artifacts

### "PostHog network errors"
- These are expected due to blocked analytics domains
- Errors do not affect build success or application functionality
- Safe to ignore these specific network errors

### "No test specified" error
- This project has no tests configured
- Do not attempt to run `pnpm run test`
- Manual testing through development server is required

## Development Workflow

1. **Initial Setup**: Install pnpm, run `pnpm install`, copy `.env.example` to `.env`
2. **Environment Configuration**: Add real API keys to `.env` file
3. **Development**: Use `pnpm run dev` for active development with hot reloading
4. **Testing**: Manual testing via development server - no automated tests available
5. **Production Build**: Use `pnpm run build` (15-20 minutes) then `pnpm run start`
6. **Code Changes**: Focus on `src/mastra/` directory for agent and tool modifications

## CRITICAL TIMEOUT SETTINGS

- **`pnpm install`**: Set timeout to 120+ seconds (actual: ~45 seconds)
- **`pnpm run build`**: Set timeout to 30+ minutes (actual: 15-20 minutes) - NEVER CANCEL
- **`pnpm run dev`**: Set timeout to 180+ seconds for initial startup
- **`pnpm run start`**: Set timeout to 180+ seconds for initial startup

Always wait for commands to complete naturally. Long build times are normal for this Mastra AI application.