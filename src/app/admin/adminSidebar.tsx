import React from 'react'
import Link from 'next/link'
import {CgMenuGridR} from 'react-icons/cg'
import { MdOutlineMenu } from 'react-icons/md';
import { FaRegComment } from 'react-icons/fa';


const AdminSidebar = () => {
  return (
    <aside className="h-full w-full bg-purple-600 text-white p-6">
      {/* Dashboard link */}
      <Link
        href="/admin"
        className="mb-6 flex items-center gap-3 text-lg font-semibold hover:text-purple-200 transition-colors"
      >
        <CgMenuGridR size={22} />
        <span>Dashboard</span>
      </Link>

      {/* Navigation links */}
      <ul className="space-y-4">
        <li>
          <Link
            href="/admin/articles-table"
            className="flex items-center gap-3 text-base hover:text-purple-200 transition-colors"
          >
            <MdOutlineMenu size={20} />
            <span>Articles</span>
          </Link>
        </li>
        <li>
          <Link
            href="/admin/comments-table"
            className="flex items-center gap-3 text-base hover:text-purple-200 transition-colors"
          >
            <FaRegComment size={20} />
            <span>Comments</span>
          </Link>
        </li>
      </ul>
    </aside>
  );
};

export default AdminSidebar;