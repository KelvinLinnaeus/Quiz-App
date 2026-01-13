import React from "react";
import { IconType } from "react-icons";

export interface IDashboardItem {
  icon: IconType;
  title: string;
  info: number;
  loading: boolean;
}

const DashboardItem = ({
  icon: Icon,
  title,
  info,
  loading,
}: IDashboardItem) => {
  return (
    <div className="bg-slate-100 p-4 rounded-md">
      <div className="flex items-center gap-4 justify-between ">
        <p>{title}</p>
        <button className="bg-black px-3 py-3 rounded-md text-white">
          <Icon size={27} />
        </button>
      </div>
      <div
        className={`${
          loading &&
          "flex-1 py-2 flex items-center mt-2 h-3 bg-slate-200 animate-pulse"
        }`}
      >
        <p>{!loading && info}</p>
      </div>
    </div>
  );
};

export default DashboardItem;
