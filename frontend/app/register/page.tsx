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
import { BackendUrl } from "@/utils/backendUrl";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { setUserData } from "@/redux/features/user/userSlice";
import Logo from "@/assets/logo.png";
import Loading from "@/components/lms/Loading";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

const Login = () => {
  const { token } = useSelector((state: RootState) => state.user);
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    email: "",
    password: "",
    username: "",
    confirmPassword: "",
  });
  const [togglePassword, setTogglePassword] = useState({
    password: false,
    confirmPassword: false,
  });
  const handleChange = (e: any) => {
    const { value, id } = e.target;

    setData((prev) => ({ ...prev, [id]: value }));
  };

  const verifyData = (data: { [key: string]: string }) => {
    if (data.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return false;
    }
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return false;
    }
    if (data.username.length > 18) {
      toast.error("Username must be less than 18 characters");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    if (!verifyData(data)) {
      setLoading(false);
      return;
    }

    toast.loading("Sending OTP to email", { id: "sendingEmail" });
    axios
      .post(`${BackendUrl}/register`, data, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        toast.remove("sendingEmail");
        dispatch(setUserData({ currentUser: res.data.data }));
        toast.success("Verification email sent");
        router.push("/verify-account");
      })
      .catch((err: any) => {
        toast.remove("sendingEmail");
        toast.error(err.response.data.message);
      })
      .finally(() => setLoading(false));
  };

  return (
    <Container class="min-h-screen  flex items-center justify-center w-full">
      <div className="flex w-full md:items-center sm:justify-center">
        <div className="hidden lg:flex  justify-center">
          <Image
            sizes="400px"
            className="h-full w-[400px]"
            alt="Login Image"
            src={Auth}
          />
        </div>

        <div className="w-full  flex flex-col gap-3 sm:w-[550px] px-5  md:px-10 py-10 rounded-lg shadow-lg bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-10 lg:flex-1 lg:max-w-[700px] ">
          <div className="flex justify-between items-center">
            <h1 className="text-slate-900 text-3xl p border-b border-slate-400  pb-1 w-32">
              Sign Up
            </h1>
            <Link href={"/"} className="w-8 h-8 relative">
              <Image sizes="24px" src={Logo} fill priority alt="Logo" />
            </Link>
          </div>
          <p className="text-slate-900">Welcome on board with us</p>
          <form onSubmit={handleSubmit} className=" flex-col flex gap-3">
            <div className="flex-col flex">
              <label htmlFor="email" className="text-slate-800">
                E-mail
              </label>
              <input
                onChange={handleChange}
                required
                id="email"
                type="email"
                className="py-2 input-gradient rounded pl-2"
              />
            </div>
            <div className="flex-col flex">
              <label htmlFor="email" className="text-slate-800">
                Username
              </label>
              <input
                minLength={3}
                onChange={handleChange}
                required
                id="username"
                type="text"
                className="py-2 input-gradient rounded pl-2"
              />
            </div>

            <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-3 w-full">
              <div className="flex-col flex relative">
                <label htmlFor="password" className="text-slate-800">
                  Password
                </label>
                <input
                  onChange={handleChange}
                  required
                  id="password"
                  type={togglePassword.password ? "text" : "password"}
                  className="py-2 input-gradient rounded pl-2 "
                />
                <button
                  type="button"
                  onClick={() =>
                    setTogglePassword((prev) => ({
                      ...prev,
                      password: !prev.password,
                    }))
                  }
                  className=" absolute bottom-3 text-[] right-3"
                >
                  {!togglePassword.password ? <FaEye /> : <FaEyeSlash />}
                </button>
              </div>
              <div className="flex-col flex relative">
                <label htmlFor="confirmPassword" className="text-slate-800">
                  Confirm Password
                </label>
                <input
                  onChange={handleChange}
                  required
                  id="confirmPassword"
                  type={togglePassword.confirmPassword ? "text" : "password"}
                  className="py-2 input-gradient rounded pl-2 "
                />
                <button
                  type="button"
                  onClick={() =>
                    setTogglePassword((prev) => ({
                      ...prev,
                      confirmPassword: !prev.confirmPassword,
                    }))
                  }
                  className=" absolute bottom-3 text-[] right-3"
                >
                  {!togglePassword.confirmPassword ? <FaEye /> : <FaEyeSlash />}
                </button>
              </div>
            </div>
            {loading ? (
              <Loading />
            ) : (
              <button className="w-full submit-button-bg mt-8 text-white py-2 rounded">
                Sign Up
              </button>
            )}
          </form>

          <div className="mt-2">
            <div className="flex">
              <div
                style={{ flex: 1 }}
                className=" h-[1px] self-center bg-[#AFB0B6] "
              />
              <p style={{ flex: 2 }} className="text-[#384383] text-center ">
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
            Already have an account?{" "}
            <Link className="text-[#384383] underline" href={"/login"}>
              Login
            </Link>{" "}
          </p>
        </div>
      </div>
    </Container>
  );
};

export default Login;
