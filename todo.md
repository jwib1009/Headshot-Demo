# Headshot AI — To-Do

## Milestone 1: Project Setup & UI

- [x] Initialize a new React 19 project using Vite
- [x] Install Tailwind CSS 4 for styling
- [x] Set up Express 5 backend with a basic "hello world" route
- [x] Build the Upload component (drag-and-drop + file picker)
- [x] Build the Style Selection panel with the three style cards
- [x] Build the Compare view (side-by-side original vs. generated)
- [x] Build the Download & Export button for saving the final headshot
- [x] Connect frontend to backend so uploaded files reach the server

## Milestone 2: AI Integration

- [x] Get a Google Gemini API key and store it securely in an .env file
- [x] Connect the Express backend to the Gemini 2.0 Flash image generation API
- [x] Create prompt templates for each headshot style (Corporate Classic, Creative Professional, Executive Portrait)
- [x] Send the uploaded photo + style prompt to Gemini and receive the generated headshot
- [x] Return the generated image to the frontend and display it in the Compare view
- [x] Show a loading spinner while the AI is working
- [x] Display friendly error messages if something goes wrong (timeout, bad image, etc.)

## Milestone 3: Polish & Testing

- [ ] Test the full workflow end-to-end (upload → style → generate → compare → download)
- [ ] Make the app look good on both desktop and mobile screens
- [ ] Add final UI touches (hover effects, transitions, confirmation messages)
- [ ] Review and fix any bugs
