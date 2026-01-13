import { BackendUrl } from "@/utils/backendUrl";
import axios from "axios";
import { useEffect, useState } from "react";
import { MdEdit, MdOutlineDeleteOutline } from "react-icons/md";
import CreateCourse, { CourseDataProps } from "./CreateCourse";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

interface ManageCoursesProps {
  toggle: () => void;
}

const ManageCourses: React.FC<ManageCoursesProps> = ({ toggle }) => {
  const { token } = useSelector((state: RootState) => state.user);
  const [loading, setLoading] = useState(true);
  const [coursesData, setCoursesData] = useState<CourseDataProps[]>();
  const [toggleEditCourse, setToggleEditCourse] = useState(false);
  const [editCourseData, setEditCourseData] = useState<CourseDataProps>();

  const loadingData = new Array(8).fill(null);

  const fetchData = async () => {
    axios
      .get(`${BackendUrl}/lms/general/get-all-courses`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res: any) => {
        setCoursesData(res.data.data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
    setLoading(false);
  }, []);

  const handleCourseEdit = async (course: CourseDataProps) => {
    setToggleEditCourse(true);
    setEditCourseData(course);
  };

  const handleCourseDelete = async (id: string) => {
    axios
      .delete(`${BackendUrl}/lms/admin/delete-course/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        toast.success("Course Deleted Successfully");
        fetchData();
      })
      .catch(() => {
        toast.error("Something Went Wrong");
      });
  };

  return (
    <div>
      <div className="flex justify-between">
        <p>Manage Courses</p>
        {!toggleEditCourse && (
          <button
            onClick={toggle}
            className="bg-slate-300 rounded px-4 p-1 hover:bg-slate-200"
          >
            Create Course
          </button>
        )}
      </div>

      {toggleEditCourse ? (
        <CreateCourse
          toggle={() => setToggleEditCourse(false)}
          courseData={editCourseData}
          fetchData={fetchData}
        />
      ) : (
        <div>
          <table className="w-full mt-4 border border-slate-300">
            <thead className="border border-slate-300 bg-slate-300 ">
              <tr>
                <th className="text-left border border-slate-300 pl-1">
                  Course Title
                </th>
                <th className="hidden lg:table-cell border border-slate-300">
                  Ratings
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
                : coursesData?.map((course, index) => (
                    <tr
                      key={index}
                      className="cursor-pointer hover:bg-slate-200"
                    >
                      <td className="border border-slate-300 pl-1">
                        {course.title}
                      </td>
                      <td className="hidden lg:table-cell text-center border border-slate-300">
                        {course.rating}
                      </td>
                      <td className="text-center border border-slate-300">
                        {course.userClass}
                      </td>
                      <td className="hidden md:table-cell text-center border border-slate-300">
                        {course.createdAt?.split("T")[0]}
                      </td>
                      <td className="border border-slate-300">
                        <button className="m-auto bg-slate-300 p-1 flex rounded-full hover:bg-green-600 hover:text-white transition-all">
                          <MdEdit
                            onClick={() => {
                              handleCourseEdit(course);
                            }}
                            className="m-auto "
                          />
                        </button>
                      </td>
                      <td className="border border-slate-300 py-1 ">
                        <button className="m-auto flex bg-red-300 hover:bg-slate-300 hover:text-red-500 transition-all p-1 rounded-full">
                          <MdOutlineDeleteOutline
                            onClick={() => {
                              handleCourseDelete((course as any)._id);
                            }}
                            className="m-auto "
                          />
                        </button>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageCourses;
