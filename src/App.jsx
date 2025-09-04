import React, { useState, useEffect } from "react";
import StartScreen from "./components/StartScreen";
import QuestionCard from "./components/QuestionCard";
import ResultsScreen from "./components/ResultsScreen";
import questionsData from "./data/questions.json";

const QuizApp = () => {
  const [gameState, setGameState] = useState("start");
  const [questions, setQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [offlineMessage, setOfflineMessage] = useState("");

  useEffect(() => {
    if (gameState === "playing") {
      fetch("https://opentdb.com/api.php?amount=10&type=multiple")
        .then((res) => res.json())
        .then((data) => {
          const formattedQuestions = data.results.map((q) => ({
            question: decodeHtml(q.question),
            options: shuffleArray([
              ...q.incorrect_answers.map((a) => decodeHtml(a)),
              decodeHtml(q.correct_answer),
            ]),
            correct_answer: decodeHtml(q.correct_answer),
          }));
          setQuestions(formattedQuestions);
          setOfflineMessage(""); // clear offline message if API works
        })
        .catch((err) => {
          console.error("Failed to fetch questions:", err);
          setOfflineMessage(
            "Your internet is down. Play these questions for now!"
          );
          // fallback to local JSON
          const formattedQuestions = questionsData.map((q) => ({
            ...q,
            options: shuffleArray(q.options),
          }));
          setQuestions(formattedQuestions);
        });

      setCurrentQIndex(0);
      setAnswers([]);
      setSelectedAnswer(null);
      setTimeLeft(30);
    }
  }, [gameState]);

  useEffect(() => {
    if (gameState !== "playing") return;
    if (timeLeft === 0) {
      handleNext();
      return;
    }
    const timer = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, gameState]);

  const startGame = () => setGameState("playing");

  const handleAnswerSelect = (answerIndex) => setSelectedAnswer(answerIndex);

  const handleNext = () => {
    if (questions.length === 0) return;

    setAnswers((prev) => [
      ...prev,
      selectedAnswer !== null
        ? questions[currentQIndex].options[selectedAnswer]
        : null,
    ]);

    if (currentQIndex + 1 < questions.length) {
      setCurrentQIndex((prev) => prev + 1);
      setTimeLeft(30);
      setSelectedAnswer(null);
    } else {
      setGameState("results");
    }
  };

  const restartGame = () => {
    setGameState("start");
    setQuestions([]);
    setAnswers([]);
    setCurrentQIndex(0);
    setSelectedAnswer(null);
    setTimeLeft(30);
    setOfflineMessage("");
  };

  return (
    <>
      {gameState === "start" && <StartScreen onStart={startGame} />}

      {gameState === "playing" && questions.length > 0 && (
        <>
          {offlineMessage && (
            <div className="bg-yellow-200 text-yellow-900 p-4 text-center mb-4 rounded-md">
              {offlineMessage}
            </div>
          )}
          <QuestionCard
            question={questions[currentQIndex]}
            currentIndex={currentQIndex}
            totalQuestions={questions.length}
            timeLeft={timeLeft}
            selectedAnswer={selectedAnswer}
            onAnswerSelect={handleAnswerSelect}
            onNext={handleNext}
          />
        </>
      )}

      {gameState === "results" && (
        <ResultsScreen
          questions={questions}
          answers={answers}
          onRestart={restartGame}
        />
      )}
    </>
  );
};

// Helper functions
function decodeHtml(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

export default QuizApp;
