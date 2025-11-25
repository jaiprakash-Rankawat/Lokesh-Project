# IdeaFlowHub - Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

The application requires a **Gemini API key** for AI-powered features (idea generation and grammar checking).

#### Getting Your Gemini API Key

1. Visit [Google AI Studio](https://ai.google.dev/)
2. Click **"Get API Key"** in the top navigation
3. Sign in with your Google account
4. Click **"Create API Key"** 
5. Copy the generated API key (it starts with `AIzaSy...`)

#### Configure Your API Key

1. Copy the `.env.example` file to create a new `.env` file:
   ```bash
   cp .env.example .env
   ```
   
   Or on Windows PowerShell:
   ```powershell
   Copy-Item .env.example .env
   ```

2. Open the `.env` file in your text editor

3. Replace `your_gemini_api_key_here` with your actual API key:
   ```
   GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

4. Save the file

> **Note**: The `.env` file is already in `.gitignore` so your API key won't be committed to version control.

### 3. Run the Development Server

```bash
npm run dev
```

The application should now start successfully! The server will typically run on `http://localhost:5000` or similar.

## Available Scripts

- **`npm run dev`** - Start development server with hot reload
- **`npm run build`** - Build for production
- **`npm start`** - Run production build
- **`npm run check`** - Type check with TypeScript
- **`npm run db:push`** - Push database schema changes

## Troubleshooting

### "Gemini API key not configured" Error

If you see this error in the browser console or API responses:
1. Make sure you created the `.env` file (not `.env.example`)
2. Verify your API key is correctly pasted in the `.env` file
3. Restart the development server after changing `.env`

### API Key Not Working

1. Verify the API key is valid at [Google AI Studio](https://ai.google.dev/)
2. Make sure the API key has the necessary permissions
3. Check if you've exceeded the free tier quota (if applicable)

### Windows-Specific Issues

The project now uses `cross-env` to ensure npm scripts work on Windows PowerShell, Command Prompt, and Unix shells. If you still encounter issues:
1. Make sure you ran `npm install` to get the latest dependencies
2. Try closing and reopening your terminal
3. Ensure you're in the project directory when running commands

## Features

- **AI Idea Generation**: Generate creative ideas using Gemini AI
- **Grammar Checking**: Check and improve your writing with AI assistance
- **Post Management**: Create, read, update, and delete posts
- **Modern UI**: Built with React, Tailwind CSS, and Radix UI components

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Radix UI
- **Backend**: Express.js, Node.js
- **AI**: Google Gemini API
- **Database**: Drizzle ORM with Neon PostgreSQL (or in-memory storage)
- **TypeScript**: Full type safety across the stack
