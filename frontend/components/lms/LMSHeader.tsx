import { RootState } from "@/redux/store";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import { MdCastConnected } from "react-icons/md";
import { useSelector } from "react-redux";
import Logo from "@/assets/logo.png";
import Image from "next/image";
import { Redressed } from "next/font/google";

const redressed = Redressed({ subsets: ["latin"], weight: ["400"] });

const LMSHeader = () => {
  const { currentUser } = useSelector((state: RootState) => state.user);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, [isClient]);

  return (
    <div className="pt-2 border-b border-slate-300 pb-2  flex justify-between px-3  z-50 bg-white left-0 right-0 fixed top-0 h-[60px] sm:h-[70px] items-center  shadow-lg">
      <Link
        href={"/lms"}
        className="flex items-center text-slate-600 font-bold"
      >
        <div className="w-6 h-6  relative">
          <Image sizes="24px" src={Logo} fill priority alt="Logo" />
        </div>
        <span className={`${redressed.className} text-3xl`}>Connect</span>
      </Link>

      <div
        className={`li:mx-5  relative flex items-center  flex-1 md:justify-center mt-1`}
      >
        <div className="flex-1 hidden relative md:flex items-center justify-center max-w-[400px]">
          <input
            type="text"
            className=" border  border-slate-300 bg-transparent pl-8 py-1 rounded-xl w-full "
            placeholder="Search Course"
          />
          <IoSearch className=" text-slate-400 absolute left-2" />
        </div>
        <Link
          href={"/lms-pricing"}
          className="text-slate-700 mx-4 hover:text-blue-600 transition-all"
        >
          Pricing
        </Link>
      </div>

      {isClient && currentUser ? (
        <Link
          href={"/lms/client"}
          className="bg-white text-blue-600 px-3 py-1 border border-slate-300 rounded"
        >
          Continue
        </Link>
      ) : (
        <div className="flex gap-3">
          <Link
            href={"/login"}
            className="bg-white text-blue-600 px-3 py-1 border border-slate-300 rounded"
          >
            Log In
          </Link>
          <Link
            href={"/register"}
            className="hidden li:block bg-indigo-800 text-white px-3 py-1 border border-slate-300 rounded"
          >
            Sign Up
          </Link>
        </div>
      )}
    </div>
  );
};

export default LMSHeader;
