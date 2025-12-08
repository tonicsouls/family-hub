# Family Hub 3.0: The Family OS Implementation Plan

## 🎯 Objective
Transform the dashboard into a full-featured "Family Operating System" (Walled Garden) that handles communication, gaming, scheduling, and system management, completely offline or proxied for safety.

## 🏗️ Architecture Overview (The OS Layers)
1.  **The Core (Navigation):** Sidebar-driven, theme-aware routing.
2.  **The Arcade (Gaming Layer):** Internal game engines (Chess, Checkers, Tic-Tac-Toe).
3.  **Safe Comms (Messaging Layer):** Internal "Post" system for family announcements and direct messages.
4.  **The Command Station (Data Layer):** Charts, server health, finance tracking.
5.  **Ambient Mode (Screensaver):** Idle state display.

## 📅 Phased Execution Plan

### Phase 1: Core & Content (In Progress)
- [x] Slider Navigation
- [x] RSS Proxy Engine
- [x] Quotes Widget

### Phase 2: The Arcade (Gaming Layer)
1.  **Game Hub:** Create a dedicated "Arcade" slide or modal.
2.  **Tic-Tac-Toe:** Build React component (`src/components/games/TicTacToe.tsx`).
3.  **Checkers:** Build Checkers logic (`src/components/games/Checkers.tsx`).
4.  **Integration:** Add "Play Now" cards to Isaac's World.

### Phase 3: Safe Comms (Messaging Layer)
1.  **Data Structure:** Create `messages.json` or SQLite table for internal posts.
2.  **Family Wall:** A "Facebook-lite" feed for "Mom posted: Dinner at 6!".
3.  **Isaac's Messenger:** A simplified UI for Isaac to "text" Dad (stored locally/displayed on Dad's HQ).

### Phase 4: The Command Station (Dad's HQ)
1.  **System Monitor:** Visual tracking of "Server Health" (Mock or Real Vercel status).
2.  **Finance Widget:** Ingest `finance.csv` or `json` from HOMEHUD folder.
3.  **Project Boards:** Render Markdown files from HOMEHUD as Kanban boards.

### Phase 5: Ambient Mode (Screensaver)
1.  **Idle Detector:** Hook to detect 5 minutes of inactivity.
2.  **Screensaver Overlay:** Full-screen "OLED Black" component.
3.  **Widgets:** Big Clock, Weather, Next Calendar Event.

### Phase 6: Settings & Personalization
1.  **User Profiles:** Edit "Avatar" and "Theme Color".
2.  **Source Config:** UI to add/remove RSS feeds or Calendar links.
