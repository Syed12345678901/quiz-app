  import { useState } from "react";

  function App() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);

    // We’ll add functions next!
    function restartQuiz () {
      setCurrentQuestion(0)
      setScore(0)
      setShowScore(false)
    }

    function handleAnswerClick (selectedOption) {
        if (selectedOption === questions[currentQuestion].answer) {
          setScore(score + 1)
        }
        const nextQuestion = currentQuestion + 1

        if (nextQuestion < questions.length) {
          setCurrentQuestion(nextQuestion)
        }
        else {
          setShowScore(true)
        }
    }

    const questions = [
    {
      question: "What is the capital of France?",
      options: ["Berlin", "Paris", "Madrid", "Rome"],
      answer: "Paris"
    },
    {
      question: "2 + 2 = ?",
      options: ["3", "4", "5", "6"],
      answer: "4"
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Mars", "Jupiter", "Venus"],
      answer: "Mars"
    }
  ];

    return (
      <div className="quiz">
        <p>
          Question {currentQuestion+1} / {questions.length}
        </p>
        {showScore ? (
          <h2>Your score is {score} / {questions.length}</h2>
        ) : (
        <div>
          <h2>{questions[currentQuestion].question}</h2>

          {questions[currentQuestion].options.map((option, index) => (
            <button key={index}
            onClick={() => handleAnswerClick(option)}
            >
              {option}
            </button>
          ))} 
        </div>
    )}
    <button onClick={restartQuiz}>Restart Quiz</button>
  </div>
  )
  }

  export default App;