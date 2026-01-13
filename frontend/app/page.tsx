"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useLayoutEffect } from "react";
import LandingPage from "./lms/LMSLandingPage";

export default function Home() {
  const router = useRouter();
  return <LandingPage />;
}
