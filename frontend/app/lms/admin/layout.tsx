import MenuSideBar from "@/components/lms/admin/MenuSideBar";
import Sidebar from "@/components/lms/admin/Sidebar";
import Header from "@/components/lms/client/Header";

import { lmsAdminSideBarItems } from "@/utils/Details";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Connect LMS Admin ",
  description: "An LMS admin section to manage the client side",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <section className="md:flex md:flex-row">
      <aside className="hidden md:block">
        <Sidebar />
      </aside>
      <header className="md:hidden">
        <MenuSideBar />
      </header>

      <div className="flex mt-[40px] md:mt-0 flex-col flex-1 overflow-x-hidden">
        <header className="md:px-[0px] md:mt-0 px-3 mt-2">
          <Header />
        </header>
        <div>{children}</div>
      </div>
    </section>
  );
}
