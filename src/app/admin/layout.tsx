import React from 'react'
import AdminSidebar from './adminSidebar'
import type { Metadata } from "next";
interface AdminDashboardLayoutProps { 
    children: React.ReactNode;
  }
  export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "This Admin Dashboard",
};

const AdminDashboardLayout = ({ children }: AdminDashboardLayoutProps) => {
  return (
    <div className="overflow-height flex items-start justify-between overflow-hidden">
      
      <div className="overflow-height w-1/5 bg-purple-400 p-5">
        <AdminSidebar />
      </div>

     
      <div className="overflow-height w-4/5 overflow-y-scroll">
        {children}
      </div>
    </div>
  );
};

export default AdminDashboardLayout;