"use client";

import { setUserData } from "@/redux/features/user/userSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { BackendUrl } from "@/utils/backendUrl";
import Container from "@/utils/Container";
import { classData, educationalLevel, userRoles } from "@/utils/lms/utils";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash, FaRegCopy } from "react-icons/fa";
import { IoIosCopy } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";

interface IUpdateProfileData {
  username: string;
  gender: string;
  role: string;
  userClass: string;
  level: string;
  oldPassword: string;
  newPassword: string;
}

const Profile = () => {
  const { currentUser, token } = useSelector((state: RootState) => state.user);
  const [toggleChangePassword, setToggleChangePassword] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [data, setData] = useState<IUpdateProfileData>({
    role: currentUser?.role !== "General" ? currentUser?.role : "",
    level: currentUser?.level ? currentUser?.level : "",
    gender: currentUser?.gender || "",
    userClass: currentUser?.userClass || "",
    oldPassword: "",
    newPassword: "",
    username: "",
  });

  const [copyAffiliationId, setCopyAffiliationId] = useState(false);

  const [togglePassword, setTogglePassword] = useState({
    oldPassword: false,
    newPassword: false,
  });

  const dispatch = useDispatch<AppDispatch>();

  const handleChange = (e: any) => {
    const { value, id } = e.target;

    setData((prev) => ({ ...prev, [id]: value }));
  };

  const router = useRouter();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleFormCheck = (data: IUpdateProfileData) => {
    if (!data.role && currentUser.role === "General") {
      toast.error("Please select role");
      return false;
    }

    if (!data.gender && !currentUser.gender) {
      toast.error("Please select gender");
      return false;
    }

    if (!data.level && !currentUser.level && data.role !== "Parent") {
      toast.error("Please select educational level");
      return false;
    }

    if (!data.userClass && !currentUser.userClass && data.role !== "Parent") {
      toast.error("Please select class");
      return false;
    }

    if (data.username && data.username.length < 3) {
      toast.error("Username must at least 3 letters");
      return false;
    }

    return true;
  };

  const expiryDate: Date = new Date(currentUser?.plan.dateActivated);
  expiryDate?.setMonth(expiryDate?.getMonth() + 1);

  const handleSetProfile = async (e: any) => {
    e.preventDefault();
    if (!handleFormCheck(data)) return;

    const payload = {
      profileUsername: currentUser.username,
      gender: data.gender,
      role: data.role,
      userClass: data.userClass,
      level: data.level,
    };

    axios
      .post(`${BackendUrl}/lms/client/set-user-profile`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res: any) => {
        dispatch(setUserData({ currentUser: res.data.data }));
        toast.success(res.data.message);
        router.refresh();
        router.push("/lms/client");
      })
      .catch((err) => {
        toast.error(err.response.data.message);
      });
  };

  async function handleUpdatePassword(event: any) {
    event.preventDefault();
    axios
      .post(
        `${BackendUrl}/lms/client/update-password`,
        { oldPassword: data.oldPassword, newPassword: data.newPassword },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        toast.success(res.data.message);
        setToggleChangePassword(false);
        setData((prev) => ({ ...prev, oldPassword: "", newPassword: "" }));
      })
      .catch((err) => toast.error(err.response.data.message));
  }

  const copyToClipboard = () => {
    setCopyAffiliationId(true);
    navigator.clipboard.writeText(currentUser?.affiliationId).then(
      () => {
        toast.success("Text copied to clipboard!");
      },
      (err) => {
        toast.error("Failed to copy text");
      }
    );
  };

  return (
    <Container>
      {isClient && currentUser && (
        <form className="flex flex-col gap-4">
          <div className="flex flex-col items-center justify-center">
            {currentUser && (
              <div className="w-[100px] h-[100px] relative">
                <Image
                  priority
                  src={currentUser.profilePicture}
                  fill
                  alt="Profile"
                  sizes="50px"
                  className="rounded-full"
                />
              </div>
            )}
            <p className="mt-2 text-slate-600">Profile</p>
          </div>
          <div className=" flex-col flex gap-3 md:grid md:grid-cols-2">
            {/* {currentUser?.role !== "General" && (
              <>
                <div className="flex-col flex">
                  <label htmlFor="username" className="text-[#5b4e4e]">
                    Username
                  </label>
                  <input
                    onChange={handleChange}
                    required
                    id="username"
                    type="text"
                    className="py-2 input-gradient rounded pl-2"
                  />
                </div>
                <div className="flex-col flex">
                  <label htmlFor="email" className="text-[#5b4e4e]">
                    E-mail
                  </label>
                  <input
                    onChange={handleChange}
                    required
                    id="email"
                    type="text"
                    className="py-2 input-gradient rounded pl-2"
                  />
                </div>
              </>
            )} */}

            <div className="flex-col flex">
              <label htmlFor="role" className="text-[#5b4e4e]">
                Role
              </label>
              <select
                disabled={currentUser?.role !== "General"}
                value={data.role}
                required
                onChange={handleChange}
                className="py-2 outline-none input-gradient rounded pl-2 capitalize"
                id="role"
              >
                <option hidden value="">
                  Select Role
                </option>
                {userRoles.map((role, index) => (
                  <option key={index} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-col flex">
              <label htmlFor="gender" className="text-[#5b4e4e]">
                Gender
              </label>
              <select
                // disabled={currentUser?.gender?.length > 2}
                disabled={currentUser?.role !== "General"}
                value={data.gender}
                required
                id="gender"
                className="py-2 outline-none input-gradient rounded pl-2"
                onChange={handleChange}
              >
                <option hidden value="">
                  Select Gender
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>

            {data.role !== "Parent" && (
              <>
                <div className="flex-col flex">
                  <label htmlFor="level" className="text-[#5b4e4e]">
                    Level
                  </label>
                  <select
                    disabled={currentUser?.role !== "General"}
                    value={data.level}
                    onChange={handleChange}
                    className="py-2 input-gradient outline-none rounded pl-2 capitalize"
                    id="level"
                  >
                    <option hidden value="">
                      Select Level
                    </option>
                    {educationalLevel.map((level, index) => (
                      <option key={index} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex-col flex">
                  <label htmlFor="userClass" className="text-[#5b4e4e]">
                    Class
                  </label>
                  <select
                    onChange={handleChange}
                    disabled={currentUser?.role !== "General"}
                    value={data.userClass}
                    className="py-2 input-gradient outline-none rounded pl-2 capitalize"
                    required
                    id="userClass"
                  >
                    {data.level.length === 0 ? (
                      <option value="" hidden>
                        Select Level First
                      </option>
                    ) : (
                      <>
                        <option value="" hidden>
                          Select Class
                        </option>
                        {classData[`${data.level}`].map(
                          (userClass: string, index: number) => (
                            <option key={index} value={userClass}>
                              {userClass}
                            </option>
                          )
                        )}
                      </>
                    )}
                  </select>
                </div>
              </>
            )}
          </div>

          <div className="input-gradient-color p-4 rounded-md flex flex-col gap-3">
            <p className="font-bold text-lg">Profile</p>
            <div className="w-full">
              <div className="flex justify-between">
                <p>Email</p>
                <p>{currentUser?.email.split("@")[0]}</p>
              </div>

              <div className="flex justify-between">
                <p>Role</p>
                <p>{currentUser?.role}</p>
              </div>
            </div>

            <hr className="border border-slate-400" />

            <div className="w-full">
              <div className="flex justify-between">
                <p>Plan</p>
                <p>{currentUser?.plan.planType}</p>
              </div>

              {currentUser?.role !== "Parent" &&
                currentUser?.role !== "General" && (
                  <div className="flex justify-between">
                    <p>Next Payout</p>
                    <p>{expiryDate.toISOString().split("T")[0]}</p>
                  </div>
                )}

              <div className="flex justify-between">
                <p>Date Activated</p>
                <p>{(currentUser as any)?.plan.dateActivated.split("T")[0]}</p>
              </div>
            </div>

            <hr className="border border-slate-400" />

            {currentUser?.role === "Parent" ? (
              <div className="w-full capitalize">
                <div className="flex justify-between">
                  <p>Next Payout</p>
                  <p>{expiryDate.toLocaleDateString()}</p>
                </div>

                {currentUser?.plan.planType !== "Basic" && (
                  <div className="flex flex-col md:flex-row justify-between">
                    <p>AffiliationId</p>
                    <div className="flex gap-1 items-center justify-between">
                      <p className="uppercase truncate">
                        {currentUser?.affiliationId}
                      </p>
                      <button
                        type="button"
                        className="text-green-700"
                        onClick={copyToClipboard}
                      >
                        {!copyAffiliationId ? <FaRegCopy /> : <IoIosCopy />}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                {currentUser?.role !== "General" && (
                  <div className="w-full capitalize">
                    <div className="flex justify-between">
                      <p>Class</p>
                      <p>{currentUser?.userClass}</p>
                    </div>

                    {currentUser?.plan.planType === "Basic" ? (
                      <div className="flex justify-between">
                        <p>Level</p>
                        <p className="uppercase">{currentUser?.level}</p>
                      </div>
                    ) : (
                      <div className="flex flex-col md:flex-row justify-between">
                        <p>AffiliationId</p>
                        <div className="flex gap-1 items-center">
                          <p className="uppercase">
                            {currentUser?.affiliationId}
                          </p>
                          <button
                            type="button"
                            className="text-green-700"
                            onClick={copyToClipboard}
                          >
                            {!copyAffiliationId ? <FaRegCopy /> : <IoIosCopy />}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="flex-col flex gap-3 md:grid md:grid-cols-2">
            {toggleChangePassword && (
              <>
                <div className="flex-col flex relative">
                  <label htmlFor="oldPassword" className="text-slate-800">
                    Old Password
                  </label>
                  <input
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                    value={data.oldPassword}
                    id="oldPassword"
                    type={togglePassword.oldPassword ? "text" : "password"}
                    className="py-2 input-gradient rounded pl-2 "
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setTogglePassword((prev) => ({
                        ...prev,
                        oldPassword: !prev.oldPassword,
                      }))
                    }
                    className=" absolute bottom-3 text-[] right-3"
                  >
                    {!togglePassword.oldPassword ? <FaEye /> : <FaEyeSlash />}
                  </button>
                </div>

                <div className="flex-col flex relative">
                  <label htmlFor="confirmPassword" className="text-slate-800">
                    New Password
                  </label>
                  <input
                    autoComplete="new-password"
                    value={data.newPassword}
                    onChange={handleChange}
                    required
                    id="newPassword"
                    type={togglePassword.newPassword ? "text" : "password"}
                    className="py-2 input-gradient rounded pl-2 "
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setTogglePassword((prev) => ({
                        ...prev,
                        newPassword: !prev.newPassword,
                      }))
                    }
                    className=" absolute bottom-3 text-[] right-3"
                  >
                    {!togglePassword.newPassword ? <FaEye /> : <FaEyeSlash />}
                  </button>
                </div>
              </>
            )}
          </div>

          {currentUser?.role !== "General" && (
            <p
              className="cursor-pointer self-end"
              onClick={() => setToggleChangePassword(!toggleChangePassword)}
            >
              {!toggleChangePassword ? "Update Password" : "Close"}
            </p>
          )}

          {!toggleChangePassword ? (
            <>
              {currentUser?.role === "General" && (
                <button
                  onClick={handleSetProfile}
                  type="submit"
                  className="w-full submit-button-bg mt-8 text-white py-2 rounded"
                >
                  Update
                </button>
              )}
            </>
          ) : (
            <button
              onClick={handleUpdatePassword}
              type="submit"
              className="w-full submit-button-bg mt-8 text-white py-2 rounded"
            >
              Update Password
            </button>
          )}
        </form>
      )}
    </Container>
  );
};

export default Profile;
