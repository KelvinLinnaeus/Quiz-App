"use client";
import { FaEye, FaEyeSlash } from "react-icons/fa";

import Container from "@/utils/Container";
import Image from "next/image";
import Auth from "@/assets/Auth.png";
import Google from "@/assets/Google.png";
import Apple from "@/assets/Apple.png";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import { setToken, setUserData } from "@/redux/features/user/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { BackendUrl } from "@/utils/backendUrl";
import Logo from "@/assets/logo.png";
import Loading from "@/components/lms/Loading";
import { RootState } from "@/redux/store";

const Login = () => {
  const router = useRouter();
  const { token } = useSelector((state: RootState) => state.user);

  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [togglePassword, setTogglePassword] = useState(false);
  const dispatch = useDispatch();

  const handleChange = (e: any) => {
    const { value, id } = e.target;

    setData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    axios
      .post(`${BackendUrl}/login`, data, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res: any) => {
        toast.success("Login Successful");
        dispatch(setToken(res.data.data.accessToken));
        dispatch(setUserData({ currentUser: res.data.data.userInfo }));
        if (!res.data.data.userInfo.isEmailVerified) {
          router.push("/verify-account");
        } else if (res.data.data.userInfo.plan.planType !== "None") {
          router.push("/lms/client");
        } else {
          router.push("/lms-pricing");
        }
      })
      .catch((err: any) => {
        toast.error(err.response.data.message);
      })
      .finally(() => setLoading(false));
  };

  return (
    <Container class="lg:h-screen  min-h-screen  flex items-center justify-center w-full">
      <div className="flex w-full md:items-center sm:justify-center">
        <div className="hidden lg:flex  justify-center">
          <Image
            sizes="400px"
            className="h-full w-[400px]"
            alt="Login Image"
            src={Auth}
          />
        </div>

        <div className="w-full  flex flex-col gap-3 sm:w-[550px] px-5  md:px-10 py-10 rounded-lg shadow-lg bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-5">
          <div className="flex justify-between items-center">
            <h1 className="text-slate-900 text-3xl p border-b border-slate-400  pb-1 w-24">
              Login
            </h1>
            <Link href={"/"} className="w-8 h-8 relative">
              <Image sizes="24px" src={Logo} fill priority alt="Logo" />
            </Link>
          </div>

          <p className="text-slate-800">Welcome back onboard</p>
          <form onSubmit={handleSubmit} className=" flex-col flex gap-3">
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
            <div className="flex-col flex relative">
              <label htmlFor="email" className="text-[#5b4e4e]">
                Password
              </label>
              <input
                onChange={handleChange}
                required
                id="password"
                type={togglePassword ? "text" : "password"}
                className="py-2 input-gradient rounded pl-2 "
              />
              <button
                type="button"
                onClick={() => setTogglePassword(!togglePassword)}
                className=" absolute bottom-3 text-[] right-3"
              >
                {!togglePassword ? <FaEye /> : <FaEyeSlash />}
              </button>
            </div>
            {/* <p className="text-[#5b4e4e] cursor-pointer text-right mt-1">
              Forgot Password?
            </p> */}
            {loading ? (
              <Loading />
            ) : (
              <button className="w-full submit-button-bg mt-8 text-white py-2 rounded">
                Login
              </button>
            )}
          </form>

          <div className="mt-2">
            <div className="flex">
              <div
                style={{ flex: 1 }}
                className=" h-[1px] self-center bg-[#AFB0B6] "
              />
              <p style={{ flex: 2 }} className="text-[#384383]  text-center ">
                Or continue with
              </p>
              <div
                style={{ flex: 1 }}
                className="h-[1px] self-center bg-[#AFB0B6] "
              />
            </div>

            <div className="flex items-center justify-center gap-4 mt-3">
              <Image
                sizes="36px"
                src={Google}
                alt="Google Logo"
                className="w-9 h-9"
              />
              <Image
                sizes="36px"
                src={Apple}
                alt="Apple Logo"
                className="w-9 h-9"
              />
            </div>
          </div>

          <p className="text-center text-slate-800 mt-2">
            Don{"'"}t have an account?{" "}
            <Link className="text-[#384383]  underline" href={"/register"}>
              Sign Up
            </Link>{" "}
          </p>
        </div>
      </div>
    </Container>
  );
};

export default Login;
