## 1. System Design Document — To-Do List App

# 1.1 Problem Statement

We want a multi-user To-Do List application where each user can:
* Sign up / log in
* Create, read, update, delete their own tasks
* Organize tasks by status (todo / in-progress / done), priority, due date
* Mark tasks completed
* (Stretch) Create task lists / projects
* (Stretch) Sync across devices

We also care about:
* Clean API design
* Persisted data
* Auth done properly


# 1.2 Core Functional Requirements

These are MUST-haves.

1. User Management
* Register with email + password
* Log in
* Log out / invalidate session

2. Task Management

* Create a task with:
    title (required)
    description (optional)
    status (default "todo")
    priority (default "normal")
    dueDate (optional)

* Edit any of the above
* Toggle completed (boolean)
* Delete task

3. Task Retrieval
* Get all tasks for the logged-in user
* Filter/sort by:
    status
    priority
    due date ascending
    only uncompleted / only completed

4. Security / Privacy
* A user can access only their own tasks
* Passwords are hashed
* Auth is enforced on every task route


# 1.3 Nice-to-haves / Future Extensions

These are good to mention in interviews:

* Task lists / projects:
    e.g. "Work", "Personal", "Shopping"
* Reminders / notifications
* Activity log / history (audit trail)
* Collaboration (shared lists)
* Offline-first (local cache, sync on reconnect)
* Mobile app reuse via same backend (API-first design)


# 1.4 Non-Functional Requirements

* Reliability
    No task loss after creating it (durable writes to DB)
    Server should fail gracefully (proper 4xx/5xx)

* Performance
    P95 GET /tasks under ~200ms for normal user load
    Single page app should feel instant after first load

* Security
    Hash passwords with bcrypt/argon2
    Store JWT refresh tokens securely (httpOnly cookies)
    Validate all inputs

* Scalability (for resume talk)
    App should support future horizontal scaling by:
    Stateless API server
    External DB
    Token-based auth

* Maintainability
    Clear layering: route → controller → service → data access
    Strong typing with TypeScript (even if Svelte front + Node backend is JS today, we’ll define types and keep the door open)


# 1.5 Tech Stack

* Frontend
    Svelte (or SvelteKit if we later want SSR / routing / auth protection)
    Component goals:
        TaskList
        TaskItem
        TaskEditor / Modal
        FiltersBar
        Auth pages (Login, Register)

* Backend
    Node.js + Express
    Authentication middleware (JWT or session-based)
    Controllers and services

* Database
    MongoDB
    Because it’s easy to model per-user documents and iterate fast
    (We can argue Mongo is fine for this scale, and flexible for future subtasks/comments)

* Auth
    Access token (short-lived JWT)
    Refresh token (httpOnly cookie)
    Password hashing via bcrypt


# 1.6 High-Level Architecture

* Flow for a typical action (Create Task):
    User hits UI → "Add Task"
    Frontend calls POST /api/tasks with JWT in Authorization header
    Express auth middleware validates token and extracts userId
    TaskService creates a Task in Mongo with ownerId = userId
    Response returns the new task
    UI updates state

* This separation is important:
    Frontend never talks directly to DB
    Backend never trusts frontend for identity (always derives userId from token)
    DB enforces ownership via storing ownerId per task


# 1.7 Data Model

We’ll define main collections: users, tasks.

* User
    {
    "_id": "ObjectId",
    "email": "string",
    "passwordHash": "string", 
    "createdAt": "ISODate",
    "updatedAt": "ISODate"
    }

Notes:
    No plaintext password ever stored.
    Email should be unique indexed.

* Task
    {
    "_id": "ObjectId",
    "ownerId": "ObjectId", 
    "title": "string",
    "description": "string | null",
    "status": "todo" | "in_progress" | "done",
    "priority": "low" | "normal" | "high",
    "dueDate": "ISODate | null",
    "completed": "boolean",
    "createdAt": "ISODate",
    "updatedAt": "ISODate"
    }


* Indexes to plan:
    ownerId (to fetch all tasks for a user fast)
    compound index (ownerId, status)
    optional (ownerId, dueDate) for sorting upcoming deadlines

    Scalability reasoning: with indexes, GET /tasks?status=todo stays fast even with thousands of tasks.


# 1.8 API Design (REST)
Auth

* POST /api/auth/register
    body: { email, password }
    creates user

* POST /api/auth/login
    body: { email, password }
    returns { accessToken } and sets refresh cookie

* POST /api/auth/refresh
    returns new { accessToken } if refresh token valid

* POST /api/auth/logout
    invalidates refresh token (server-side blacklist or rotate strategy)

Tasks
All require valid access token.

* GET /api/tasks
    query params:
        status (optional)
        priority (optional)
        completed (optional, true/false)
        sortBy=dueDate|createdAt
        sortDir=asc|desc
    returns tasks of that user only

* POST /api/tasks
    body:

    {
    "title": "Buy milk",
    "description": "from grocery store",
    "priority": "high",
    "dueDate": "2025-10-28T18:00:00.000Z"
    }


* PATCH /api/tasks/:taskId
    body: any subset of fields
    server first checks: does this task.ownerId match req.user.id?

* DELETE /api/tasks/:taskId
    deletes only if owned by user

Future:
    POST /api/lists etc. will extend this in a clean way.


# 1.9 Component Design (Frontend)

We’ll treat it like a small real app, not spaghetti.

* Stores (Svelte):
    authStore
    { user, accessToken, isAuthenticated }
    taskStore
    tasks[]
    helper methods: fetchTasks, addTask, updateTask, removeTask

* Pages:
    LoginPage.svelte
    RegisterPage.svelte
    TaskBoardPage.svelte

* Components:
    TaskList.svelte
        renders list of TaskItem

    TaskItem.svelte
        shows title, priority, due date, checkbox to toggle

    TaskEditorModal.svelte
        create or edit task

    FilterBar.svelte
        dropdowns for status/priority/sort

* Reasoning:
    Split page state from UI controls to avoid re-renders everywhere.
    Shows that you understand state management.


# 1.10 Security Model

We are cleanly separating authentication (you are who you say you are) and authorization (you can only touch your own tasks).

* Password security
    bcrypt/argon2 hash before storing

* Transport
    HTTPS only

* Auth
    Requests must include Authorization: Bearer <accessToken>
    Backend middleware decodes/validates token signature

* Data authorization
    Every task query is filtered by ownerId === req.user.id

* Refresh token
    Sent/stored in httpOnly cookie so JS cannot read it
    Rotation strategy to prevent reuse after logout/theft


# 1.11 Scaling Thoughts / Future Architecture Evolution

* Right now:
    Single Express server
    Single MongoDB instance

* Future growth:
    Horizontal scale API
        Make backend stateless so N instances behind a load balancer
        Session auth stays fine because JWT is stateless

    DB scale
        Shard tasks by ownerId
        This naturally partitions data per user

    Notifications / reminders
        Add job queue (Redis + worker)
        Worker scans for upcoming due tasks and sends email/push

    Real-time sync
        Add WebSocket service
        Publish task updates to all active clients of that user