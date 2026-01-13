"use client";

import { RootState } from "@/redux/store";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MdSearch } from "react-icons/md";
import { useSelector } from "react-redux";

const Header = () => {
  const [menu, setMenu] = useState(false);
  const { currentUser } = useSelector((state: RootState) => state.user);
  const [isClient, setIsClient] = useState(false);

  const toggleMenu = () => {
    setMenu(!menu);
  };

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="flex mt-4 md:my-0 md:items-center md:mb-4 md:p-3 md:sticky md:bg-white md:top-0 md:right-0 md:h-[60px] md:z-40">
      <div className="relative flex-1">
        <input
          type="text"
          placeholder="Search for a course"
          className="py-2 pl-3 pr-5 bg-[#F5F7F9] w-full  rounded-lg outline-slate-300"
        />
        <span className="absolute bottom-2 right-2 text-slate-500 cursor-pointer">
          <MdSearch size={22} />
        </span>
      </div>

      <div className="md:flex items-center ml-10 gap-2 hidden">
        {isClient ? (
          <>
            <p>{currentUser?.role}</p>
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
          </>
        ) : (
          <div className="w-10 h-10 relative rounded-full cursor-pointer bg-slate-300 animate-pulse" />
        )}

        {menu && (
          <div className="absolute top-[60px] right-3 px-2 py-1 bg-slate-400 rounded flex flex-col gap-2 z-50">
            <Link
              href={"/login"}
              className="rounded-full bg-white w-full px-10 py-1 hover:bg-slate-300"
            >
              Login
            </Link>
            <Link
              href={"/login"}
              className="rounded-full bg-white w-full px-10 py-1 hover:bg-slate-300"
            >
              Logout
            </Link>
            <Link
              href={"/login"}
              className="rounded-full bg-white w-full px-10 py-1 hover:bg-slate-300"
            >
              Profile
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
