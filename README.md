React Trivia Quiz App

A React-based Trivia Quiz that fetches questions from the Open Trivia Database and supports offline play using a local JSON file. The app allows users to select difficulty, answer multiple-choice questions, and view results at the end. It also tracks persistent high scores using localStorage.

Features:
- Fetches 10 multiple-choice questions from Open Trivia DB.
- Difficulty levels: Easy, Medium, Hard.
- Offline fallback: If the internet is down, loads questions from questions.json and shows a warning message.
- Timer for each question (30 seconds).
- Highlights selected answer and shows whether it’s correct or not.
- Persistent high score using localStorage.
- Review all answers at the end.

Installation:
1. Clone the repository:
   git clone https://github.com/<your-username>/react-quiz-app.git
2. Install dependencies:
   cd react-quiz-app
   npm install
3. Run the development server:
   npm start
   The app will open at http://localhost:3000.

Usage:
1. Open the app.
2. Select a difficulty level: Easy, Medium, Hard.
3. Click Start Quiz.
4. Answer the questions.
5. Click Next to move to the next question.
6. At the end, review your answers and check your high score.

Project Structure:
react-quiz-app/
├─ public/
├─ src/
│  ├─ components/
│  │  ├─ StartScreen.jsx
│  │  ├─ QuestionCard.jsx
│  │  ├─ ResultsScreen.jsx
│  │  └─ Timer.jsx
│  ├─ data/
│  │  └─ questions.json
│  ├─ App.jsx
│  └─ index.js
├─ package.json
└─ README.md

Technologies Used:
- React.js
- JavaScript (ES6+)
- Tailwind CSS
- Open Trivia Database API
- Local JSON fallback for offline support
- Browser localStorage for persistent high scores

Author:
Harsh Sharma
Email: hs123619@gmail.com
GitHub: https://github.com/harsh-dev26
