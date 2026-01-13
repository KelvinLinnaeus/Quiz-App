"use client";

import { BackendUrl } from "@/utils/backendUrl";
import axios from "axios";
import { useEffect, useState } from "react";
import { MdEdit, MdOutlineDeleteOutline } from "react-icons/md";
import toast from "react-hot-toast";
import { ICurrentUser } from "@/redux/features/user/userSlice";
import Container from "@/utils/Container";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

const ManageUsers = () => {
  const { token } = useSelector((state: RootState) => state.user);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<ICurrentUser[]>([]);
  const loadingData = new Array(8).fill(null);

  const fetchData = async () => {
    axios
      .get(`${BackendUrl}/lms/admin/get-all-users`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res: any) => {
        setUsers(res.data.data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
    setLoading(false);
  }, []);

  const handleUserDelete = async (id: string) => {
    axios
      .delete(`${BackendUrl}/lms/admin/delete-user/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        toast.success("User Deleted Successfully");
        fetchData();
      })
      .catch(() => {
        toast.error("Something Went Wrong");
      });
  };

  return (
    <Container>
      <p>Users</p>

      <div>
        <table className="w-full mt-4 border border-slate-300">
          <thead className="border border-slate-300 bg-slate-300 ">
            <tr>
              <th className="text-left border border-slate-300 pl-1 hidden lg:table-cell">
                Email
              </th>
              <th className="border border-slate-300">Username</th>
              <th className="border border-slate-300">Level</th>
              <th className="">Plan</th>
              <th className="border border-slate-300 hidden md:table-cell">
                Activated
              </th>
              <th className="border border-slate-300">Delete</th>
            </tr>
          </thead>

          <tbody>
            {loading
              ? loadingData.map((_, index) => (
                  <tr key={index} className="cursor-pointer hover:bg-slate-200">
                    <td className="border border-slate-300 pl-1 animate-pulse bg-slate-200 hidden lg:table-cell" />
                    <td className="text-center border border-slate-300  animate-pulse bg-slate-200" />
                    <td className="text-center border border-slate-300  animate-pulse bg-slate-200" />
                    <td className="text-center border border-slate-300  animate-pulse bg-slate-200" />
                    <td className="hidden md:table-cell text-center border border-slate-300  animate-pulse bg-slate-200" />
                    <td className="border border-slate-300 py-1  animate-pulse bg-slate-200">
                      <button className="m-auto flex bg-red-300 hover:bg-slate-300 hover:text-red-500 transition-all p-1 rounded-full">
                        <MdOutlineDeleteOutline className="m-auto " />
                      </button>
                    </td>
                  </tr>
                ))
              : users?.map((user, index) => (
                  <tr
                    key={index}
                    className="cursor-pointer hover:bg-slate-200 "
                  >
                    <td className="border border-slate-300 pl-1 hidden lg:table-cell">
                      {user.email}
                    </td>
                    <td className="text-center border border-slate-300">
                      {user.username}
                    </td>
                    <td className="text-center border border-slate-300">
                      {user.role === "Student" ? user.userClass : user.role}
                    </td>
                    <td className="text-center border border-slate-300">
                      {user.plan && user.plan.planType}
                    </td>
                    <td className="hidden md:table-cell text-center border border-slate-300">
                      {user.plan.dateActivated
                        ? (user as any).plan.dateActivated.split("T")[0]
                        : "Not Paid"}
                    </td>

                    <td className="border border-slate-300 py-1 ">
                      <button className="m-auto flex bg-red-300 hover:bg-slate-300 hover:text-red-500 transition-all p-1 rounded-full">
                        <MdOutlineDeleteOutline
                          onClick={() => {
                            handleUserDelete(user._id);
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
    </Container>
  );
};

export default ManageUsers;
