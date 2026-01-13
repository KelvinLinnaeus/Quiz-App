"use client";

import Dashboard from "@/components/lms/client/Dashboard";
import { RootState } from "@/redux/store";
import { BackendUrl } from "@/utils/backendUrl";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export interface IDashboardStats {
  quizzesTaken: {
    _id: string;
    scores: number[];
    numberOfQuestions: number;
    quizName: string;
  }[];
  totalCourses: number;
  quizzes: {
    _id: string;
    name: string;
    duration: number;
    retake: "Yes" | "No";
    quizStartTime: string;
  }[];
  upcomingQuizzes: {
    _id: string;
    name: string;
    duration: number;
    retake: "Yes" | "No";
    quizStartTime: string;
  }[];
}

const DashboardPage = () => {
  const { currentUser, token } = useSelector((state: RootState) => state.user);
  const [loading, setLoading] = useState(true);
  const [dashboardStats, setDashboardStats] = useState<IDashboardStats>();

  const fetchData = async () => {
    axios
      .post(
        `${BackendUrl}/lms/client/fetch-dashboard-info`,
        { userClass: currentUser?.userClass },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        setDashboardStats(res.data.data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return <Dashboard data={dashboardStats} loading={loading} />;
};

export default DashboardPage;
