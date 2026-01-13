"use client";

import Dashboard from "@/components/lms/admin/Dashboard";
import { RootState } from "@/redux/store";
import { BackendUrl } from "@/utils/backendUrl";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const DashboardPage = () => {
  const { token } = useSelector((state: RootState) => state.user);
  const [dashboardStats, setDashboardStats] = useState<{
    totalUsers: number;
    totalCourses: number;
    totalQuizzes: number;
    totalAmount: number;
  }>({
    totalUsers: 0,
    totalCourses: 0,
    totalQuizzes: 0,
    totalAmount: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    axios
      .get(`${BackendUrl}/lms/admin/fetch-dashboard-info`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setDashboardStats(res.data.data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return <Dashboard dashboardStats={dashboardStats} loading={loading} />;
};

export default DashboardPage;
