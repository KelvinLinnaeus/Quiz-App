"use client";

import Container from "@/utils/Container";
import LMSHeader from "@/components/lms/LMSHeader";
import LMSFooter from "@/components/lms/LMSFooter";
import CheckoutClient from "../CheckoutClient";
import { redirect, useParams } from "next/navigation";
import axios from "axios";
import { useEffect, useState } from "react";
import { BackendUrl } from "@/utils/backendUrl";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { setUserData } from "@/redux/features/user/userSlice";

const Checkout = () => {
  const { currentUser, token } = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch<AppDispatch>();
  let { id } = useParams<{ id: string }>();
  id = id.split("-")[0];
  const plan = id.split("-")[0].charAt(0).toUpperCase() + id.slice(1);

  useEffect(() => {
    if (plan === "Basic" || plan === "Premium" || plan === "Standard") {
    } else {
      redirect("/lms-pricing");
    }
  }, [plan]);

  const fetchUserData = async () => {
    return axios
      .get(`${BackendUrl}/lms/client/fetch-user-data`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        return res.data.data.success;
      })
      .catch((e: any) => {
        return e.response.data.success;
      });
  };

  useEffect(() => {
    fetchUserData().then((res) => {
      if (!res) {
        dispatch(setUserData({ currentUser: null, token: "" }));
      }
    });
  }, [dispatch]);

  useEffect(() => {
    if (!currentUser) {
      redirect("/login");
    }
  }, [currentUser]);

  return (
    <div>
      <LMSHeader />
      <div className="pb-20 mt-[70px] md:mt-[80px] px-2">
        <Container>
          <CheckoutClient plan={plan} userEmail={currentUser?.email} />
        </Container>
      </div>
      <LMSFooter />
    </div>
  );
};

export default Checkout;
