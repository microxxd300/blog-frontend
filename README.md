# Field Notes Web

A full-stack multi-user blog platform. Users can sign up, write and publish posts, and read posts from other writers. Built with React, JWT authentication, and Django REST API.

## Tech Stack

**Frontend:**
- React 18 + Vite
- React Router for navigation
- JWT token-based auth (localStorage)
- Context API for global state
- Plain CSS with design tokens (no UI framework)

**Backend:**
- Django + Django REST Framework
- JWT authentication (simplejwt)
- PostgreSQL database (Supabase)
- Redis caching & Celery async tasks (Upstash)
- Rate limiting & ownership-based permissions

## Features

- 🔐 **User authentication** — sign up, log in, session persistence
- ✍️ **Write posts** — rich text editor, publish or save as draft
- 📝 **Manage posts** — edit and delete your own posts
- 👀 **Read posts** — browse all published posts, search, filter by status
- 🎨 **Clean design** — minimal, editorial-style UI (serif typography, no clutter)
- ♿ **Accessible** — semantic HTML, focus management, reduced-motion support

## Getting Started

### Prerequisites
- Node.js 16+
- Python 3.9+
- A running Django API (see backend setup below)

### Local Development

1. **Clone and install:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/field-notes-web.git
   cd field-notes-web
   npm install
   ```

2. **Create `.env` (optional, defaults to `http://127.0.0.1:8000/api/v1`):**
   ```
   VITE_API_URL=http://127.0.0.1:8000/api/v1
   ```

3. **Start the dev server:**
   ```bash
   npm run dev
   ```
   Open http://localhost:5173

4. **Make sure the backend is running:**
   ```bash
   cd ../api_advance
   python manage.py runserver
   ```

## Deployment

### Deploy to Vercel

1. Push this repo to GitHub
2. Go to **vercel.com** → **Import Project**
3. Select this repository
4. Set environment variable:
   - `VITE_API_URL` = your live API URL (e.g., `https://your-api.onrender.com/api/v1`)
5. Deploy

Then add the Vercel URL to the backend's `CORS_ALLOWED_ORIGINS` env var.

## Project Structure

```
src/
├── context/        AuthContext for global auth state
├── lib/            API client + formatting utilities
├── components/     Layout, ProtectedRoute, StatusBadge
├── pages/          HomePage, PostPage, LoginPage, RegisterPage, NewPostPage, EditPostPage
└── styles.css      Design system with CSS variables
```

## Key Design Decisions

- **No UI framework** — plain CSS with a solid design token system (colors, spacing, typography). This shows CSS proficiency and keeps the bundle small.
- **Context API for auth** — simpler than Redux for this scale; tokens live in localStorage.
- **Protected routes** — `ProtectedRoute` component prevents access to editor/settings without login, with auto-redirect to login.
- **Ownership-based editing** — users can only edit/delete their own posts (enforced by backend permissions).
- **Token auto-refresh** — the API client silently refreshes expired access tokens once; if that fails, you're logged out.

## Security Notes

- Passwords are hashed server-side (Argon2)
- Login is rate-limited (5 attempts/minute)
- JWT tokens stored in localStorage (standard for SPAs; trade-off: vulnerable to XSS, but mitigation is app-level)
- CORS enforced — only allowed origins can call the API
- All user input is escaped by React by default

## Next Steps / Future Ideas

- **User profiles** — view posts by a specific author
- **Comments** — readers can comment on posts
- **Drafts auto-save** — save editor state periodically
- **Markdown support** — render markdown in posts
- **Dark mode** — theme toggle

## Learn More

- [Django REST Framework](https://www.django-rest-framework.org/)
- [React Router](https://reactrouter.com/)
- [JWT Auth](https://en.wikipedia.org/wiki/JSON_Web_Token)
- [Vite](https://vitejs.dev/)

---

**Author:** [Your Name]  
**License:** MIT
