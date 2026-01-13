"use client";

import { lmsClientSideBarItems } from "@/utils/Details";
import { useState, useEffect } from "react";
import { CiMenuFries } from "react-icons/ci";
import SideBarCard from "../SideBarCard";
import { IoSettingsOutline } from "react-icons/io5";
import { CiLogout } from "react-icons/ci";
import { MdCastConnected, MdOutlineAssignment } from "react-icons/md";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { BackendUrl } from "@/utils/backendUrl";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { setUserData } from "@/redux/features/user/userSlice";
import Logo from "@/assets/logo.png";
import Image from "next/image";
import { Redressed } from "next/font/google";

const redressed = Redressed({ subsets: ["latin"], weight: ["400"] });

const MenuSideBar = () => {
  const { currentUser, token } = useSelector((state: RootState) => state.user);
  const [isClient, setIsClient] = useState(false);

  const router = useRouter();
  const dispatch = useDispatch();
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
      .catch(() => {
        toast.error("Something went wrong");
      });
  };

  const [menu, setMenu] = useState(false);

  const toggleMenu = () => {
    setMenu(!menu);
  };

  useEffect(() => {
    if (menu) {
      document.body.classList.add("scroll-lock");
    } else {
      document.body.classList.remove("scroll-lock");
    }

    return () => {
      document.body.classList.remove("scroll-lock");
    };
  }, [menu]);

  useEffect(() => {
    setIsClient(true); // Set to true when the component mounts on the client side
  }, []);

  return (
    <div className="flex justify-between px-3  z-50 bg-white left-0 right-0 fixed top-0 h-[58px] items-center">
      <div>
        <Link
          href={"/lms"}
          className="flex  items-center text-slate-600 font-bold"
        >
          <div className="w-6 h-6 mt-1 relative">
            <Image sizes="24px" src={Logo} fill priority alt="Logo" />
          </div>
          <p className={`${redressed.className} text-3xl`}>Connect</p>
        </Link>
      </div>
      <div className="flex items-center gap-3">
        {isClient ? (
          <div className="w-8 h-8 rounded-full relative cursor-pointer">
            {currentUser && (
              <Image
                className="rounded-full"
                src={currentUser.profilePicture}
                fill
                sizes="32px"
                alt="Profile"
              />
            )}
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-slate-200 animate-pulse cursor-pointer" />
        )}
        <div onClick={toggleMenu} className="cursor-pointer">
          <CiMenuFries size={27} />
        </div>
      </div>

      {menu && (
        <div className="fixed flex z-50 top-[50px] bottom-0 left-0 right-0">
          <div
            onClick={toggleMenu}
            className="flex-1 bg-slate-400 opacity-50"
          />
          <div className="fixed top-[50px] bottom-0 right-0 bg-slate-300 z-50 w-52 flex flex-col justify-between pb-2">
            <div className="flex flex-col gap-2">
              {lmsClientSideBarItems.map((item, index) => (
                <div onClick={toggleMenu} key={index}>
                  <SideBarCard item={item} icon={item.icon} key={index} />
                </div>
              ))}
              {currentUser?.role === "SuperAdmin" && (
                <SideBarCard
                  item={{ path: "/lms/admin", title: "Admin" }}
                  icon={MdOutlineAssignment}
                />
              )}
            </div>

            <div className="px-3">
              <div>
                {/* <div onClick={toggleMenu}>
                  <SideBarCard
                    item={{ path: "#", title: "Settings" }}
                    icon={IoSettingsOutline}
                  />
                </div> */}
                <div onClick={toggleMenu}>
                  <div
                    onClick={() => handleLogout()}
                    className={` p-2 flex flex-row items-center gap-2 cursor-pointer`}
                  >
                    <CiLogout size={15} className="text-slate-600" />
                    <p className={`text-slate-800 lg:text-lg `}>Log out</p>
                  </div>
                </div>
              </div>

              <hr className="my-2 border-slate-600" />

              {isClient && (
                <Link
                  onClick={toggleMenu}
                  href={"/lms/client/profile"}
                  className="flex items-center gap-1"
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
                  <p className="truncate flex-1 overflow-hidden pr-1">
                    {currentUser?.username}
                  </p>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuSideBar;
