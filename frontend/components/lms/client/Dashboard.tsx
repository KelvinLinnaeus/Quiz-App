import DoughnutChart from "@/components/lms/dashboard/DoughnutChart";
import LineChart from "@/components/lms/dashboard/LineChart";
import Container from "@/utils/Container";
import { useEffect, useState } from "react";
import { FaEye } from "react-icons/fa";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";
import {
  IoIosCheckmarkCircleOutline,
  IoIosCloseCircleOutline,
} from "react-icons/io";
import DashboardItem, { IDashboardItem } from "./DashboardItem";
import { IDashboardStats } from "@/app/lms/client/page";
import dayjs from "dayjs";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

interface IDashboard {
  data: IDashboardStats;
  loading: boolean;
}

const Dashboard = ({ data, loading }: IDashboard) => {
  const { currentUser } = useSelector((state: RootState) => state.user);
  const [client, setClient] = useState(false);
  const dashboardItems = [
    {
      icon: FaEye,
      title: "Total Courses",
      info: data ? data.totalCourses : 0,
    },
    {
      icon: HiOutlineQuestionMarkCircle,
      title: "Upcoming Quizzes",
      info: data ? data.upcomingQuizzes.length : 0,
    },
    {
      icon: IoIosCloseCircleOutline,
      title: "Recent Score",
      info:
        data && data.quizzesTaken[0]
          ? `${data.quizzesTaken[0].scores.slice(-1)} / ${
              data.quizzesTaken[0].numberOfQuestions
            }`
          : "No Quiz Taken",
    },
    {
      icon: IoIosCheckmarkCircleOutline,
      title: "Completed Quizzes",
      info: data ? data.quizzesTaken.length : 0,
    },
  ];

  useEffect(() => {
    setClient(true);
  }, []);

  return (
    <Container>
      <div className="mt-4 rounded  grid xli:grid-cols-2 lg:grid-cols-4  gap-4 ">
        {dashboardItems.map((item: IDashboardItem, index) => (
          <DashboardItem
            key={index}
            icon={item.icon}
            info={item.info}
            title={item.title}
            loading={loading}
          />
        ))}
        {/* <div className="bg-slate-100 p-4 rounded-md">
          <div className="flex items-center gap-4 justify-between ">
            <p>User Class</p>
            <button className="bg-black px-3 py-3 rounded-md text-white">
              <HiOutlineQuestionMarkCircle size={27} />
            </button>
          </div>
          <div
            className={`${
              currentUser &&
              !currentUser.userClass &&
              "flex-1 py-2 flex items-center mt-2 h-3 bg-slate-200 animate-pulse"
            }`}
          >
            <p>{client && currentUser?.userClass}</p>
          </div>
        </div> */}
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-4 mt-5">
        <div className="h-[335px] bg-slate-100 rounded p-2 lg:p-4 hidden md:flex flex-col">
          <p className="text-lg font-bold text-slate-800 mb-1">User Info</p>

          {client && currentUser ? (
            <div className="flex gap-3 flex-col justify-between">
              <div>
                <div className="flex justify-between">
                  <p className="font-bold text-slate-600">Account Type</p>
                  <p>{currentUser.role} </p>
                </div>
                <div className="flex justify-between">
                  <p className="font-bold text-slate-600">Username</p>
                  <p>{currentUser.username} </p>
                </div>

                {currentUser.role !== "General" && (
                  <div className="flex justify-between">
                    <p className="font-bold text-slate-600">Subscription</p>
                    <p>{currentUser.plan.planType} </p>
                  </div>
                )}

                {currentUser.role === "Student" && (
                  <>
                    <div className="flex justify-between">
                      <p className="font-bold text-slate-600">Level</p>
                      <p>{currentUser.level} </p>
                    </div>

                    <div className="flex justify-between">
                      <p className="font-bold text-slate-600">Class</p>
                      <p>{currentUser.userClass} </p>
                    </div>
                  </>
                )}
              </div>

              <div>
                <p className="text-center font-bold text-slate-600">
                  Recent Scores
                </p>
                <div>
                  {data &&
                  data.quizzesTaken &&
                  data.quizzesTaken.length !== 0 ? (
                    <>
                      {data.quizzesTaken.slice(0, 2).map((quiz, index) => (
                        <div key={index}>
                          {quiz.scores.slice(0, 2).map((score, index) => (
                            <div key={index}>
                              <div className="flex justify-between">
                                <p className="font-semibold text-slate-600">
                                  {quiz.quizName}{" "}
                                </p>
                                <p>{`${score} / ${quiz.numberOfQuestions}`}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-center my-4">
                        <p
                          className={`text-center font-bold text-2xl  text-slate-400 ${
                            loading &&
                            "bg-slate-300 animate-pulse w-full h-12 rounded-sm "
                          }`}
                        >
                          {!loading && "No Quizzes Taken"}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-[270px] w-full bg-slate-200 animate-pulse rounded-md" />
          )}
        </div>

        <div className=" bg-slate-100 rounded p-2 lg:p-4">
          <DoughnutChart />
        </div>
      </div>

      <div className="my-5 grid lg:grid-cols-2 gap-4">
        <div className="bg-slate-100 py-2 px-4">
          <p className="text-lg font-bold text-slate-800 mb-1">
            Upcoming Quizzes
          </p>
          {data && data.upcomingQuizzes && data.upcomingQuizzes.length !== 0 ? (
            <table className="w-full ">
              <thead>
                <tr>
                  <th className="text-left">Name</th>
                  <th className="text-left">Date</th>
                  <th className="text-left">Time</th>
                </tr>
              </thead>

              <tbody>
                {
                  <>
                    {data.upcomingQuizzes.map((quiz, index) => (
                      <tr
                        key={index}
                        className="border-b border-slate-400 text-slate-600"
                      >
                        <td className="py-2">{quiz.name}</td>
                        <td>
                          {dayjs(quiz.quizStartTime).format("dddd MMMM D")}
                        </td>
                        <td>
                          {dayjs(`${quiz.quizStartTime}`).format("h:mm A")}
                        </td>
                      </tr>
                    ))}
                  </>
                }
              </tbody>
            </table>
          ) : (
            <div className="flex text-center items-center justify-center my-8">
              <p
                className={`font-bold text-2xl text-slate-400 ${
                  loading && "bg-slate-300 animate-pulse w-full h-12 rounded-sm"
                }`}
              >
                {!loading && "No Quiz Today Enjoy your day!!"}
              </p>
            </div>
          )}
        </div>

        <div className="bg-slate-100 p-2 px-4">
          <p className="text-lg font-bold text-slate-800 mb-1">Todo List</p>
          <div className="flex gap-3">
            <input
              type="text"
              className="flex-1 pl-2 w-[80%] rounded bg-transparent border border-slate-300 py-1"
              placeholder="What do you need to do"
            />
            <button className="w-20 rounded bg-green-600 text-white hover:bg-green-500 transition-all">
              Add
            </button>
          </div>

          <div className="flex flex-col gap-3 mt-2">
            <div className="flex items-center border-b border-slate-400 pb-1 ">
              <div className="flex flex-1 gap-2 items-center">
                <input id="task1" type="checkbox" />
                <label htmlFor="task1" className="text-slate-500">
                  Prepare for Quiz
                </label>
              </div>
              <p className="text-green-600 hover:text-red-600 cursor-pointer">
                <IoIosCloseCircleOutline size={20} />
              </p>
            </div>
            <div className="flex items-center border-b border-slate-400 pb-1 ">
              <div className="flex flex-1 gap-2 items-center">
                <input type="checkbox" id="task2" className="" />
                <label htmlFor="task2" className="text-slate-500">
                  Finish Assignment 2
                </label>
              </div>
              <p className="text-green-600 hover:text-red-600 cursor-pointer">
                <IoIosCloseCircleOutline size={20} />
              </p>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Dashboard;
