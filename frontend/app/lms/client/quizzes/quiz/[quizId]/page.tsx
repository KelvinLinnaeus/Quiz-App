"use client";
import { useCallback, useEffect, useState } from "react";
import Quiz from "./Quiz";
import axios from "axios";
import { BackendUrl } from "@/utils/backendUrl";
import { useParams, useRouter } from "next/navigation";
import { QuizDataProps } from "@/app/lms/admin/quizzes/CreateQuiz";
import { GrNext } from "react-icons/gr";
import { MdOutlineArrowBackIos, MdOutlineTimer } from "react-icons/md";
import Container from "@/utils/Container";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

const QuizPage = () => {
  const { token } = useSelector((state: RootState) => state.user);
  const [quizData, setQuizData] = useState<QuizDataProps>();
  const router = useRouter();

  const { quizId } = useParams();

  const fetchData = useCallback(async () => {
    axios
      .get(`${BackendUrl}/lms/client/get-quiz-data/${quizId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res: any) => {
        setQuizData(res.data.data);
      })
      .catch((err: any) => {
        router.push("/lms/client/quizzes");
      });
  }, [quizId, router]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (!quizData) {
    return (
      <Container>
        <div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-400">
            <div
              className="bg-gray-400 h-2.5 rounded-full"
              style={{ width: `100%` }}
            ></div>
          </div>
          <div className="my-2 mb-5 flex justify-between items-center gap-2">
            <p className="text-slate-600">Question 1 out 10</p>
            <div className="flex items-center gap-2">
              <span className="text-teal-600">
                <MdOutlineTimer />
              </span>
              <span className="text-slate-600 w-20">{"0:00:00"}</span>
            </div>
          </div>
          <div className="grid gap-4 md:gap-1 lg:grid-cols-2">
            <div className="flex lg:items-center lg:justify-center lg:text-center ">
              <div
                className={`flex gap-1 p-2 rounded-lg border border-slate-400 cursor-pointer transition bg-slate-300 h-16 animate-pulse w-full`}
              />
            </div>
            <div className="flex flex-col gap-3">
              {Array(4)
                .fill(null)
                .map((item, i) => (
                  <div
                    key={i}
                    className={`flex gap-1 p-2 rounded-lg border border-slate-400 cursor-pointer transition bg-slate-200 h-9 animate-pulse `}
                  />
                ))}
            </div>
          </div>

          <div className={`flex  mt-10 justify-between`}>
            <button
              className={`bg-slate-400 px-4 py-1 rounded-lg flex items-center gap-2 `}
            >
              <MdOutlineArrowBackIos size={15} />
              Previous
            </button>

            <button
              className={`bg-slate-400 px-4 py-1 rounded-lg flex items-center gap-2  
                `}
            >
              Next <GrNext size={15} />
            </button>
          </div>
        </div>
      </Container>
    );
  }

  return <Quiz options={quizData} questions={quizData.questionsArray} />;
};

export default QuizPage;
