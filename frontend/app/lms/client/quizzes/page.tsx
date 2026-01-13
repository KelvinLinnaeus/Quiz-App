"use client";

import QuizCard, { QuizCardProps } from "@/components/lms/client/QuizCard";
import { BackendUrl } from "@/utils/backendUrl";
import Container from "@/utils/Container";
import axios from "axios";
import { useEffect, useState } from "react";
import { QuizDataProps } from "../../admin/quizzes/CreateQuiz";
import { TbTargetArrow } from "react-icons/tb";
import { FaPlayCircle } from "react-icons/fa";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

const Quizzes = () => {
  const [quizzes, setQuizzes] = useState<QuizDataProps[]>([]);
  const [isQuizAvailable, setIsQuizAvailable] = useState(true);
  const { currentUser, token } = useSelector((state: RootState) => state.user);

  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    axios
      .post(
        `${BackendUrl}/lms/client/get-class-quizzes`,
        {
          userClass: currentUser?.userClass,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res: any) => {
        if (res.data.data.length === 0) {
          setIsQuizAvailable(false);
        }
        setQuizzes(res.data.data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!isQuizAvailable) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-center">
        <FaPlayCircle size={100} className="text-slate-500" />
        <h1 className=" md:text-xl lg:text-2xl font-bold text-slate-700 mt-4">
          No available quizzes at this time check dashboard
        </h1>
      </div>
    );
  }

  return (
    <Container>
      <div className="flex flex-col md:grid md:grid-cols-2  lg:grid-cols-3  3xl:grid-cols-4 gap-4">
        {loading ? (
          <>
            {Array(8)
              .fill(null)
              .map((quiz, i) => (
                <div
                  key={i}
                  className="rounded relative flex flex-col gap-1  p-2 border border-slate-500"
                >
                  <div className="bg-slate-300 animate-pulse  rounded  relative w-full li:h-[250px] h-[190px] lg:h-[200px]  aspect-square " />

                  <div>
                    <p className="h-6 bg-slate-300 animate-pulse" />
                    <div className="flex justify-between mt-1">
                      <p className="text-slate-700 flex gap-1">
                        <span className="w-6 h-6 animate-pulse bg-slate-300" />
                        question(s)
                      </p>
                      <div className="text-slate-700 w-14 flex gap-1">
                        <p className="w-6 h-6 animate-pulse bg-slate-300" />
                        <p>mins</p>
                      </div>
                    </div>
                    <div className="flex justify-between mt-3">
                      <p className="text-teal-600 flex gap-1">
                        Quiz Time:
                        <span className="w-6 h-6 animate-pulse bg-slate-300" />
                      </p>
                      <span className="text-teal-600 cursor-pointer">
                        <FaPlayCircle size={22} />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </>
        ) : (
          <>
            {quizzes?.map((quiz, index) => (
              <QuizCard key={index}  data={quiz} />
            ))}
          </>
        )}
      </div>
    </Container>
  );
};

export default Quizzes;
