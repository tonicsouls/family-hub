# Family Hub MVP Plan

## 1. Introduction
This document outlines the Minimum Viable Product (MVP) for the `family-hub` application. The goal of this MVP is to demonstrate core functionality and provide tangible progress for initial feedback and further development. This plan builds upon the `CONTENT_PLAN.md` and the `sources_plan.md`.

## 2. Current Status & Achievements
*   The `family-hub` Next.js application is operational and running on a local development server (`http://localhost:3000`).
*   Authentication has been temporarily bypassed for development to allow immediate access to application features.
*   A comprehensive `Extended Content Source Catalog` has been integrated into the project's documentation (`docs/sources/`).
*   A detailed `sources_plan.md` has been created, outlining the strategy for integrating these diverse content sources.

## 3. MVP Goals
The primary goal of this MVP is to showcase **at least one personalized content feed** and **one basic interactive element** for Isaac and Nigel, accessible without requiring a login. This will provide a clear demonstration of the application's potential.

### Proposed MVP Features:

1.  **Isaac's Daily Jokes & Riddles (from Tier 1 Sources):**
    *   **Description:** Display a new, simple joke or riddle each day for Isaac.
    *   **Justification:** This is a relatively straightforward feature to implement, leveraging the content sources we have, and provides immediate engagement.
    *   **Expected Outcome:** A dedicated section on Isaac's dashboard (or a public/shared page) showing a daily joke/riddle.

2.  **Nigel's Science & Physics Feed (Basic, from Tier 1 Sources):**
    *   **Description:** Display a curated list of simple articles or facts related to science and physics for Nigel.
    *   **Justification:** Demonstrates the core "personalized news feed" concept, leveraging the Tier 1 sources.
    *   **Expected Outcome:** A dedicated section on Nigel's dashboard (or a public/shared page) showing a few articles/facts.

## 4. High-Level MVP Development Steps

1.  **Content Ingestion for MVP Features:**
    *   Develop a basic mechanism to fetch/select content for Isaac's Daily Jokes & Riddles (e.g., from a static list or a simple API call).
    *   Develop a basic mechanism to fetch/select content for Nigel's Science & Physics Feed (e.g., from a few selected URLs in `Extended Content Source Catalog`).
2.  **UI Component Development:**
    *   Create a `DailyJokeAndRiddle.tsx` component to display the joke/riddle.
    *   Create a `SciencePhysicsFeed.tsx` component to display the curated articles/facts.
3.  **Integration into Main Application:**
    *   Integrate these components into a visible page within the `family-hub` application that is accessible without authentication (e.g., a new public dashboard page, or the main `page.tsx` if authentication is bypassed).
4.  **Basic Styling:** Apply minimal styling to make the MVP features presentable.

## 5. Progress Documentation and Collaboration
All progress will continue to be documented using the internal task management system. We appreciate the upcoming assistance from your brother in this development process.

## 6. Next Steps Beyond MVP
Upon successful completion and demonstration of the MVP, future steps will include:
*   Implementing a robust authentication system (beyond the temporary bypass).
*   Expanding content ingestion pipelines for more dynamic and diverse sources.
*   Developing more interactive features from Tier 2.
*   Enabling deep-dive projects from Tier 3.
*   Setting up proper production environments and deployment procedures.
*   Exploring the integration of the Model Context Protocol (MCP) for AI-driven features.