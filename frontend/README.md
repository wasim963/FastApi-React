# Postly frontend

Next.js frontend for the adjacent FastAPI backend.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

The frontend defaults to `http://localhost:8000`. Set
`NEXT_PUBLIC_API_URL` in `.env.local` when the backend uses another URL.

## Pages

- `/posts` - public posts list and search
- `/posts/new` - create a post
- `/posts/[id]` - post detail with owner-only edit/delete actions
- `/posts/[id]/edit` - edit an owned post
- `/login` - JWT login
- `/register` - account registration
- `/profile` - current user profile
- `/profile/edit` - edit current user profile
