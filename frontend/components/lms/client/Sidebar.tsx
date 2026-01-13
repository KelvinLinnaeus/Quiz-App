"use client";

import SideBarCard from "../SideBarCard";
import { lmsClientSideBarItems } from "@/utils/Details";
import { CiLogout } from "react-icons/ci";
import { MdOutlineAssignment } from "react-icons/md";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { redirect, usePathname, useRouter } from "next/navigation";
import axios from "axios";
import { BackendUrl } from "@/utils/backendUrl";
import toast from "react-hot-toast";
import { setUserData } from "@/redux/features/user/userSlice";
import { useEffect, useState } from "react";
import Logo from "@/assets/logo.png";
import Image from "next/image";
import { Redressed } from "next/font/google";
import { FaChevronCircleRight, FaChevronCircleLeft } from "react-icons/fa";

const redressed = Redressed({ subsets: ["latin"], weight: ["400"] });

const Sidebar = () => {
  const { currentUser, token } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const path = usePathname();
  const [toggleSidebar, setToggleSidebar] = useState<boolean>(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedSidebarState = localStorage.getItem("toggleSidebar");
      if (storedSidebarState !== null) {
        setToggleSidebar(JSON.parse(storedSidebarState));
      }
    }
  }, []); 
  
  const handleToggleSidebar = () => {
    setToggleSidebar((prev) => {
      const newState = !prev;
      localStorage.setItem("toggleSidebar", JSON.stringify(newState));
      return newState;
    });
  };
  
  

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleLogout = async () => {
    axios
      .post(
        `${BackendUrl}/logout`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then(() => {
        toast.success("Logged out");
        dispatch(setUserData({ currentUser: null, token: "" }));
      })
      .catch(() => toast.error("Something went wrong"));
  };

  const fetchUserData = async () => {
    return axios
      .get(`${BackendUrl}/lms/client/fetch-user-data`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        return res.data.data.success;
      })
      .catch((e: any) => {
        return e.response.data.success;
      });
  };

  useEffect(() => {
    fetchUserData().then((res) => {
      if (!res) {
        dispatch(setUserData({ currentUser: null, token: "" }));
      }
    });
  }, [dispatch]);

  useEffect(() => {
    if (!currentUser) {
      redirect("/lms");
    } else if (currentUser.plan.planType === "None") {
      redirect("/lms-pricing");
    } else if (!currentUser.isEmailVerified) {
      redirect("/verify-account");
    }
  }, [currentUser]);

  useEffect(() => {
    if (path !== "/lms/client/profile") {
      if (currentUser?.role === "General") {
        redirect("/lms/client/profile");
      }
    }
  }, [currentUser?.role, path]);

  return (
    <div
      className={`bg-[#F5F7F9] h-screen flex flex-col justify-between p-2 md:sticky md:top-0 md:bottom-0 md:left-0 z-50 ${!toggleSidebar && "min-w-[220px]"}`}
    >
      <div className="relative">
        <Link
          href={"/lms"}
          className="flex items-center mt-3 text-slate-600 font-bold pl-3 mb-4"
        >
          <div className="w-7 h-7 relative">
            <Image sizes="24px" src={Logo} fill priority alt="Logo" />
          </div>
          {!toggleSidebar && (
            <span className={`${redressed.className} text-3xl`}>Connect</span>
          )}
        </Link>

        <button
          onClick={() => handleToggleSidebar()}
          className="w-8 h-8 rounded-full absolute top-2 -right-7"
        >
          {!toggleSidebar ? (
            <FaChevronCircleLeft size={17} />
          ) : (
            <FaChevronCircleRight size={17} />
          )}
        </button>

        <div className="overflow-y-auto flex flex-col gap-3 no-scrollbar">
          {lmsClientSideBarItems.map((item, index) => (
            <SideBarCard
              toggleSidebar={toggleSidebar}
              key={index}
              item={item}
              icon={item.icon}
            />
          ))}
          {isClient && currentUser?.role === "SuperAdmin" && (
            <SideBarCard
              item={{ path: "/lms/admin", title: "Admin" }}
              icon={MdOutlineAssignment}
              toggleSidebar={toggleSidebar}
            />
          )}
        </div>
      </div>

      <div className="mt-4 pl-3 flex flex-col justify-between">
        <div className="">
          <div>
            {/* <div>
              <SideBarCard
                item={{ path: "#", title: "More" }}
                icon={IoMenuOutline}
              />
            </div> */}
            <div
              onClick={handleLogout}
              className="p-2 flex flex-row items-center gap-2 cursor-pointer"
            >
              <CiLogout size={20} className="text-slate-600" />
              {!toggleSidebar && (
                <p className="text-slate-800 lg:text-lg">Log out</p>
              )}
            </div>
          </div>
          <hr className="my-2 border-slate-600" />
          {isClient ? (
            <Link
              href={"/lms/client/profile"}
              className="flex items-center gap-1 pb-2"
            >
              <div className="w-10 h-10 relative rounded-full cursor-pointer">
                {currentUser?.profilePicture && (
                  <Image
                    fill
                    sizes="40px"
                    src={currentUser.profilePicture}
                    className="rounded-full"
                    alt="User Profile"
                  />
                )}
              </div>
              {!toggleSidebar && (
                <p className="truncate flex-1 overflow-hidden pr-3">
                  {currentUser?.username}
                </p>
              )}
            </Link>
          ) : (
            <div className="flex items-center gap-1">
              <div className="w-10 h-10 relative rounded-full cursor-pointer bg-slate-300 animate-pulse" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
