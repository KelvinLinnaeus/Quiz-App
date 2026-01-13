"use client";

import { formatCedis, formatPrice } from "@/utils/formatPrice";
import { FaAmazonPay } from "react-icons/fa";
import toast from "react-hot-toast";
import { PaystackButton } from "react-paystack";
import { useRouter } from "next/navigation";
import axios from "axios";
import { BackendUrl } from "@/utils/backendUrl";
import { RiCoupon3Line } from "react-icons/ri";
import { prices } from "@/utils/lms/utils";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { updatePlan } from "@/redux/features/user/userSlice";

interface ICheckoutClient {
  id?: string;
  plan?: any;
  userEmail: string;
}

const CheckoutClient = ({ plan, userEmail }: ICheckoutClient) => {
  const amount = prices[`${plan}`];
  const dispatch = useDispatch<AppDispatch>();
  const { token } = useSelector((state: RootState) => state.user);

  const [voucher, setVoucher] = useState("");
  const [discountedPrice, setDiscountedPrice] = useState();
  const taxes = amount * 0.0195;
  const [mobileMoneyTotalAmount, setMobileMoneyTotalAmount] = useState(
    parseFloat((taxes + amount).toFixed(2))
  );
  const header = "text-[12px] text-slate-400 mt-2 mb-1";
  const router = useRouter();

  if (discountedPrice) {
  }

  const config = {
    reference: new Date().getTime().toString(),
    email: userEmail || "Connect@gmail.com",
    currency: "GHS",
    amount: mobileMoneyTotalAmount * 100,
    // publicKey: "pk_live_aafc4c2a9b1e88b2766ff70d33ec18b511ec2ee3",
    publicKey: "pk_test_d2b29b341053f591f409889e71e0811823b8195d",
  };

  const handlePaystackSuccessAction = async (reference: any) => {
    axios
      .put(
        `${BackendUrl}/lms/client/plans`,
        { planType: plan, amount: mobileMoneyTotalAmount },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        toast.success("Plan Activated Successfully");
        router.push("/lms/client");
        dispatch(
          updatePlan({
            plan: res.data.data.plan,
            affiliationId: res.data.data.affiliationId,
          })
        );
      })
      .catch((e) => {
        toast.error("Failed to activate plan");
      });
  };

  const handlePaystackCloseAction = () => {
    toast.success("Closed");
  };

  const componentProps = {
    ...config,
    text: `Pay NOW: GHS ${mobileMoneyTotalAmount}`,
    onSuccess: (reference: any) => handlePaystackSuccessAction(reference),
    onClose: handlePaystackCloseAction,
  };

  const handleApplyCoupon = async (e: any) => {
    e.preventDefault();
    axios
      .post(
        `${BackendUrl}/lms/client/apply-coupon`,
        { voucher, planType: plan },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then((res) => {
        const amount = parseFloat(res.data.data.discountedPrice);
        const payTotal = parseFloat((taxes + amount).toFixed(2));
        setDiscountedPrice(res.data.data.discountedPrice);
        setMobileMoneyTotalAmount(payTotal);
        toast.success("Coupon Applied Successfully");
      })
      .catch((e) => {
        toast.error(e.response.data.message);
      });
  };

  return (
    <>
      <p className={header}>ORDER SUMMARY</p>
      <div className="bg-slate-100 rounded-lg flex flex-col gap-4 py-2 px-1 md:px-2">
        <div className="flex flex-col gap-2">
          <p
            className={`flex justify-between ${
              discountedPrice && "line-through"
            }`}
          >
            <span className="text-slate-500 ">Plan Amount</span>
            <span className="font-medium">{formatCedis(amount)} </span>
          </p>

          {discountedPrice && (
            <p className="flex justify-between">
              <span className="text-slate-500">Plan Amount</span>
              <span className="font-medium">
                {formatCedis(discountedPrice)}{" "}
              </span>
            </p>
          )}

          <p className="flex justify-between">
            <span className="text-slate-500">Taxes</span>
            <span className=" font-medium">{formatCedis(taxes)}</span>
          </p>
        </div>

        <div className="flex justify-between border-y-[1px] py-1">
          <p className="font-semibold text-slate-500">Total</p>
          <p className="font-bold text-slate-700">
            <span>{formatCedis(mobileMoneyTotalAmount)}</span>
          </p>
        </div>

        <form action="" className="flex items-center gap-2 ">
          <div className="input-gradient rounded flex-1 flex items-center gap-3 px-2">
            <p className="text-orange-500">
              <RiCoupon3Line size={24} />
            </p>
            <input
              onChange={(e) => setVoucher(e.target.value)}
              type="text"
              className="w-full  py-2 px-2 rounded my-1 outline-none bg-transparent"
              placeholder="Enter Code Here"
            />
          </div>

          <button onClick={handleApplyCoupon} className="px-5 text-slate-600">
            APPLY
          </button>
        </form>
      </div>

      <p className={header}>PAYMENT METHODS</p>
      <div className=" gap-4 mb-7 bg-slate-100 rounded-lg py-2 px-1 md:px-2 grid md:grid-cols-2">
        {/* Payment Method 1 */}
        <div className="border border-slate-300 py-3 px-2 rounded-xl">
          <div className="flex gap-2 items-center">
            <div className="bg-sky-300 w-4 h-4 rounded-full" />
            <p className={` text-slate-600`}>Pay With Mobile Money</p>
          </div>

          <div className=" ml-5 mt-1 bg-slate-200 rounded-md py-1 px-2">
            <div className="items-center flex  gap-2">
              <FaAmazonPay />
              <p className="font-medium text-slate-700">
                Pay with MTN, Telecel or Airtel Tigo
              </p>
            </div>
          </div>
        </div>

        {/* Payment Method 2 */}
        <div className="border border-slate-300 py-3 px-2 rounded-xl">
          <div className="flex items-center gap-2">
            <div className="bg-sky-300 w-4 h-4 rounded-full" />
            <p className="text-slate-600">Payment with Bank</p>
          </div>
          <div className=" ml-5 mt-1 bg-slate-200 rounded-md py-1 px-2">
            <div className="items-center flex  gap-2">
              <FaAmazonPay />
              <p className="font-medium text-slate-700">
                Pay with Credit or Debit Card
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="  py-2 px-1 md:px-2">
        <div
          className={`text-white rounded-md py-4 px-10 w-full bg-blue-600 font-bold flex m-auto justify-center  cursor-pointer $`}
        >
          <PaystackButton {...componentProps} />
        </div>
      </div>

      <div className="text-[13px] text-slate-500 font-medium text-center flex-col mt-10 gap-1 flex">
        <p>
          <span className="font-bold">Please note:</span> Connect will never ask
          for your password, PIN, CVV or card details over the phone or email.
        </p>
        <p>
          Need help?{" "}
          <span className="text-blue-400">
            <a href="tel:0545751547">Contact us</a>
          </span>
        </p>
      </div>
    </>
  );
};

export default CheckoutClient;
