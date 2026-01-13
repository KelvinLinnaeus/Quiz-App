import DoughnutChart from "@/components/lms/dashboard/DoughnutChart";
import LineChart from "@/components/lms/dashboard/LineChart";
import Container from "@/utils/Container";
import { formatCedis } from "@/utils/formatPrice";
import { FaEye } from "react-icons/fa";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";
import {
  IoIosCheckmarkCircleOutline,
  IoIosCloseCircleOutline,
} from "react-icons/io";
import { MdOutlinePendingActions } from "react-icons/md";
import DashboardItem, { IDashboardItem } from "../client/DashboardItem";

interface IDashboard {
  dashboardStats: {
    totalUsers: number;
    totalCourses: number;
    totalQuizzes: number;
    totalAmount: number;
  };
  loading: boolean;
}

const Dashboard = ({
  dashboardStats: { totalCourses, totalQuizzes, totalUsers, totalAmount },
  loading,
}: IDashboard) => {
  const dashboardItems = [
    {
      icon: FaEye,
      title: "Total Users",
      info: totalUsers,
    },
    {
      icon: IoIosCheckmarkCircleOutline,
      title: "Total Courses",
      info: totalCourses,
    },
    {
      icon: MdOutlinePendingActions,
      title: "Total Quizzes",
      info: totalQuizzes,
    },
    {
      icon: HiOutlineQuestionMarkCircle,
      title: "Total Income",
      info: formatCedis(parseFloat(totalAmount.toFixed(2))),
    },
  ];

  return (
    <Container>
      <div className="mt-4 rounded grid xli:grid-cols-2 lg:grid-cols-4  gap-4 ">
        {dashboardItems.map((item: IDashboardItem, index) => (
          <DashboardItem
            key={index}
            icon={item.icon}
            info={item.info}
            title={item.title}
            loading={loading}
          />
        ))}
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-2 gap-4 mt-5">
        <div className=" bg-slate-100 rounded">
          <LineChart />
        </div>

        <div className=" bg-slate-100 rounded">
          <DoughnutChart />
        </div>
      </div>

      <div className="my-5 grid lg:grid-cols-2 gap-4">
        <div className="bg-slate-100 py-2 px-4">
          <p className="text-lg font-bold text-slate-800 mb-1">
            Recent {"/"} Updates
          </p>
          <table className="w-full ">
            <thead>
              <tr>
                <th className="text-left">Name</th>
                <th className="text-left">Due Date</th>
                <th className="text-left">Progress</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b border-slate-400 text-slate-600">
                <td className="py-2">Facebook Tour</td>
                <td>May 23, 2023</td>
                <td>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-400">
                    <div
                      className="bg-[#FF6699] h-2.5 rounded-full"
                      style={{ width: "95%" }}
                    ></div>
                  </div>
                </td>
              </tr>

              <tr className="border-b border-slate-400 text-slate-600">
                <td className="py-2">Final Examination</td>
                <td>May 23, 2023</td>
                <td>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-400">
                    <div
                      className="bg-[#FFCC66] h-2.5 rounded-full"
                      style={{ width: "65%" }}
                    ></div>
                  </div>
                </td>
              </tr>

              <tr className="border-b border-slate-400 text-slate-600">
                <td className="py-2">Quiz 1</td>
                <td>June 2, 2023</td>
                <td>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-400">
                    <div
                      className="bg-[#3399CC] h-2.5 rounded-full"
                      style={{ width: "85%" }}
                    ></div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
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
