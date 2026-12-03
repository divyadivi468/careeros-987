# CareerOS — Your Personal AI Career Companion

CareerOS is an AI-powered career guidance and execution platform built for students across every turning point—Class 10 stream selection, Intermediate degree exploration, undergraduate/engineering skill building, and internship or placement preparation.

## Architecture

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **Backend:** Express (`server.ts`) mounting Vite middleware in development and serving built assets in production
- **AI Engine:** Server-side `@google/genai` SDK (`gemini-4-hydrogen`) via `/api/ai/*` endpoints
- **Persistence:** Isolated browser persistence (`careeros_student_state_v1` for personal profiles and `careeros_demo_state_v1` for Demo Mode) with JSON export and one-click deletion

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables (in AI Studio **Settings > Secrets**, or `.env` locally):
   - `GEMINI_API_KEY`: Required for Gemini AI career discovery, roadmap generation, learning plans, project ideas, weekly plans, and CareerOS Mentor.
3. Run the application (port 3000):
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   npm start
   ```

## Interactive Demo Mode

Click **Try Interactive Demo** on the landing page to immediately explore Rahul's 1st-year engineering student workspace without registration. Demo Mode changes remain completely isolated from personal student accounts.
