import { RootState } from "@/redux/store";
import { BackendUrl } from "@/utils/backendUrl";
import { classes, courseCategories, subjects } from "@/utils/lms/utils";
import { ValidateQuizForm } from "@/utils/lms/ValidateCreateContentForm";
import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaRegKeyboard } from "react-icons/fa";
import { IoIosInformationCircleOutline, IoIosOptions } from "react-icons/io";
import { MdClose, MdComputer, MdDataArray } from "react-icons/md";
import { useSelector } from "react-redux";

interface AddQuizProps {
  toggle: () => void;
  editQuizData?: QuizDataProps;
  fetchData: () => void;
}

type QuizOptions = "Yes" | "No";
type QuizStatus = "Active" | "Expired" | "Upcoming";

export interface QuizDataProps {
  _id?: any;
  createdAt?: Date;
  name: string;
  duration: number;
  timeLeftMS?: number;
  durationMS?: number;
  revealAnswersAfterQuiz: QuizOptions;
  retake: QuizOptions;
  randomize: QuizOptions;
  linear: QuizOptions;
  quizDate: string;
  quizTime: string;
  subject: string;
  userClass: string;
  status?: QuizStatus;
  quizStartTime: Date;
  numberOfQuestions?: number;
  category: "General" | "Class-Based";
  questionsArray:
    | {
        question: string;
        options: [];
        answer: [];
      }
    | any;
}

const CreateQuiz: React.FC<AddQuizProps> = ({
  toggle,
  editQuizData,
  fetchData,
}) => {
  const { token } = useSelector((state: RootState) => state.user);
  const [toggleUploadViaArray, setToggleUploadViaArray] = useState(false);
  const [seeUploadFormat, setSeeUploadFormat] = useState(false);
  const [seeUploadFormatInfo, setSeeUploadFormatInfo] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const today = new Date();
  const formattedDate = today.toISOString().split("T")[0];

  const formattedTime = today.toTimeString().slice(0, 5);

  const [data, setData] = useState<QuizDataProps>({
    name: "",
    duration: 10,
    revealAnswersAfterQuiz: "No",
    retake: "No",
    randomize: "No",
    linear: "No",
    quizDate: formattedDate,
    quizTime: formattedTime,
    questionsArray: "",
    subject: "",
    userClass: "",
    quizStartTime: new Date(`${formattedDate}T${formattedTime}`),
    category: "Class-Based",
  });

  const handleChange = (e: any) => {
    const { value, id } = e.target;

    setData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!ValidateQuizForm(data)) {
      return;
    }

    try {
      axios
        .post(
          `${BackendUrl}/lms/admin/create-quiz`,
          {
            ...data,
            questionsArray: JSON.parse(data.questionsArray),
            numberOfQuestions: JSON.parse(data.questionsArray).length,
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        )
        .then(() => {
          toast.success("Quiz Created Successfully");
          toggle();
        })
        .catch((err: any) => {
          return toast.error(err.response.data.message);
        });
    } catch (error) {
      return toast.error("Array should be in the correct format");
    }
  };

  async function handleUpdateCourse(e: any) {
    e.preventDefault();

    if (!ValidateQuizForm(data)) {
      return;
    }
    const { quizStartTime: old, ...rest } = data;

    try {
      axios
        .put(
          `${BackendUrl}/lms/admin/update-quiz`,
          {
            ...rest,
            quizStartTime: new Date(`${data.quizDate}T${data.quizTime}`),
            questionsArray: JSON.parse(data.questionsArray),
            numberOfQuestions: JSON.parse(data.questionsArray).length,
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        )
        .then(() => {
          toast.success("Quiz Updated Successfully");
          fetchData();
          toggle();
        })
        .catch((err: any) => {
          return toast.error(err.response.data.message);
        });
    } catch (error) {
      return toast.error("Array should be in the correct format");
    }
  }

  useEffect(() => {
    if (editQuizData) {
      setData({
        ...editQuizData,
        questionsArray: JSON.stringify(editQuizData.questionsArray),
      });
    }
  }, [editQuizData]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <p className="text-2xl">Quiz Builder</p>
        <div className="flex items-center gap-3">
          {editQuizData ? (
            <button
              onClick={handleUpdateCourse}
              className="bg-slate-400 px-4 rounded text-slate-100"
            >
              Edit Quiz
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="bg-slate-500 px-4 rounded text-slate-100"
            >
              Upload
            </button>
          )}
          <button
            onClick={toggle}
            className="bg-slate-300 rounded-full p-1 hover:bg-slate-200"
          >
            <MdClose />
          </button>
        </div>
      </div>
      <div className="mt-5">
        {/* Quiz Name */}
        <div className="flex items-center border border-slate-300 p-2 rounded justify-between gap-3">
          <div className="flex w-full items-center  gap-2">
            <label
              className="text-lg font-bold text-slate-800 w-28 "
              htmlFor="name"
            >
              Quiz Name:
            </label>
            <div className="flex-1 border-slate-300">
              <input
                value={data.name}
                onChange={handleChange}
                type="text"
                id="name"
                className="bg-transparent outline-none w-full "
              />
              <hr className="border-slate-400" />
            </div>
          </div>

          <div className="hidden md:block bg-slate-400 p-1 px-3 text-white rounded">
            <MdComputer />
          </div>
        </div>

        {/* Quiz Options */}
        <div className="border border-slate-300 rounded  p-2 mt-3">
          <div className="flex justify-between items-center mb-2">
            <p className="text-lg  mb-3 font-bold text-slate-800">
              Quiz Options:
            </p>
            <div className="bg-slate-400 p-1 px-3 text-white rounded">
              <IoIosOptions />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-3">
              <div className="flex flex-1 gap-3 pr-2 border border-slate-300 rounded justify-between items-center">
                <label
                  htmlFor="duration"
                  className=" bg-slate-300 p-1 px-2 rounded-r-xl"
                >
                  <p>
                    <span className="">Duration</span>
                    {"(mins)"}
                  </p>
                </label>
                <select
                  onChange={handleChange}
                  id="duration"
                  className=" bg-transparent outline-none"
                  value={data.duration}
                >
                  <option value="5">5</option>
                  <option value="10">10</option>
                  <option value="15">15</option>
                  <option value="20">20</option>
                  <option value="25">25</option>
                  <option value="30">30</option>
                  <option value="35">35</option>
                  <option value="40">40</option>
                  <option value="45">45</option>
                  <option value="50">50</option>
                  <option value="60">60</option>
                  <option className="text-slate-600" value="">
                    min
                  </option>
                </select>
              </div>

              <div className="flex flex-1 md:max-w-36 gap-3 pr-2 border border-slate-300 rounded justify-between items-center">
                <label
                  htmlFor="linear"
                  className=" bg-slate-300 p-1 px-2 rounded-r-xl"
                >
                  <p>
                    <span className="">Linear</span>
                  </p>
                </label>
                <select
                  value={data.linear}
                  onChange={handleChange}
                  id="linear"
                  className="bg-transparent outline-none"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div className="flex flex-1 gap-3 pr-2 border border-slate-300 rounded justify-between items-center">
                <label
                  htmlFor="duration"
                  className=" bg-slate-300 p-1 px-2 rounded-r-xl"
                >
                  <p>
                    <span className="">Schedule</span>
                  </p>
                </label>
                <div className="flex flex-col li:flex-row gap-3">
                  <input
                    type="date"
                    id="quizDate"
                    onChange={handleChange}
                    suppressHydrationWarning={true}
                    value={data.quizDate}
                    className="bg-transparent text-slate-600 "
                  />
                  <input
                    suppressHydrationWarning={true}
                    id="quizTime"
                    onChange={handleChange}
                    type="time"
                    value={data.quizTime}
                    className="bg-transparent text-slate-600"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 ">
              <div className="flex flex-1 gap-3 pr-2 border border-slate-300 rounded justify-between items-center">
                <label
                  htmlFor="randomize"
                  className=" bg-slate-300 p-1 px-2 rounded-r-xl"
                >
                  <p>
                    <span className=" ">Randomize</span>
                  </p>
                </label>
                <select
                  onChange={handleChange}
                  value={data.randomize}
                  id="randomize"
                  className="bg-transparent outline-none"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div className="flex flex-1 md:max-w-[150px] gap-3 pr-2 border border-slate-300 rounded justify-between items-center">
                <label
                  htmlFor="retake"
                  className=" bg-slate-300 p-1 px-2 rounded-r-xl"
                >
                  <p>
                    <span className=" ">Retake</span>
                  </p>
                </label>
                <select
                  onChange={handleChange}
                  value={data.retake}
                  id="retake"
                  className="bg-transparent outline-none"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div className="flex flex-1 min-w-[250px] li:min-w-[320px] gap-3 pr-2 border border-slate-300 rounded justify-between items-center">
                <label
                  htmlFor="revealAnswersAfterQuiz"
                  className=" bg-slate-300 p-1 px-2 rounded-r-xl"
                >
                  <p>
                    <span className="">Reveal Answers After Quiz</span>
                  </p>
                </label>
                <select
                  onChange={handleChange}
                  value={data.revealAnswersAfterQuiz}
                  id="revealAnswersAfterQuiz"
                  className="bg-transparent outline-none"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div className="flex flex-1 min-w-[250px]  gap-3 pr-2 border border-slate-300 rounded justify-between items-center">
                <label
                  htmlFor="class"
                  className="bg-slate-300 p-1 px-2 rounded-r-xl"
                >
                  Class
                </label>
                <select
                  id="userClass"
                  required
                  className="bg-transparent px-2 rounded outline-none"
                  value={data.userClass}
                  onChange={handleChange}
                >
                  <option value="" hidden>
                    Select Class
                  </option>
                  {classes.map((userClass, index) => (
                    <option key={index} value={userClass}>
                      {userClass}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-1 li:min-w-[320px] gap-3 pr-2 border border-slate-300 rounded justify-between items-center">
                <label
                  htmlFor="category"
                  className="bg-slate-300 p-1 px-2 rounded-r-xl"
                >
                  Quiz Type
                </label>
                <select
                  id="category"
                  className="bg-transparent px-2 outline-none rounded"
                  value={data.category}
                  required
                  onChange={handleChange}
                >
                  <option value="" hidden>
                    Select Quiz Category
                  </option>
                  {courseCategories.map((cat, index) => (
                    <option key={index} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-1  li:min-w-[320px] gap-3 pr-2 border border-slate-300 rounded justify-between items-center">
                <label
                  htmlFor="subject"
                  className="bg-slate-300 p-1 px-2 rounded-r-xl"
                >
                  Course Subject
                </label>
                <select
                  id="subject"
                  className="bg-transparent px-2 outline-none rounded"
                  value={data.subject}
                  required
                  onChange={handleChange}
                >
                  <option value="" hidden>
                    Select Subject
                  </option>
                  {subjects.map((subject, index) => (
                    <option key={index} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Questions */}
        <div className="border border-slate-300 rounded  p-2 mt-3 mb-10">
          <div className="flex justify-between items-center mb-2">
            <p className="text-lg font-bold mb-3 text-slate-800">
              Quiz Questions:
            </p>
            <div
              onClick={() => setToggleUploadViaArray(!toggleUploadViaArray)}
              className="bg-slate-400 p-1 px-3 cursor-pointer text-white rounded"
            >
              {!toggleUploadViaArray ? <MdDataArray /> : <FaRegKeyboard />}
            </div>
          </div>

          {!toggleUploadViaArray ? (
            <div>
              <div className="border-slate-300 border  rounded p-2 flex flex-col gap-2 md:pr-4 py-4">
                <div className="flex flex-col md:flex-row md:items-center ">
                  <p className="md:w-28 md:text-center text-slate-800">
                    Question 1
                  </p>
                  <div className="flex-1">
                    <input
                      type="text"
                      className="w-full bg-transparent border border-slate-300 px-2 py-1 rounded"
                      placeholder="Enter Question"
                    />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center">
                  <p className="md:w-28 md:text-center text-slate-800">
                    Choices
                  </p>
                  <div className="border-slate-300 border flex flex-col gap-3 flex-1 p-2 rounded">
                    <div className="flex items-center gap-1">
                      <span className="text-slate-500">A:</span>
                      <input
                        type="text"
                        className="w-full bg-transparent border border-slate-300 px-2 py-1 rounded"
                        placeholder="A:"
                      />
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="text-slate-500">B:</span>
                      <input
                        type="text"
                        className="w-full bg-transparent border border-slate-300 px-2 py-1 rounded"
                        placeholder="B:"
                      />
                    </div>

                    <button className="bg-slate-500  text-slate-100 py-1 rounded mt-4">
                      Add a New Choice
                    </button>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-center">
                  <label
                    htmlFor="correctAnswer"
                    className="md:w-28 md:text-center text-slate-800"
                  >
                    Answer
                  </label>
                  <div className="flex-1">
                    <select
                      id="correctAnswer"
                      className="w-full bg-transparent px-2 border border-slate-300 outline-none py-1 rounded text-slate-500"
                    >
                      <option>Select Correct Answer</option>
                      <option value="A">A</option>
                      <option value="B">B</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button className="bg-slate-500 text-slate-100 mt-4 py-1 px-4 rounded">
                  Add a New Question
                </button>
              </div>
            </div>
          ) : (
            <div className="px-">
              <div className="flex justify-between relative">
                <p className="font-semibold text-slate-600">
                  Upload Via a JSON Array
                </p>
                <button
                  onMouseEnter={() =>
                    setSeeUploadFormatInfo(!seeUploadFormatInfo)
                  }
                  onMouseLeave={() =>
                    setSeeUploadFormatInfo(!seeUploadFormatInfo)
                  }
                  onClick={() => setSeeUploadFormat(!seeUploadFormat)}
                  className="bg-slate-400 p-1 px-3 text-white rounded"
                >
                  <IoIosInformationCircleOutline />
                </button>

                {seeUploadFormatInfo && !seeUploadFormat && (
                  <p className="absolute right-12 z-10 bg-slate-300 px-2 rounded max-w-[300px]">
                    Click to see how array should look
                  </p>
                )}
              </div>
              {seeUploadFormat && (
                <div>
                  <p>Generate questions structured in this format</p>
                  <p>{"[{"}</p>
                  <div className="px-3">
                    <p>
                      {'"question"'}:{" "}
                      <span className="text-slate-600">
                        {'"Dream Big Dreams"'}
                      </span>
                      ,
                    </p>
                    <p>
                      {'"options"'}:{" "}
                      <span className="text-slate-600">
                        {"["}
                        {'"Option 1"'}, {'"Option 2"'}, {'"Option 3"'},{" "}
                        {'"Option 4"'}
                        {"]"}
                      </span>
                      ,
                    </p>
                    <p>
                      {' "answer"'}:{" "}
                      <span className="text-slate-600">{'"A"'}</span>
                    </p>
                  </div>
                  <p>{"}]"}</p>
                  <p>On from the attached file</p>
                </div>
              )}

              <textarea
                id="questionsArray"
                onChange={handleChange}
                value={data.questionsArray}
                className="w-full bg-transparent rounded min-h-[400px] mt-3 p-2 md:px-4 border border-slate-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateQuiz;
