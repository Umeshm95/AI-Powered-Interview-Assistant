🧑‍💻 AI‑Powered Interview Assistant

An AI‑powered interview assistant built with React, Redux Toolkit, redux‑persist and Ant Design.
Supports candidate interviews via chatbot, timed coding questions, and an interviewer dashboard.

🚀 Features

👤 Interviewee (Chat Tab)

Resume upload (PDF required, DOCX optional, TXT supported for testing).
Attempts to extract Name, Email, Phone via regex.

If any fields are missing → 🤖 bot prompts candidate for missing details.
Conducts a timed interview:
6 questions total:
2 Easy (20s each)
2 Medium (60s each)
2 Hard (120s each)
One question at a time, bot asks in the chat flow.
Timer auto‑submits unfinished answers.
After the interview:
Bot finalizes candidate result
Generates score (length‑based auto scoring heuristic)
Creates a brief summary

🧑‍💼 Interviewer (Dashboard Tab)

Shows a sortable/searchable list of all candidates.
Candidate rows display: Name, Email, Phone, Score, Summary.
Clicking a candidate opens a Modal with:
Candidate profile
Score + AI summary
Full interview transcript (questions, answers, per‑question scores)

💾 Persistence

Implemented via redux‑persist.
Candidates slice is persisted across page reloads.
Interview slice is reset fresh so every interview session starts with resume upload (per your adjustment).
If required: interview persistence + “Welcome Back” modal can be re‑enabled.

🖥️ Tech Stack

React (Vite) – Frontend framework
Redux Toolkit – State management
redux‑persist – Persistence layer (localStorage)
Ant Design (antd) – Modern responsive UI components
nanoid – Candidate IDs
JavaScript (ES6+)

✅ Core Requirements Met

Requirement	Status
Resume Upload (PDF required, DOCX optional)	✔ Implemented (file validation + upload)
Extract Name, Email, Phone	✔ Regex extraction + fallback
Missing fields → chatbot prompts	✔ Bot asks “Missing fields: name, email, phone”
Timed interview (6 Qs: 2 Easy → 2 Medium → 2 Hard)	✔ Pre‑set difficulty array + timer per type
Easy = 20s, Medium = 60s, Hard = 120s	✔ Implemented in Timer component
Auto‑submit when time runs out	✔ Calls handleAnswer() on timer expire
Interview finished → AI calculates final score + summary	✔ Implemented (character‑length heuristics)
App has Interviewee & Interviewer tabs	✔ AntD Tabs used (InterviewChat.jsx, CandidateDashboard.jsx)
Dashboard shows candidates ordered by score	✔ AntD Table with sorter
Click candidate → view transcript + profile + summary	✔ Implemented Modal per candidate
Persist data locally	✔ redux‑persist used (candidates slice)
Show “Welcome Back” modal for unfinished sessions	⚠ Adjusted → currently disabled (interviews reset fresh on reload). Can be re‑enabled.

✅ Tech Guidelines Met
React + Redux – ✔ Used for UI + state.
redux‑persist (localStorage) – ✔ Persistence implemented.
Ant Design – ✔ Modern responsive UI.
Responsive clean UI – ✔ Chat bubbles, card layout, tables.
Friendly Error Handling – ✔ Invalid resumes show messages; bot prompts missing info instead of crashing.
Optional extras (not mandatory but easy to extend):

Switch persistence to IndexedDB if required.
Integrate real AI API (e.g. OpenAI) for question generation & scoring.

📸 Screenshots (you can add later)
Interviewee Chat
Missing info bot prompt
Timed question with auto submission
Dashboard with candidate details
Transcript modal


⚡ Running Locally
Bash

# Install dependencies
npm install

# Start dev server
npm run dev

# Visit
http://localhost:5173


🎯 Things To Demo
Upload a PDF resume → chatbot prompts missing info.
Provide Name, Email, Phone via chat → candidate info shows at top.
Complete 6 Q’s → auto graded into dashboard.
Refresh page → interview resets fresh; dashboard persists.
Use Dashboard → sort by score, open transcript modal.
