import React, { ReactNode } from "react";
import Header from "../components/common/header/Header";
import Sidebar from "../components/common/sidebar/Sidebar";

type LayoutProps = {
  children: ReactNode;
  title?: string;
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <div className="flex-shrink-0">
        <Header />
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="flex-shrink-0 w-1/5">
          <Sidebar />
        </div>

        <main className="flex-1 overflow-y-auto p-10 bg-gray-100">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
