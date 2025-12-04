# Family Hub Database Schema (Initial Draft)

This document outlines the initial database schema for the Family Hub application. We will use SQLite for simplicity and efficiency.

## Core Tables

### `users`
Stores information about each family member.

| Column | Type | Description |
|---|---|---|
| `id` | INTEGER | PRIMARY KEY, Auto-incrementing unique identifier for the user. |
| `name` | TEXT | NOT NULL. The first name of the family member (e.g., "Isaac"). |
| `username` | TEXT | NOT NULL, UNIQUE. A unique username for login (e.g., "isaac"). |
| `password_hash` | TEXT | NOT NULL. The hashed password for the user. |
| `avatar_url` | TEXT | A URL to a profile picture or avatar. |
| `created_at` | DATETIME | The timestamp when the user was created. |

### `posts`
Stores the posts that appear in the Family Feed.

| Column | Type | Description |
|---|---|---|
| `id` | INTEGER | PRIMARY KEY, Auto-incrementing unique identifier for the post. |
| `user_id` | INTEGER | NOT NULL. Foreign key that references `users.id`. |
| `content` | TEXT | The text content of the post. |
| `image_url` | TEXT | An optional URL for an image attached to the post. |
| `created_at` | DATETIME | The timestamp when the post was created. |

### `comments`
Stores comments made on posts.

| Column | Type | Description |
|---|---|---|
| `id` | INTEGER | PRIMARY KEY, Auto-incrementing unique identifier for the comment. |
| `post_id` | INTEGER | NOT NULL. Foreign key that references `posts.id`. |
| `user_id` | INTEGER | NOT NULL. Foreign key that references `users.id`. |
| `content` | TEXT | The text content of the comment. |
| `created_at` | DATETIME | The timestamp when the comment was created. |

## Future Tables (Phase 2 & 3)

We will expand this schema with more tables for Todos, Trackers, and Curated Content later. For example:

### `todos`
| Column | Type | Description |
|---|---|---|
| `id` | INTEGER | PRIMARY KEY |
| `user_id` | INTEGER | Foreign key to `users.id` |
| `task` | TEXT | The description of the to-do item. |
| `is_completed` | BOOLEAN | Whether the task is complete. |
| `due_date` | DATETIME | An optional due date. |

### `habits`
| Column | Type | Description |
|---|---|---|
| `id` | INTEGER | PRIMARY KEY |
| `user_id` | INTEGER | Foreign key to `users.id` |
| `name` | TEXT | The name of the habit (e.g., "Isaac's Aligners"). |
| `target_frequency` | TEXT | How often the habit should be done (e.g., "daily"). |

### `habit_entries`
| Column | Type | Description |
|---|---|---|
| `id` | INTEGER | PRIMARY KEY |
| `habit_id` | INTEGER | Foreign key to `habits.id` |
| `entry_date` | DATE | The date the habit was logged. |
