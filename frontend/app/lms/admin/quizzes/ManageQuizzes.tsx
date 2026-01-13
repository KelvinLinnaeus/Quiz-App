import { BackendUrl } from "@/utils/backendUrl";
import axios from "axios";
import { useEffect, useState } from "react";
import { MdClose, MdEdit, MdOutlineDeleteOutline } from "react-icons/md";
import CreateQuiz, { QuizDataProps } from "./CreateQuiz";
import toast from "react-hot-toast";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";

interface ManageQuizzesProps {
  toggle: () => void;
}

const ManageQuizzes: React.FC<ManageQuizzesProps> = ({ toggle }) => {
  const { token } = useSelector((state: RootState) => state.user);
  const [quizzes, setQuizzes] = useState<QuizDataProps[]>();
  const [loading, setLoading] = useState(true);
  const [toggleEditQuiz, setToggleEditQuiz] = useState(false);
  const [editQuizData, setEditQuizData] = useState<QuizDataProps>();

  const loadingData = new Array(8).fill(null);

  const fetchData = async () => {
    axios
      .get(`${BackendUrl}/lms/admin/get-all-quizzes`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response: any) => {
        setQuizzes(response.data.data);
        setLoading(false);
      });
    // .catch((err) => {});
  };

  useEffect(() => {
    fetchData();
    setLoading(false);
  }, []);

  async function handleDeleteQuiz(id: string) {
    axios
      .delete(`${BackendUrl}/lms/admin/delete-quiz/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        toast.success("Quiz Delete Successfully");
        fetchData();
      })
      .catch(() => toast.error("Something went wrong"));
  }

  async function handleUpdateQuiz(data: any) {
    setEditQuizData(data);
    setToggleEditQuiz(true);
  }

  return (
    <div>
      <div className="flex justify-between items-center">
        <p>Manage Quizzes</p>
        {!toggleEditQuiz && (
          <button
            onClick={toggle}
            className="bg-slate-300 rounded px-4 p-1 hover:bg-slate-200"
          >
            Add Quiz
          </button>
        )}
      </div>

      <div>
        {toggleEditQuiz ? (
          <CreateQuiz
            fetchData={fetchData}
            editQuizData={editQuizData}
            toggle={() => setToggleEditQuiz(false)}
          />
        ) : (
          <table className="w-full mt-4 border border-slate-300">
            <thead className="border border-slate-300 bg-slate-300 ">
              <tr>
                <th className="text-left border border-slate-300 pl-1">
                  Quiz Title
                </th>
                <th className="hidden lg:table-cell border border-slate-300">
                  {/* Average Score */}
                  Questions
                </th>
                <th className="border border-slate-300">Class</th>
                <th className="hidden md:table-cell">Date Created</th>
                <th className="border border-slate-300">Edit</th>
                <th className="border border-slate-300">Delete</th>
              </tr>
            </thead>

            <tbody>
              {loading
                ? loadingData.map((_, index) => (
                    <tr
                      key={index}
                      className="cursor-pointer hover:bg-slate-200"
                    >
                      <td className="border border-slate-300 pl-1 animate-pulse bg-slate-200" />
                      <td className="hidden lg:table-cell text-center border border-slate-300  animate-pulse bg-slate-200" />
                      <td className="text-center border border-slate-300  animate-pulse bg-slate-200" />
                      <td className="hidden md:table-cell text-center border border-slate-300  animate-pulse bg-slate-200" />
                      <td className="border border-slate-300  animate-pulse bg-slate-200">
                        <button className="m-auto bg-slate-300 p-1 flex rounded-full hover:bg-green-600 hover:text-white transition-all">
                          <MdEdit className="m-auto " />
                        </button>
                      </td>
                      <td className="border border-slate-300 py-1  animate-pulse bg-slate-200">
                        <button className="m-auto flex bg-red-300 hover:bg-slate-300 hover:text-red-500 transition-all p-1 rounded-full">
                          <MdOutlineDeleteOutline className="m-auto " />
                        </button>
                      </td>
                    </tr>
                  ))
                : quizzes?.map((quiz, index) => (
                    <tr
                      key={index}
                      className="cursor-pointer hover:bg-slate-200"
                    >
                      <td className="border border-slate-300 pl-1">
                        {quiz.name}
                      </td>
                      <td className="hidden lg:table-cell text-center border border-slate-300">
                        {quiz.questionsArray?.length}
                      </td>
                      <td className="text-center border border-slate-300">
                        {quiz.userClass}
                      </td>
                      <td className="hidden md:table-cell text-center border border-slate-300">
                        {(quiz as any).createdAt?.split("T")[0]}
                      </td>
                      <td className="border border-slate-300">
                        <button className="m-auto bg-slate-300 p-1 flex rounded-full hover:bg-green-600 hover:text-white transition-all">
                          <MdEdit
                            onClick={() => {
                              handleUpdateQuiz(quiz);
                            }}
                            className="m-auto "
                          />
                        </button>
                      </td>
                      <td className="border border-slate-300 py-1 ">
                        <button className="m-auto flex bg-red-300 hover:bg-slate-300 hover:text-red-500 transition-all p-1 rounded-full">
                          <MdOutlineDeleteOutline
                            onClick={() => {
                              handleDeleteQuiz((quiz as any)._id);
                            }}
                            className="m-auto "
                          />
                        </button>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ManageQuizzes;
