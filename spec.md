# Headshot AI App — Specification

## Overview

A web application that allows users to upload a photo, select a professional headshot style, generate an AI-enhanced headshot, and compare the original with the result side by side, and download or export the final headshot.

### Core Workflow

1. **Upload** — User uploads a photo of themselves
2. **Select Style** — User chooses from available headshot styles
3. **Generate** — AI generates a professional headshot based on the selected style
4. **Compare** — User views original and generated images side by side
5. **Download & Export** — User downloads or exports the final headshot

## Headshot Styles

| Style | Description |
|---|---|
| **Corporate Classic** | Clean, neutral background with professional lighting. Suitable for LinkedIn, company directories, and business cards. |
| **Creative Professional** | Modern look with subtle color grading and softer lighting. Ideal for portfolios, personal branding, and creative industry profiles. |
| **Executive Portrait** | Premium, polished appearance with refined contrast and studio-quality finish. Designed for C-suite bios, press kits, and formal publications. |

## Requirements

### Upload

- Drag-and-drop and file browser upload support
- Accept JPEG, PNG, and WebP formats
- Validate minimum resolution (e.g., 512×512)
- Enforce max file size limit (e.g., 10 MB)
- Display clear error messages for invalid files

### Select Style

- Present all three styles with visual preview thumbnails
- Highlight the currently selected style
- Show style name and short description on hover/selection
- Default to no style selected — user must explicitly choose

### Generate

- Send uploaded image and selected style to backend
- Backend forwards request to Google Gemini image-to-image API (https://ai.google.dev/gemini-api/docs/image-generation)
- Show loading/progress indicator during generation
- Handle and display API errors gracefully (timeout, rate limit, invalid input)
- Store/cache the generated result for the session

### Compare

- Side-by-side view of original and generated images
- Option to go back and try a different style without re-uploading
- Toggle between comparison and full-screen views

### Download & Export

- Download generated headshot as JPEG or PNG
- Clear download confirmation/feedback to user

## Tech Stack

| Layer | Technology | What It Does |
|---|---|---|
| **Frontend** | React 19 (via Vite) | Builds the user interface — the pages and buttons you see in the browser. Vite is the build tool that runs the app locally during development. |
| **Backend** | Express 5 (Node.js 22 LTS) | Runs the server that receives your uploaded photo, talks to the AI, and sends results back to the browser. |
| **AI Image Generation** | Google Gemini 2.0 Flash | The AI service that takes your photo and turns it into a professional headshot. |
| **Styling** | Tailwind CSS 4 | A utility-first CSS framework that makes it easy to style the app with pre-built classes instead of writing custom CSS. |

## Milestones

### Milestone 1: Project Setup & UI

- Initialize a new React 19 project using Vite
- Install Tailwind CSS 4 for styling
- Set up Express 5 backend with a basic "hello world" route
- Build the **Upload** component (drag-and-drop + file picker)
- Build the **Style Selection** panel with the three style cards
- Build the **Compare** view (side-by-side original vs. generated)
- Build the **Download & Export** button for saving the final headshot
- Connect frontend to backend so uploaded files reach the server

### Milestone 2: AI Integration

- Get a Google Gemini API key and store it securely in an `.env` file ((https://ai.google.dev/gemini-api/docs/image-generation))
- Connect the Express backend to the Gemini 2.0 Flash image generation API
- Create prompt templates for each headshot style (Corporate Classic, Creative Professional, Executive Portrait)
- Send the uploaded photo + style prompt to Gemini and receive the generated headshot
- Return the generated image to the frontend and display it in the Compare view
- Show a loading spinner while the AI is working
- Display friendly error messages if something goes wrong (timeout, bad image, etc.)

### Milestone 3: Polish & Testing

- Test the full workflow end-to-end (upload → style → generate → compare → download)
- Make the app look good on both desktop and mobile screens
- Add final UI touches (hover effects, transitions, confirmation messages)
- Review and fix any bugs
