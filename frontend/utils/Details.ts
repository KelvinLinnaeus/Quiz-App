import { FaCompass } from "react-icons/fa";
import { LuLayoutDashboard } from "react-icons/lu";
import { MdOutlineAssignment } from "react-icons/md";
import { useSelector } from "react-redux";

export const lmsClientSideBarItems = [
  {
    title: "Dashboard",
    icon: LuLayoutDashboard,
    path: "/lms/client",
  },
  { title: "Browse", icon: FaCompass, path: "/lms/client/courses" },
  { title: "Quizzes", icon: MdOutlineAssignment, path: "/lms/client/quizzes" },
  // { title: "Admin", icon: MdOutlineAssignment, path: "/lms/admin" },
];

export const lmsAdminSideBarItems = [
  {
    title: "Dashboard",
    icon: LuLayoutDashboard,
    path: "/lms/admin",
  },
  { title: "Courses", icon: FaCompass, path: "/lms/admin/courses" },
  { title: "Quizzes", icon: MdOutlineAssignment, path: "/lms/admin/quizzes" },
  { title: "Users", icon: MdOutlineAssignment, path: "/lms/admin/users" },
  { title: "Client", icon: MdOutlineAssignment, path: "/lms/client" },
];

export const ClassInfo ={
  
}
