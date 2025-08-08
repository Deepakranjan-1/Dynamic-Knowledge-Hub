Dynamic Knowledge Hub 📚💡
A responsive, interactive single-page web application combining a JavaScript-powered quiz, real-time API data fetching, and a sleek, modern UI.

✨ Features
🎨 Responsive Design
Fully adaptive layout that transitions from a two-column desktop view to a single-column mobile layout.
Built with CSS Grid, Flexbox, and media queries for flexibility.
Optimized font sizes and spacing for readability across all devices.

🧠 Interactive JavaScript Quiz
Dynamic Question Loading – Questions and answers are stored in a JavaScript array for easy scaling.
Progress Tracking – Displays Question X/Total and a progress bar.
Instant Feedback – Correct answers flash green, incorrect flash red.
Smooth State Transitions – Between start screen, quiz screen, and results screen.

🌐 API-Powered Fact Generator
Fetches a random fact from the Useless Facts API on page load.
Uses async/await for modern asynchronous JavaScript handling.
Includes a CSS-animated loader while fetching data.
Robust error handling to ensure the app stays functional even if the API fails.

🛠️ Tech Stack
Frontend:
HTML5 (semantic structure)
CSS3 (Custom properties, Flexbox, Grid, Media Queries)
Vanilla JavaScript (ES6+, Async/Await, DOM Manipulation)

APIs:
Useless Facts API

Styling & Fonts:
Google Fonts: Poppins

📂 Project Structure
├── 📜 index.html   # Semantic HTML structure
├── 📜 style.css    # Styling, layout, responsiveness
└── 📜 script.js    # Quiz & API logic

index.html
Contains main containers for the quiz and API fact display.
Organized with semantic tags for accessibility and SEO.

style.css
Implements responsive design using CSS Grid & Flexbox.
Uses CSS variables for consistent theming.
Includes animations for loaders and interactive elements.

script.js
Quiz Logic: Handles question rendering, scoring, progress tracking, and state changes.
API Logic: Fetches data, manages loading state, and displays results or errors.

🧠 How It Works
Quiz Flow
On start, loads the first question dynamically.
Tracks progress and score.
Displays results at the end of the quiz.

Fact Generator
Automatically fetches a fact from the API when the page loads.
Displays it in a styled card.
Shows a loader while waiting for the response.

💡 Future Enhancements
Add multiple quiz topics for user selection.
Implement a theme switcher (light/dark mode).
Store high scores using localStorage.
Add more advanced CSS animations for transitions.

If you like this project, consider starring ⭐ the repository!