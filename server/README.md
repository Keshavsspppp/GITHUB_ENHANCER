# DevInsight Backend

Express API for GitHub OAuth, profile ingestion, and Groq-powered analysis.

## Setup

1. Install dependencies:

   npm install

2. Create a `.env` file from `.env.example`.

3. Start the API:

   npm run dev

## Environment Variables

- `PORT`
- `CLIENT_URL`
- `SERVER_URL`
- `GITHUB_CLIENT_ID`
- `GITHUB_CLIENT_SECRET`
- `GITHUB_TOKEN`
- `GROQ_API_KEY`
- `GROQ_MODEL`

## Routes

- `GET /health`
- `GET /auth/github`
- `GET /auth/github/callback`
- `POST /auth/logout`
- `GET /api/profile`
- `GET /api/repos`
- `POST /api/analyze`
- `POST /api/readme`
- `POST /api/career`

## Notes

- GitHub OAuth tokens are stored in an httpOnly cookie.
- `COOKIE_NAME` is the cookie key name, not the token itself. Set it to any stable string like `devinsight_token`.
- Groq requests use `groq-sdk` with the configured model.
- If `CLIENT_URL` is not set, the OAuth callback returns JSON instead of redirecting.