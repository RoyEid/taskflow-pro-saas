<a id="readme-top"></a>

<p align="center">
  <img src="docs/banner.svg" width="100%" alt="TaskFlow Pro: projects, tasks and team chat in one shared workspace. A card moves from In progress to Review on a task board.">
</p>

<h1 align="center">TaskFlow Pro</h1>

<p align="center">
  <b>Project management for small teams: clients, projects, a task board and live chat in one shared workspace.</b>
</p>

<p align="center">
  <a href="https://task-flow-pro-project-management-cl.vercel.app"><img alt="Live app on Vercel" src="https://img.shields.io/badge/Live_app-open-FFB21C?style=flat-square&labelColor=17140D&logo=vercel&logoColor=white"></a>
  <img alt="React 19" src="https://img.shields.io/badge/React-19-17140D?style=flat-square&logo=react&logoColor=61DAFB">
  <img alt="Express 5" src="https://img.shields.io/badge/Express-5-17140D?style=flat-square&logo=express&logoColor=white">
  <img alt="MongoDB with Mongoose 9" src="https://img.shields.io/badge/MongoDB-Mongoose_9-17140D?style=flat-square&logo=mongodb&logoColor=47A248">
  <img alt="Socket.IO 4.8" src="https://img.shields.io/badge/Socket.IO-4.8-17140D?style=flat-square&logo=socketdotio&logoColor=white">
  <img alt="Docker" src="https://img.shields.io/badge/Docker-Compose-17140D?style=flat-square&logo=docker&logoColor=2496ED">
</p>

<p align="center">
  <a href="#overview">Overview</a> &nbsp;•&nbsp;
  <a href="#features">Features</a> &nbsp;•&nbsp;
  <a href="#screenshots">Screenshots</a> &nbsp;•&nbsp;
  <a href="#architecture">Architecture</a> &nbsp;•&nbsp;
  <a href="#getting-started">Getting started</a> &nbsp;•&nbsp;
  <a href="#api">API</a> &nbsp;•&nbsp;
  <a href="#limitations-and-next-steps">Next steps</a>
</p>

| At a glance | |
|:--|:--|
| **What it does** | A team plans client work on a board and talks about it in the same place. |
| **Problem it solves** | Tasks, clients and messages are usually spread over several tools. |
| **Built with** | React 19, Express 5, MongoDB, Socket.IO, Tailwind CSS 4 |
| **Skills shown** | REST API design, real-time messaging, role-based access, authentication, file streaming, deployment |
| **Size** | 82 API endpoints, 15 data models, 21 pages |
| **Try it** | [Open the live app](https://task-flow-pro-project-management-cl.vercel.app) or [run it locally](#getting-started) |

---

## Overview

**The problem.** A small team that works for clients has to answer the same questions every day: who does what, what is
blocked, and what did the client say? The answers are often in a spreadsheet, a chat app and an inbox.

**The solution.** TaskFlow Pro gives each team a **workspace**. A workspace has members, clients, projects, tasks and one
team chat. Every request is checked against the role of the user in that workspace, so one account can be the owner of
one workspace and a normal member of another.

## Features

| Area | What you can do |
|:--|:--|
| **Task board** | Five columns: to do, in progress, review, done, blocked. Tasks have an assignee, a priority, a due date and comments. |
| **Team chat** | Text, images, files, stickers and voice messages. Typing and online status, read receipts, unread counters, search. |
| **Clients and projects** | Each project belongs to a client and has its own status, priority, due date and progress. |
| **Dashboard** | Totals, overdue tasks, a trend chart and recent activity. You can export it as a PDF report. |
| **Members** | Invite people who have an account, with a link that expires after 7 days. Three roles: owner, admin and member. |
| **Search** | <kbd>Ctrl</kbd> + <kbd>K</kbd> finds projects, tasks, clients and members. |
| **Notifications** | Inside the app and by email. Each user chooses which emails to receive. |
| **Accounts** | Email with a verification code, Google, or GitHub. |
| **Help assistant** | Answers questions about how to use the app. It follows fixed rules and does not use an AI model. |
| **Themes** | Light and dark. |

## Screenshots

Real screens of the app with sample data. They follow the light or dark theme of your GitHub.

**Task board**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screens/board-dark.png">
  <img src="docs/screens/board-light.png" width="100%" alt="Task board with the columns To Do, In Progress, Review, Done and Blocked">
</picture>

**Dashboard**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screens/dashboard-dark.png">
  <img src="docs/screens/dashboard-light.png" width="100%" alt="Dashboard with four totals, a bar chart of the task volume and the latest updates">
</picture>

<details>
<summary><b>More screens: team chat and search</b></summary>
<br>

**Team chat**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screens/chat-dark.png">
  <img src="docs/screens/chat-light.png" width="100%" alt="Workspace chat with messages from three members and the list of online members">
</picture>

**Search with Ctrl + K**

<img src="docs/screens/search.png" width="100%" alt="Search window with two tasks that contain the word check">

</details>

## Tech stack

| Layer | Technology | Used for |
|:--|:--|:--|
| Frontend | React 19, React Router 8, Vite 8 | Single-page app |
| Interface | Tailwind CSS 4, Headless UI, Motion, Lucide | Styles, accessible menus, animation, icons |
| Backend | Node.js, Express 5 | REST API |
| Real time | Socket.IO 4.8 | Chat, presence, typing, unread counters |
| Database | MongoDB with Mongoose 9, GridFS | Data and chat files |
| Accounts | JSON Web Tokens, bcrypt, Passport | Sessions, password hashes, Google and GitHub sign-in |
| Protection | Helmet, CORS list, express-validator | HTTP headers, allowed origins, input checks |
| Email | Nodemailer over SMTP | Codes, invitations, notifications |
| Reports | jsPDF | PDF export of the dashboard |
| Hosting | Vercel, Render, Docker | Frontend, backend, containers |

## Architecture

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#FFB21C","primaryTextColor":"#17140D","primaryBorderColor":"#17140D","lineColor":"#6E7781","textColor":"#17140D","clusterBkg":"#FFF3D6","clusterBorder":"#E09400","titleColor":"#17140D","edgeLabelBackground":"#FFF3D6","tertiaryColor":"#FFF3D6","tertiaryTextColor":"#17140D","actorBkg":"#FFB21C","actorBorder":"#17140D","actorTextColor":"#17140D","actorLineColor":"#6E7781","signalColor":"#6E7781","signalTextColor":"#6E7781","noteBkgColor":"#FFF3D6","noteTextColor":"#17140D","noteBorderColor":"#E09400","attributeBackgroundColorOdd":"#FFFFFF","attributeBackgroundColorEven":"#FFF3D6","transitionColor":"#6E7781","transitionLabelColor":"#17140D","stateLabelColor":"#17140D","labelBoxBkgColor":"#FFF3D6","labelBoxBorderColor":"#E09400","labelTextColor":"#17140D","loopTextColor":"#6E7781","activationBkgColor":"#FFF3D6","activationBorderColor":"#E09400","secondaryColor":"#FFF3D6","secondaryBorderColor":"#E09400","tertiaryBorderColor":"#E09400","rowOdd":"#FFFFFF","rowEven":"#FFF3D6","useGradient":false,"gradientStart":"#17140D","gradientStop":"#17140D"}}}%%
flowchart LR
  subgraph Browser
    UI["React app"]
  end
  subgraph Server["Express server"]
    direction TB
    MW["Helmet, CORS, token check"] --> VAL["Input validation"]
    VAL --> ROLE["Role check for this workspace"]
    ROLE --> CTRL["Controllers and services"]
    WS["Socket.IO chat"]
  end
  UI -- "REST, JSON" --> MW
  UI <-- "WebSocket" --> WS
  CTRL --> DB[("MongoDB")]
  WS --> DB
  CTRL --> FILES[("GridFS chat files")]
  CTRL --> MAIL["SMTP email"]
  UI -. "sign in" .-> OAUTH["Google, GitHub"]
```

### What happens when a task moves to Review

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#FFB21C","primaryTextColor":"#17140D","primaryBorderColor":"#17140D","lineColor":"#6E7781","textColor":"#17140D","clusterBkg":"#FFF3D6","clusterBorder":"#E09400","titleColor":"#17140D","edgeLabelBackground":"#FFF3D6","tertiaryColor":"#FFF3D6","tertiaryTextColor":"#17140D","actorBkg":"#FFB21C","actorBorder":"#17140D","actorTextColor":"#17140D","actorLineColor":"#6E7781","signalColor":"#6E7781","signalTextColor":"#6E7781","noteBkgColor":"#FFF3D6","noteTextColor":"#17140D","noteBorderColor":"#E09400","attributeBackgroundColorOdd":"#FFFFFF","attributeBackgroundColorEven":"#FFF3D6","transitionColor":"#6E7781","transitionLabelColor":"#17140D","stateLabelColor":"#17140D","labelBoxBkgColor":"#FFF3D6","labelBoxBorderColor":"#E09400","labelTextColor":"#17140D","loopTextColor":"#6E7781","activationBkgColor":"#FFF3D6","activationBorderColor":"#E09400","secondaryColor":"#FFF3D6","secondaryBorderColor":"#E09400","tertiaryBorderColor":"#E09400","rowOdd":"#FFFFFF","rowEven":"#FFF3D6","useGradient":false,"gradientStart":"#17140D","gradientStop":"#17140D"}}}%%
sequenceDiagram
  participant M as Maya
  participant A as React app
  participant S as Express API
  participant D as MongoDB
  M->>A: chooses the status Review
  A->>S: PATCH /tasks/:taskId/status with the token
  S->>S: check the token and the input
  S->>D: is Maya an active member of this workspace?
  D-->>S: yes, role member
  S->>D: save the status, write the activity log
  S->>D: notify the assignee and the creator of the task
  S-->>A: 200 and the new task
  A-->>M: the card is in the Review column
```

### Roles

| Action | Owner | Admin | Member |
|:--|:-:|:-:|:-:|
| See projects, tasks, clients, members and the dashboard | ✅ | ✅ | ✅ |
| Create a task, change its status, comment, chat | ✅ | ✅ | ✅ |
| Edit or delete tasks | ✅ | ✅ | – |
| Create, edit and delete clients and projects | ✅ | ✅ | – |
| Invite people and cancel invitations | ✅ | ✅ | – |
| Change roles, remove members | ✅ | – | – |
| Rename or delete the workspace, start a new chat | ✅ | – | – |

A member can only give a new task to himself or herself. Everyone can edit or delete their own comments.

### Data model

```mermaid
%%{init: {"theme":"base","themeVariables":{"primaryColor":"#FFB21C","primaryTextColor":"#17140D","primaryBorderColor":"#17140D","lineColor":"#6E7781","textColor":"#17140D","clusterBkg":"#FFF3D6","clusterBorder":"#E09400","titleColor":"#17140D","edgeLabelBackground":"#FFF3D6","tertiaryColor":"#FFF3D6","tertiaryTextColor":"#17140D","actorBkg":"#FFB21C","actorBorder":"#17140D","actorTextColor":"#17140D","actorLineColor":"#6E7781","signalColor":"#6E7781","signalTextColor":"#6E7781","noteBkgColor":"#FFF3D6","noteTextColor":"#17140D","noteBorderColor":"#E09400","attributeBackgroundColorOdd":"#FFFFFF","attributeBackgroundColorEven":"#FFF3D6","transitionColor":"#6E7781","transitionLabelColor":"#17140D","stateLabelColor":"#17140D","labelBoxBkgColor":"#FFF3D6","labelBoxBorderColor":"#E09400","labelTextColor":"#17140D","loopTextColor":"#6E7781","activationBkgColor":"#FFF3D6","activationBorderColor":"#E09400","secondaryColor":"#FFF3D6","secondaryBorderColor":"#E09400","tertiaryBorderColor":"#E09400","rowOdd":"#FFFFFF","rowEven":"#FFF3D6","useGradient":false,"gradientStart":"#17140D","gradientStop":"#17140D"}}}%%
erDiagram
  USER ||--o{ WORKSPACE_MEMBER : "is"
  WORKSPACE ||--o{ WORKSPACE_MEMBER : "has"
  WORKSPACE ||--o{ WORKSPACE_INVITATION : "sends"
  WORKSPACE ||--o{ CLIENT : "works for"
  CLIENT ||--o{ PROJECT : "orders"
  PROJECT ||--o{ TASK : "contains"
  USER |o--o{ TASK : "assignee"
  TASK ||--o{ COMMENT : "has"
  WORKSPACE ||--o{ MESSAGE : "chat"
  USER ||--o{ MESSAGE : "sends"
  USER ||--o{ NOTIFICATION : "receives"
  WORKSPACE_MEMBER {
    string role "owner, admin, member"
    string status "active, invited, disabled"
  }
  PROJECT {
    string status "planning, active, on_hold, completed, cancelled"
    string priority "low, medium, high"
  }
  TASK {
    string status "todo, in_progress, review, done, blocked"
    string priority "low, medium, high"
    date dueDate
  }
  MESSAGE {
    string type "text, image, file, sticker, audio"
  }
```

Other models: `ChatReadState`, `NotificationPreference`, `ActivityLog`, `Feedback` and `SupportRequest`.

## Project structure

```text
taskflow-pro-saas/
├── backend/
│   ├── scripts/          Moves old chat files into GridFS
│   └── src/
│       ├── config/       Database and Passport
│       ├── controllers/  One file for each area
│       ├── middleware/   Token, role, validation, rate limit, errors
│       ├── models/       15 Mongoose models
│       ├── routes/       16 route files
│       ├── services/     Chat, notifications, activity log, assistant
│       ├── sockets/      Socket.IO chat
│       └── validators/   Input rules
├── frontend/
│   └── src/
│       ├── components/   Shared parts, landing page, UI kit
│       ├── context/      User, workspace, chat, theme, assistant
│       ├── pages/        One file for each page
│       └── services/     Calls to the API
├── docs/                 Pictures for this README
└── docker-compose.yml
```

## Getting started

**You need:** Node.js 22 and a MongoDB database (local, or a free MongoDB Atlas cluster).

```bash
git clone https://github.com/RoyEid/taskflow-pro-saas.git
cd taskflow-pro-saas
```

**1. Start the backend** on port 5000

```bash
cd backend
npm install
cp .env.example .env      # then set MONGO_URI and JWT_SECRET
npm run dev
```

**2. Start the frontend** on port 5173, in a second terminal

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

**3. Open** http://localhost:5173 and create an account.

> [!NOTE]
> A new account needs the code from the verification email, so the `EMAIL_*` values must be real. For a quick local test
> without email, set `isEmailVerified` to `true` for your user in MongoDB.

**With Docker**

```bash
docker compose up -d --build
```

This starts the backend (port 5000) and the frontend (port 5173). It does not start a database: put the address of your
MongoDB in `backend/.env` first.

<details>
<summary><b>Environment variables</b></summary>
<br>

`backend/.env`

| Variable | Needed | Meaning |
|:--|:-:|:--|
| `MONGO_URI` | ✅ | Address of the database |
| `JWT_SECRET` | ✅ | Long random text that signs the tokens |
| `JWT_EXPIRES_IN` | ✅ | How long a sign-in lasts, for example `7d` |
| `PORT`, `NODE_ENV` | – | Port (5000) and mode |
| `FRONTEND_URL` | ✅ | Allowed origin, and the base of the links in emails |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS` | For email | SMTP account |
| `EMAIL_FROM`, `EMAIL_FROM_NAME` | – | Sender of the emails |
| `FEEDBACK_NOTIFY_EMAIL`, `SUPPORT_NOTIFY_EMAIL` | – | Who receives feedback and support requests |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL` | For Google | Google sign-in |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `GITHUB_CALLBACK_URL` | For GitHub | GitHub sign-in |
| `AI_DAILY_MESSAGE_LIMIT` | – | Messages to the help assistant per user and day |

`frontend/.env`

| Variable | Needed | Meaning |
|:--|:-:|:--|
| `VITE_API_URL` | ✅ | Address of the API, for example `http://localhost:5000/api` |

The example file also has `AI_PROVIDER`, `CLOUDFLARE_*` and `AI_HOURLY_ACTION_LIMIT`. The present code does not need them.

</details>

<details>
<summary><b>Deployment: Vercel and Render</b></summary>
<br>

| Part | Host | Settings |
|:--|:--|:--|
| Frontend | Vercel | Root `frontend`, build `npm run build`, output `dist`, variable `VITE_API_URL` |
| Backend | Render | Root `backend`, build `npm install`, start `npm start`, the variables above |
| Database | MongoDB Atlas | Put the connection address in `MONGO_URI` |

Set `FRONTEND_URL` and both `*_CALLBACK_URL` values to the public addresses.

</details>

## API

All paths start with `/api`. Send the token as `Authorization: Bearer <token>`. `:ws` means `:workspaceId`.

<details>
<summary><b>REST endpoints (82)</b></summary>
<br>

**Accounts** `/auth`

| Method | Path | Who |
|:--|:--|:--|
| POST | `/register`, `/login`, `/verify-email`, `/resend-verification` | Everyone |
| POST | `/forgot-password`, `/reset-password` | Everyone |
| GET | `/google`, `/google/callback`, `/github`, `/github/callback` | Everyone |
| GET | `/me` | Signed in |
| PATCH | `/profile`, `/change-password` | Signed in |

**Workspaces and members** `/workspaces`

| Method | Path | Who |
|:--|:--|:--|
| GET, POST | `/` | Signed in |
| GET | `/:ws`, `/:ws/activity`, `/:ws/dashboard`, `/:ws/members` | All roles |
| PATCH, DELETE | `/:ws` | Owner |
| GET, POST | `/:ws/invitations` | Owner, admin |
| PATCH | `/:ws/invitations/:inviteId/cancel` | Owner, admin |
| PATCH | `/:ws/members/:memberId/role` | Owner |
| DELETE | `/:ws/members/:memberId` | Owner |

**Clients, projects, tasks and comments** `/workspaces/:ws`

| Method | Path | Who |
|:--|:--|:--|
| GET | `/clients`, `/clients/:clientId` | All roles |
| POST | `/clients` | Owner, admin |
| PUT, DELETE | `/clients/:clientId` | Owner, admin |
| GET | `/projects`, `/projects/:projectId` | All roles |
| POST | `/projects` | Owner, admin |
| PUT, DELETE | `/projects/:projectId` | Owner, admin |
| GET, POST | `/projects/:projectId/tasks` | All roles |
| GET | `/projects/:projectId/tasks/:taskId` | All roles |
| PATCH | `/projects/:projectId/tasks/:taskId/status` | All roles |
| PUT, DELETE | `/projects/:projectId/tasks/:taskId` | Owner, admin |
| GET, POST | `/projects/:projectId/tasks/:taskId/comments` | All roles |
| GET | `/projects/:projectId/tasks/:taskId/comments/:commentId` | All roles |
| PUT, DELETE | `/projects/:projectId/tasks/:taskId/comments/:commentId` | Author, owner, admin |

**Chat** `/workspaces/:ws/messages`

| Method | Path | Who |
|:--|:--|:--|
| GET | `/`, `/meta`, `/unread-count`, `/search`, `/context/:messageId` | All roles |
| PATCH | `/read` | All roles |
| PATCH | `/:messageId` | Sender, for 15 minutes |
| DELETE | `/:messageId` | Sender for 7 days, owner always |
| POST | `/upload` | All roles, up to 10 MB |
| GET | `/attachments/:filename` | All roles |
| POST | `/start-new` | Owner |

**Personal** (signed in)

| Method | Path |
|:--|:--|
| GET | `/invitations/my`, `/invitations/:token` (the second one is public) |
| POST | `/invitations/my/:invitationId/accept`, `/invitations/my/:invitationId/decline` |
| POST | `/invitations/:token/accept`, `/invitations/:token/decline` |
| GET | `/notifications`, `/notifications/unread-count`, `/notifications/preferences` |
| PUT | `/notifications/preferences` |
| PATCH | `/notifications/read-all`, `/notifications/:id/read` |
| DELETE | `/notifications/clear-read`, `/notifications/:id` |
| GET | `/search` |
| POST | `/ai/assistant` (limited number of messages per day) |
| GET, POST, PUT, DELETE | `/feedback/my`, `/feedback`, `/feedback/:id`, `/feedback/:id` |
| GET, POST, PUT, DELETE | `/support/my`, `/support`, `/support/:id`, `/support/:id` |

</details>

<details>
<summary><b>Socket.IO events</b></summary>
<br>

| Direction | Events |
|:--|:--|
| App to server | `joinWorkspaceChat`, `leaveWorkspaceChat`, `setWorkspaceChatViewing`, `sendMessage`, `editMessage`, `deleteMessage`, `markMessagesRead`, `typing`, `startNewChat` |
| Server to app | `receiveMessage`, `messageEdited`, `messageDeleted`, `messagesRead`, `chatUnreadCount`, `workspaceChatPresence`, `workspaceChatTyping`, `workspaceChatArchived`, `workspaceDeleted`, `chatError` |

</details>

**Example**

```bash
curl -X PATCH "http://localhost:5000/api/workspaces/$WS/projects/$PROJECT/tasks/$TASK/status" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"review"}'
```

## Security

- Passwords, verification codes and reset codes are stored as bcrypt hashes. The codes expire after 15 minutes.
- Invitation links use 32 random bytes. The database keeps only their SHA-256 hash.
- Every workspace route reads the role from the database. The role is not taken from the token.
- Sign-in, verification codes and reset codes allow 10 wrong attempts in 15 minutes for each email address.
- Uploads are limited to 10 MB and to a list of file types.
- Secrets stay in `.env` files that Git ignores.

## Testing

There are no automated tests yet. `npm run lint` checks the frontend code with ESLint, and `npm run build` makes the
production build.

## Engineering challenges

| Challenge | How it is solved |
|:--|:--|
| Chat files must survive a new deployment | They are stored in MongoDB GridFS and not on the disk of the server. A script moves the old files. |
| Voice messages must start fast and allow seeking | The file route supports HTTP byte ranges and answers with `206 Partial Content`. |
| Unread counters must be right for people who are not looking at the chat | The server knows who has the chat open. It keeps a read state for each user and workspace. |
| One account has different rights in different workspaces | One middleware, `checkWorkspaceRole`, protects every workspace route. |

## Limitations and next steps

- [ ] Client approval for finished tasks
- [ ] Automated tests for the role rules and the chat
- [ ] Drag and drop on the board. Today the status is changed from a menu.
- [ ] File storage outside the database for large files

## Contributing

Ideas and bug reports are welcome. Open an [issue](https://github.com/RoyEid/taskflow-pro-saas/issues) first, then send a
pull request from your own branch.

## License

This repository has no license file yet. Please ask before you reuse the code.

## Author

**Roy Eid**, Computer and Communication Engineering  
[GitHub](https://github.com/RoyEid) &nbsp;•&nbsp; [LinkedIn](https://www.linkedin.com/in/royeid02/) &nbsp;•&nbsp; [roy.eid02@gmail.com](mailto:roy.eid02@gmail.com)

<p align="center">
  <a href="https://github.com/RoyEid"><img src="docs/footer.svg" width="100%" alt="Roy Eid, Computer and Communication Engineering. The wire spells his name as a UART signal."></a>
</p>

<p align="right"><a href="#readme-top">Back to top</a></p>
