"use client";

import { GrNext } from "react-icons/gr";
import { MdOutlineArrowBackIos, MdOutlineTimer } from "react-icons/md";
import { useState, useEffect, useCallback } from "react";
import QuizCongratulationsCard from "./QuizCongratulationsCard";
import Container from "@/utils/Container";
import { BackendUrl } from "@/utils/backendUrl";
import { QuizDataProps } from "@/app/lms/admin/quizzes/CreateQuiz";
import axios from "axios";
import toast from "react-hot-toast";
import { Router } from "next/router";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

interface QuizProps {
  options: QuizDataProps;
  questions: {
    question: string;
    options: string[];
    answer: string;
  }[];
}

const Quiz = ({
  questions,
  options: {
    durationMS,
    retake,
    revealAnswersAfterQuiz,
    linear,
    _id,
    status,
    timeLeftMS,
    name,
  },
}: QuizProps) => {
  const { token } = useSelector((state: RootState) => state.user);
  const router = useRouter();
  const [done, setDone] = useState(false);
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(
    parseInt(localStorage.getItem(`currentQuestion${_id}`)) || 0
  );
  const [answers, setAnswers] = useState<any>(
    JSON.parse(localStorage.getItem(`answers${_id}`)) || {}
  );
  const [score, setScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(timeLeftMS);

  const alphabets = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k"];

  const formatTime = (milliseconds: number) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(
      2,
      "0"
    );
    const seconds = String(totalSeconds % 60).padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  const markQuestions = useCallback(() => {
    const calculatedScore = questions.reduce((score, question) => {
      return answers[question.question] === question.answer ? score + 1 : score;
    }, 0);
    setScore(calculatedScore);
  }, [answers, questions]);

  const clearLocalStorage = useCallback(() => {
    localStorage.removeItem(`currentQuestion${_id}`);
    localStorage.removeItem(`answers${_id}`);
  }, [_id]);

  const markOnTimeOut = useCallback(async () => {
    markQuestions();
    axios
      .post(
        `${BackendUrl}/lms/client/submit-quiz`,
        { quizId: _id, quizName: name, answers },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then(() => {
        toast.success("Quiz Submitted");
        setIsQuizSubmitted(false);
        clearLocalStorage();
        router.push("/lms/client");
      });
  }, [_id, answers, clearLocalStorage, markQuestions, router, name]);

  const clearState = () => {
    setAnswers({});
    setCurrentIndex(0);
    setTimeRemaining(durationMS);
    setScore(0);
    clearLocalStorage();
  };

  const handleTryAgain = () => {
    setDone(false);
  };

  const handleSubmit = async () => {
    if (!answers[currentQuestion]) return;
    axios
      .post(
        `${BackendUrl}/lms/client/submit-quiz`,
        { quizId: _id, quizName: name, answers },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then(() => toast.success("Quiz Submitted"));
    markQuestions();
    setDone(true);
    clearLocalStorage();
  };

  const currentQuestion = questions[currentIndex].question;

  const handleNextQuestion = () => {
    if (!answers[currentQuestion]) return;
    markQuestions();
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (linear === "Yes" || currentIndex === 0) return;
    markQuestions();
    setCurrentIndex(currentIndex - 1);
  };

  const handleAnswerSelect = (questionText: string, choice: string) => {
    setAnswers((prevAnswers: any) => ({
      ...prevAnswers,
      [questionText]: choice,
    }));
  };

  useEffect(() => {
    const saveQuizState = () => {
      localStorage.setItem(`currentQuestion${_id}`, String(currentIndex));
      localStorage.setItem(`answers${_id}`, JSON.stringify(answers));
    };

    window.addEventListener("beforeunload", saveQuizState);
    return () => {
      window.removeEventListener("beforeunload", saveQuizState);
      saveQuizState();
    };
  }, [timeRemaining, currentIndex, answers, _id]);

  useEffect(() => {
    if (!done) {
      const timer = setInterval(() => {
        setTimeRemaining((prevTime) => {
          if (prevTime <= 1000) {
            clearInterval(timer);
            setIsQuizSubmitted(true);
            setDone(true);
            return 0;
          }
          return prevTime - 1000;
        });
      }, 1000);

      return () => clearInterval(timer);
    } else if (isQuizSubmitted) {
      markOnTimeOut();
    }
  }, [_id, done, isQuizSubmitted, markOnTimeOut]);

  if (status === "Expired") {
    return (
      <Container>
        <div className="flex flex-col justify-center items-center text-center">
          <h1 className="text-3xl font-bold text-slate-600 dark:text-slate-400">
            Quiz Expired
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
            The quiz has expired. You cannot take it anymore.
          </p>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      {!done ? (
        <div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-400">
            <div
              className={`${
                timeRemaining > 0.334 * durationMS
                  ? "bg-teal-600"
                  : "bg-[#FF6699]"
              } h-2.5 rounded-full`}
              style={{ width: `${(timeRemaining / durationMS) * 100}%` }}
            ></div>
          </div>
          <div className="my-2 mb-5 flex justify-between items-center gap-2">
            <p className="text-slate-600">
              Question {currentIndex + 1} out of {questions.length}
            </p>
            <div className="flex items-center gap-2">
              <MdOutlineTimer className="text-teal-600" />
              <span className="text-slate-600 w-20">
                {formatTime(timeRemaining)}
              </span>
            </div>
          </div>
          <div className="grid gap-4 md:gap-1 lg:grid-cols-2">
            <div className="flex lg:items-center lg:justify-center lg:text-center p-2">
              <span className="rounded-full bg-slate-400 w-6 h-6 items-center md:hidden flex justify-center mr-1 px-2">
                {currentIndex + 1}
              </span>
              <p>{currentQuestion}</p>
            </div>
            <div className="flex flex-col gap-3">
              {questions[currentIndex].options.map((choice, index) => (
                <div
                  key={index}
                  onClick={() =>
                    handleAnswerSelect(
                      currentQuestion,
                      alphabets[index].toUpperCase()
                    )
                  }
                  className={`flex gap-1 p-2 rounded-lg border border-slate-700 cursor-pointer transition hover:bg-slate-100 ${
                    answers[currentQuestion] === alphabets[index].toUpperCase()
                      ? "bg-slate-600 text-white hover:bg-slate-600"
                      : "bg-transparent"
                  }`}
                >
                  <span
                    className={`rounded-full w-6 h-6 flex justify-center items-center ${
                      answers[currentQuestion] ===
                      alphabets[index].toUpperCase()
                        ? "bg-green-400"
                        : "bg-slate-300"
                    }`}
                  >
                    {alphabets[index]}
                  </span>
                  <p>{choice}</p>
                </div>
              ))}
            </div>
          </div>
          <div
            className={`flex mt-10 ${
              linear === "No" ? "justify-between" : "justify-end"
            }`}
          >
            {linear === "No" && (
              <button
                disabled={currentIndex === 0}
                onClick={handlePreviousQuestion}
                className={`bg-slate-400 px-4 py-1 rounded-lg flex items-center gap-2 ${
                  currentIndex === 0 && "opacity-70 cursor-not-allowed"
                }`}
              >
                <MdOutlineArrowBackIos size={15} />
                Previous
              </button>
            )}
            {currentIndex === questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                className={`bg-slate-400 px-4 py-1 rounded-lg flex items-center gap-2  ${
                  !answers[currentQuestion] && "opacity-70 cursor-not-allowed"
                }`}
              >
                Submit
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className={`bg-slate-400 px-4 py-1 rounded-lg flex items-center gap-2 ${
                  !answers[currentQuestion] && "opacity-70 cursor-not-allowed"
                }`}
              >
                Next
                <GrNext size={15} />
              </button>
            )}
          </div>
        </div>
      ) : (
        <QuizCongratulationsCard
          handleTryAgain={handleTryAgain}
          questions={questions}
          allowRetakeQuiz={retake}
          revealAnswersAfterQuiz={revealAnswersAfterQuiz}
          score={score}
          totalQuestions={questions.length}
          clearState={clearState}
          userAnswers={answers}
        />
      )}
    </Container>
  );
};

export default Quiz;
