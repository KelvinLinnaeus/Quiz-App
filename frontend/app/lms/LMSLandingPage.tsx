"use client";

import Image from "next/image";
import Student1 from "@/assets/LmsStudent1.png";
import Student2 from "@/assets/LmsStudent2.png";
import Student3 from "@/assets/LmsStudent3.png";
import LmsGroupFrame from "@/assets/LmsGroupFrame.png";
import LmsTeach from "@/assets/LmsTeach.png";
import LmsTransform from "@/assets/LmsTransform.png";
import Container from "@/utils/Container";
import { FaArrowRight, FaBook, FaCode, FaQuoteLeft } from "react-icons/fa";
import { MdArrowBackIos, MdArrowForwardIos } from "react-icons/md";
import { RiDoubleQuotesL } from "react-icons/ri";
import LMSHeader from "@/components/lms/LMSHeader";
import LMSFooter from "@/components/lms/LMSFooter";
import { IoIosSchool } from "react-icons/io";
import { GiBrain } from "react-icons/gi";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import LMSLandingPicture from "@/assets/LmsLanding.png";
import Link from "next/link";

const LMSLandingPage = () => {
  return (
    <div>
      <Container>
        <LMSHeader />
        <div className="flex flex-col gap-10 mt-[70px] md:mt-[80px] pb-20 px-2 li:px-4 md:px-8">
          <div className="grid gap-4 md:gap-1 md:grid-cols-2">
            <div className="flex flex-col gap-4 justify-center">
              <div className="font-bold text-3xl">
                <p>Unlock Your Potential</p>
                <p>with Connect</p>
              </div>

              <p className="text-slate-600">
                Welcome to Connect, where learning knows no bounds. We believe
                that education is the key to personal and professional growth,
                and we
                {"'"}re here to guide you on your journey to success.{" "}
              </p>

              <Link href={"/login"}>
                <button className="bg-blue-600 px-4 py-1 text-white rounded">
                  Start your own journey
                </button>
              </Link>
            </div>

            {/* <div className="relative grid grid-cols-2 items-center">
              <div className="bg-green-400 ml-auto rounded-full p-4 relative w-[150px] h-[150px] overflow-hidden ">
                <Image sizes="400px" fill alt="Student" src={Student1} />
              </div>
              <div className="grid gap-4 pl-5">
                <div className="bg-blue-400 rounded-full p-4 relative w-[150px] h-[150px] overflow-hidden ">
                  <Image
                    sizes="400px"
                    className=""
                    fill
                    alt="Student"
                    src={Student2}
                  />
                </div>
                <div className="relative">
                  <div className="bg-yellow-400 rounded-full p-4 relative w-[150px] h-[150px] overflow-hidden ">
                    <Image sizes="400px" fill alt="Student" src={Student3} />
                  </div>
                  <div className="relative w-[100px] h-[100px] ">
                    <Image
                      sizes="400px"
                      fill
                      alt="Student"
                      className="absolute bottom-0 -left-10"
                      src={LmsGroupFrame}
                    />
                  </div>
                </div>
              </div>
            </div> */}
            <div className="relative md:h-[400px] h-[300px] xli:h-[350px] lg:h-[450px]">
              <Image
                src={LMSLandingPicture}
                fill
                alt="Explore with us"
                className="object-contain"
              />
            </div>
          </div>

          <div className="grid gap-4 li:grid-cols-2 md:grid-cols-4 mb-10 lg:mt-3">
            <div className="flex flex-col items-center border-slate-300 pb-2 border-b md:border-b-0 md:border-r">
              <p className="font-bold text-2xl">250+</p>
              <p className="text-slate-600 text-center">
                Courses by our best mentors
              </p>
            </div>
            <div className="flex flex-col items-center border-slate-300 pb-2 border-b md:border-b-0 md:border-r">
              <p className="font-bold text-2xl">1000+</p>
              <p className="text-slate-600 text-center">
                Courses by our best mentors
              </p>
            </div>
            <div className="flex flex-col items-center border-slate-300 pb-2 border-b md:border-b-0 md:border-r">
              <p className="font-bold text-2xl">15+</p>
              <p className="text-slate-600 text-center">
                Courses by our best mentors
              </p>
            </div>
            <div className="flex flex-col items-center">
              <p className="font-bold text-2xl">2400+</p>
              <p className="text-slate-600 text-center">
                Courses by our best mentors
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="flex flex-col gap-2 items-center bg-slate-200 border border-slate-300 rounded-lg p-2 li:p-4">
              <p className="text-blue-600 bg-blue-300 p-4 rounded-full text-3xl">
                <FaBook />
              </p>
              <p className="font-bold">School</p>
              <p className="text-slate-600 text-center">91 courses</p>
            </div>
            <div className="flex flex-col gap-2 items-center bg-slate-200 border border-slate-300 rounded-lg p-2 li:p-4">
              <p className="text-blue-600 bg-blue-300 p-4 rounded-full text-3xl">
                <FaCode />
              </p>
              <p className="font-bold">Development</p>
              <p className="text-slate-600 text-center">11 courses</p>
            </div>
            <div className="flex flex-col gap-2 items-center bg-slate-200 border border-slate-300 rounded-lg p-2 li:p-4">
              <p className="text-blue-600 bg-blue-300 p-4 rounded-full text-3xl">
                <GiBrain />
              </p>
              <p className="font-bold">Skills</p>
              <p className="text-slate-600 text-center">21 courses</p>
            </div>
            <div className="flex flex-col gap-2 items-center bg-slate-200 border border-slate-300 rounded-lg p-2 li:p-4">
              <p className="text-blue-600 bg-blue-300 p-4 rounded-full text-3xl">
                <IoIosSchool />
              </p>
              <p className="font-bold">Certificate</p>
              <p className="text-slate-600 text-center">17 courses</p>
            </div>
          </div>

          <div>
            <div className="flex justify-between">
              <div className="font-bold text-2xl">
                <p>What Our Community Say</p>
                <p>About Us</p>
              </div>
              <p className="flex gap-2 items-center">
                <button className="bg-slate-400 rounded px-2 items-center flex py-1 text-white">
                  <MdArrowBackIos />
                </button>
                <button className="bg-slate-400 rounded px-2 items-center flex py-1 text-white">
                  <MdArrowForwardIos />
                </button>
              </p>
            </div>

            <div className="grid li:grid-cols-2 md:grid-cols-3 my-4 gap-4">
              <div className="flex flex-col gap-3 bg-slate-200 border-slate-300 border p-4 rounded-lg">
                <p>
                  <RiDoubleQuotesL className="text-blue-600 text-2xl" />
                </p>
                <p className="text-slate-600">
                  Connext has revolutionized the way I learn and collaborate. It
                  {"'"}s an incredible space for knowledge-sharing and growth.
                </p>
                <div className="flex gap-3">
                  <div className="w-14 relative h-14 bg-blue-400 overflow-hidden rounded-full ">
                    <Image
                      fill
                      sizes="400px"
                      alt="Student"
                      className="absolute right-0 -top-10"
                      src={Student1}
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <p className="font-bold">Erica Hobbs</p>
                    <p className="text-slate-600">Software Engineer</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3 bg-slate-200 border-slate-300 border p-4 rounded-lg">
                <p>
                  <RiDoubleQuotesL className="text-blue-600 text-2xl" />
                </p>
                <p className="text-slate-600">
                  Learning on Connext has been a game-changer. The interactive
                  environment makes it easy to connect with experts and peers.
                </p>
                <div className="flex gap-3">
                  <div className="w-14 relative h-14 bg-yellow-400 overflow-hidden rounded-full ">
                    <Image
                      fill
                      sizes="400px"
                      alt="Student"
                      className="absolute right-0 -top-10"
                      src={Student2}
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <p className="font-bold">Herbert Smith</p>
                    <p className="text-slate-600">Data Analyst</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3 bg-slate-200 border-slate-300 border p-4 rounded-lg">
                <p>
                  <RiDoubleQuotesL className="text-blue-600 text-2xl" />
                </p>
                <p className="text-slate-600">
                  The best part about Connext is the strong sense of community.
                  It{"'"}s a place where learning and mentorship go hand in
                  hand.
                </p>
                <div className="flex gap-3">
                  <div className="w-14 relative h-14 bg-green-400 overflow-hidden rounded-full ">
                    <Image
                      fill
                      sizes="400px"
                      alt="Student"
                      className="absolute right-0 -top-10"
                      src={Student3}
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <p className="font-bold">Portia Wilson</p>
                    <p className="text-slate-600">Student</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid my-7 md:my-0 gap-3 md:grid-cols-2 items-center justify-center md:h-[300px]">
              <div className="flex items-center justify-center">
                <div className="w-[250px] h-[250px] relative ">
                  <Image sizes="400px" fill src={LmsTeach} alt="Instructor" />
                </div>
              </div>
              <div className="flex flex-col gap-2 md:px-20">
                <p className="text-black font-bold text-lg">
                  Become an instructor
                </p>
                <p className="text-slate-600">
                  Instructors from around the world teach millions of students
                  on Connext. We provide the tools and skills to teach what you
                  love
                </p>
                <Link href={"/lms/client"}>
                  <button className="bg-black text-white text-[13px] py-1 px-2 flex items-center gap-2 rounded-md">
                    Start Your Instructor Journey <FaArrowRight />
                  </button>
                </Link>
              </div>
            </div>

            <div className="flex gap-3 flex-col-reverse md:grid  md:grid-cols-2 items-center justify-center md:h-[300px]">
              <div className="flex flex-col gap-2 md:px-20">
                <p className="text-black font-bold text-lg">
                  Transform your life through education
                </p>
                <p className="text-slate-600">
                  Learners from around the world are launching new careers,
                  advancing in their fields, and enriching their lives.
                </p>
                <Link href={"/lms/client"}>
                  <button className="bg-black text-white text-[13px] py-1 px-2 flex items-center gap-2 rounded-md">
                    Checkout Courses <FaArrowRight />
                  </button>
                </Link>
              </div>
              <div className="flex items-center justify-center">
                <div className="w-[300px] h-[250px] relative ">
                  <Image
                    sizes="400px"
                    fill
                    src={LmsTransform}
                    alt="Instructor"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
      <LMSFooter />
    </div>
  );
};

export default LMSLandingPage;
