"use client";

import Container from "@/utils/Container";
import Image from "next/image";
import Auth from "@/assets/Auth.png";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { BackendUrl } from "@/utils/backendUrl";
import { RootState } from "@/redux/store";
import Link from "next/link";
import Loading from "@/components/lms/Loading";

const VerifyAccount = () => {
  const router = useRouter();
  const { currentUser, token } = useSelector((state: RootState) => state.user);
  const [data, setData] = useState({
    code: "",
  });
  const [client, setClient] = useState(false);

  const [resendOTPLoading, setResendOTPLoading] = useState(false);
  const [submitOTPLoading, setSubmitOTPLoading] = useState(false);

  const handleChange = (e: any) => {
    const { value, id } = e.target;

    setData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: any) => {
    setSubmitOTPLoading(true);
    e.preventDefault();
    axios
      .post(
        `${BackendUrl}/verify-email`,
        { otp: data.code, email: currentUser.email },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res: any) => {
        toast.success("Account Verified");
        router.push("/login");

        // dispatch(setUserData({ currentUser: res.data.data }));
        // router.push("/lms/client");
      })
      .catch((err: any) => {
        // if (err.response.data.message) {
        // }
        // setData({ code: "" });
        toast.error(err.response.data.message);
      })
      .finally(() => setSubmitOTPLoading(false));
  };

  const handleResendCode = async () => {
    setResendOTPLoading(true);
    toast.loading("Resending Verification Code", { id: "resendCode" });
    axios
      .post(
        `${BackendUrl}/resend-account-verification-otp`,
        { userId: currentUser._id },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then(() => {
        toast.remove("resendCode");
        toast.success("Verification code sent again");
      })
      .catch((err: any) => {
        toast.remove("resendCode");
        toast.error(err.response.data.message);
      })
      .finally(() => setResendOTPLoading(false));
  };

  useEffect(() => {
    if (!currentUser || currentUser?.isEmailVerified) {
      router.push("/login");
    }
    setClient(true);
  }, [currentUser, router]);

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
          <h1 className="text-slate-900 text-3xl p border-b border-slate-400  pb-1 w-[190px] ">
            Verify E{"-"}mail
          </h1>
          <p className="text-slate-800">
            Verify{" "}
            <span className="font-bold capitalize">
              {"@"}
              {client
                ? `${currentUser?.email?.split("@")[0]}`
                : "your email"}{" "}
            </span>
            to continue
          </p>
          <form onSubmit={handleSubmit} className=" flex-col flex gap-3">
            <div className="flex-col flex">
              <label htmlFor="code" className="text-[#5b4e4e]">
                Code
              </label>
              <input
                value={data.code}
                onChange={handleChange}
                required
                id="code"
                type="text"
                className="py-2 input-gradient rounded pl-2"
              />
            </div>

            <p
              onClick={handleResendCode}
              className="text-[#5b4e4e] cursor-pointer text-right mt-1 hover:text-[#203170]"
            >
              Resend code
            </p>
            {resendOTPLoading ? (
              <Loading />
            ) : submitOTPLoading ? (
              <Loading />
            ) : (
              <button className="w-full submit-button-bg mt-8 text-white py-2 rounded">
                Verify
              </button>
            )}
          </form>

          {/* <p className="text-center text-slate-800 mt-2">
            Incorrect Email? Change{" "}
            <span className="text-[#384383]  underline">email</span>
          </p> */}
          <Link
            href={"/login"}
            className="text-[#384383] text-[14px] text-center "
          >
            Go Back
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default VerifyAccount;
