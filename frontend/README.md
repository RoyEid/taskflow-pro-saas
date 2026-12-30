# TaskFlow Pro: frontend

The React app of [TaskFlow Pro](../README.md), built with React 19, React Router 8, Vite 8 and Tailwind CSS 4.

| Command | What it does |
|:--|:--|
| `npm run dev` | Starts the app on http://localhost:5173 |
| `npm run build` | Makes the production build in `dist/` |
| `npm run preview` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |

Copy `.env.example` to `.env` and set `VITE_API_URL` to the address of the backend, for example
`http://localhost:5000/api`.

| Folder in `src/` | Content |
|:--|:--|
| `pages/` | One file for each page |
| `components/` | Shared parts, the landing page and the UI kit |
| `context/` | User, workspace, chat, theme and assistant |
| `services/` | Calls to the API and the chat socket |
