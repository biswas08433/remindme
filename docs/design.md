# Reminder Web App Design Document

## Overview

A simple reminder application built with SvelteKit that allows users to create, view, edit, and delete reminders.

## Tech Stack

- **Framework**: SvelteKit
- **Database**: SQLite (via better-sqlite3)
- **Styling**: CSS (or Tailwind CSS)
- **Deployment**: Node adapter

## Core Features

- Create reminders with title, description, and datetime
- View all reminders (sorted by date)
- Edit existing reminders
- Delete reminders
- Mark reminders as complete

## Data Model

### Reminder

```
{
  id: integer (primary key, auto-increment)
  title: string (required, max 200 chars)
  description: string (optional, max 1000 chars)
  reminderDate: datetime (required)
  isCompleted: boolean (default: false)
  createdAt: datetime (auto-generated)
  updatedAt: datetime (auto-generated)
}
```

## API Endpoints

### GET /api/reminders

- **Purpose**: Fetch all reminders
- **Response**: `{ reminders: Reminder[] }`
- **Query params**:
  - `completed` (optional): filter by completion status
  - `sort` (optional): 'asc' | 'desc' (by reminderDate)

### POST /api/reminders

- **Purpose**: Create a new reminder
- **Request body**: `{ title, description?, reminderDate }`
- **Response**: `{ reminder: Reminder }`
- **Status**: 201 on success

### GET /api/reminders/[id]

- **Purpose**: Get a single reminder
- **Response**: `{ reminder: Reminder }`
- **Status**: 404 if not found

### PUT /api/reminders/[id]

- **Purpose**: Update a reminder
- **Request body**: `{ title?, description?, reminderDate?, isCompleted? }`
- **Response**: `{ reminder: Reminder }`
- **Status**: 404 if not found

### DELETE /api/reminders/[id]

- **Purpose**: Delete a reminder
- **Response**: `{ success: true }`
- **Status**: 404 if not found

## Page Routes

### / (Home)

- Displays list of all reminders
- Tabs/filters for: All, Upcoming, Completed
- "New Reminder" button

### /new

- Form to create a new reminder
- Fields: title, description, date, time
- Cancel and Save buttons

### /edit/[id]

- Pre-populated form to edit existing reminder
- Same fields as create form
- Delete button included

## Data Flow

### Creating a Reminder

```
User fills form → Submit → POST /api/reminders →
Insert to DB → Return new reminder →
Redirect to home → Display updated list
```

### Viewing Reminders

```
Load home page → GET /api/reminders →
Query DB (sorted by date) → Return reminders →
Render list with SvelteKit component
```

### Updating a Reminder

```
Click edit → Load /edit/[id] → GET /api/reminders/[id] →
Populate form → User edits → Submit → PUT /api/reminders/[id] →
Update DB → Return updated reminder → Redirect to home
```

### Deleting a Reminder

```
Click delete → Confirm dialog → DELETE /api/reminders/[id] →
Remove from DB → Return success →
Redirect/refresh list
```

### Marking Complete

```
Click checkbox → PUT /api/reminders/[id] →
Update isCompleted in DB → Return updated reminder →
Update UI (strike-through, move to completed section)
```

## File Structure

```
src/
├── lib/
│   ├── db/
│   │   └── database.js       # SQLite connection & queries
│   ├── components/
│   │   ├── ReminderCard.svelte
│   │   ├── ReminderForm.svelte
│   │   └── ReminderList.svelte
│   └── utils/
│       └── validation.js     # Form validation helpers
├── routes/
│   ├── +page.svelte          # Home page
│   ├── +page.server.js       # Load reminders SSR
│   ├── new/
│   │   └── +page.svelte      # Create reminder page
│   ├── edit/
│   │   └── [id]/
│   │       ├── +page.svelte
│   │       └── +page.server.js
│   └── api/
│       └── reminders/
│           ├── +server.js    # GET, POST
│           └── [id]/
│               └── +server.js # GET, PUT, DELETE
└── app.html
```

## Database Schema (SQLite)

```sql
CREATE TABLE reminders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  reminderDate TEXT NOT NULL,
  isCompleted INTEGER DEFAULT 0,
  createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
  updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reminderDate ON reminders(reminderDate);
CREATE INDEX idx_isCompleted ON reminders(isCompleted);
```

## Validation Rules

- **Title**: Required, 1-200 characters
- **Description**: Optional, max 1000 characters
- **ReminderDate**: Required, must be valid datetime, can be in past
- **isCompleted**: Boolean

## Error Handling

- 400: Bad request (validation errors)
- 404: Reminder not found
- 500: Server error (database issues)

Each API response includes error messages in format:

```json
{
	"error": "Error message",
	"details": {}
}
```

## Future Enhancements

- User authentication
- Recurring reminders
- Categories/tags
- Email/push notifications
- Search functionality
- Dark mode
