"use client";
import LMSFooter from "@/components/lms/LMSFooter";
import LMSHeader from "@/components/lms/LMSHeader";
import Container from "@/utils/Container";
import { formatCedis } from "@/utils/formatPrice";
import { prices } from "@/utils/lms/utils";
import Link from "next/link";

const Pricing = () => {
  return (
    <div className="  mt-[70px]">
      <LMSHeader />
      <Container>
        <div className="px-2  flex gap-10 items-center justify-evenly flex-wrap mb-20 text-center">
          <div className="transition-all hover:shadow-3xl hover:shadow-slate-700 ease-in-out duration-300 cursor-pointer hover:bg-slate-100 hover:border-blue-600 border-2 hover:scale-x-105 hover:-translate-y-3 flex flex-col items-center justify-center gap-3 bg-white p-6 rounded-2xl shadow-md w-full lli:w-[250px] md:w-[300px] lg:w-[315px] xl:w-[340px]">
            <div className="flex flex-col items-center justify-center gap-4">
              <p className="font-bold text-lg text-slate-800">Basic </p>
              <p className="text-slate-700">Monthly Charge</p>
              <p className="font-bold text-3xl text-blue-600">
                {formatCedis(prices[`Basic`])}
              </p>
            </div>

            <div className="border-slate-300 border w-full my-6" />

            <div className="flex flex-col items-center justify-center gap-4">
              <p>Less Free courses </p>
              <p>Programming courses</p>
              <p>Single User</p>
              <p className="text-slate-600">Community access</p>
              <p className="text-slate-600">Text-based mentorship</p>
              <p className="text-slate-600">Basic quizzes</p>
              <p className="text-slate-600">Examinable Quizzes</p>
              <p className="text-slate-600">BECE or WASSCE Pascco</p>
            </div>

            <div className="border-slate-300 border w-full my-6" />

            <div className="flex flex-col items-center justify-center gap-4">
              <Link
                href={"/checkout/basic-plan"}
                className="px-4 bg-white py-2 rounded-3xl border border-blue-600 text-blue-600 hover:text-white hover:bg-blue-600 transition-all"
              >
                Get Started
              </Link>
              <p className="underline text-[14px] text-slate-900">
                Start Your 30 Day Free Trial
              </p>
            </div>
          </div>

          <div className="transition-all hover:shadow-3xl hover:shadow-slate-700 ease-in-out duration-300 cursor-pointer hover:bg-slate-100 hover:border-blue-600 border-2 hover:scale-x-105 hover:-translate-y-3 flex flex-col items-center justify-center gap-3 bg-white p-6 rounded-2xl shadow-md w-full lli:w-[250px] md:w-[300px] lg:w-[315px] xl:w-[340px]">
            <div className="flex flex-col items-center justify-center gap-4">
              <p className="font-bold text-lg text-slate-800">Standard </p>
              <p className="text-slate-700">Monthly Charge</p>
              <p className="font-bold text-3xl text-blue-600">
                {formatCedis(prices[`Standard`])}
              </p>
            </div>

            <div className="border-slate-300 border w-full my-6" />

            <div className="flex flex-col items-center justify-center gap-4">
              <p>More Free courses</p>
              <p>Programming courses</p>
              <p>2 Affiliated Users</p>
              <p>Community access</p>
              <p>Text-based mentorship</p>
              <p>Class Based quizzes</p>
              <p className="text-slate-600">Examinable Quizzes</p>
              <p className="text-slate-600">BECE or WASSCE Pascco</p>
            </div>

            <div className="border-slate-300 border w-full my-6" />

            <div className="flex flex-col items-center justify-center gap-4">
              <Link
                href={`/checkout/standard-plan`}
                className="px-4 bg-white py-2 rounded-3xl border border-blue-600 text-blue-600 hover:text-white hover:bg-blue-600 transition-all"
              >
                Get Started
              </Link>
              <p className="underline text-[14px] text-slate-900">
                Start Your 30 Day Free Trial
              </p>
            </div>
          </div>

          <div className="transition-all hover:shadow-3xl hover:shadow-slate-700 ease-in-out duration-300 cursor-pointer hover:bg-slate-100 hover:border-blue-600 border-2 hover:scale-x-105 hover:-translate-y-3 flex flex-col items-center justify-center gap-3 bg-white p-6 rounded-2xl shadow-md w-full lli:w-[250px] md:w-[300px] lg:w-[315px] xl:w-[340px] ">
            <div className="flex flex-col items-center justify-center gap-4">
              <p className="font-bold text-lg text-slate-800">Premium </p>
              <p className="text-slate-700">Monthly Charge</p>
              <p className="font-bold text-3xl text-blue-600">
                {formatCedis(prices[`Premium`])}
              </p>
            </div>

            <div className="border-slate-300 border w-full my-6" />

            <div className="flex flex-col items-center justify-center gap-4">
              <p>Unlimited courses </p>
              <p>Programming courses</p>
              <p>3 Affiliated Users</p>
              <p>Community access</p>
              <p>Text-based mentorship</p>
              <p>Video calls with mentors</p>
              <p>Examinable Quizzes</p>
              <p>BECE or WASSCE Pascco</p>
            </div>

            <div className="border-slate-300 border w-full my-6" />

            <div className="flex flex-col items-center justify-center gap-4">
              <Link
                href={`/checkout/premium-plan`}
                className="px-4 bg-white py-2 rounded-3xl border border-blue-600 text-blue-600 hover:text-white hover:bg-blue-600 transition-all"
              >
                Get Started
              </Link>
              <p className="underline text-[14px] text-slate-900">
                Start Your 30 Day Free Trial
              </p>
            </div>
          </div>
        </div>
      </Container>
      <LMSFooter />
    </div>
  );
};

export default Pricing;
