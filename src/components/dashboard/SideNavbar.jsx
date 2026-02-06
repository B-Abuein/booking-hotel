import React from "react";
import { NavLink } from "react-router-dom";
export default function SideNavbar() {
  const sideNavbarLinks = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Add Hotel", path: "/dashboard/add-hotel" },
    { name: "Hotel List", path: "/dashboard/hotel-list" },
  ];
  return (
    <div className="w-16 md:w-64 border-r h-full text-base border-gray-300 pt-5 flex flex-col transition-all duration-500">
      {sideNavbarLinks.map((item, index) => (
        <NavLink
          end={item.path === "/dashboard"}
          key={index}
          to={item.path}
          className={({ isActive }) =>
            `md:block hidden text-center py-2 px-4 transition ${
              isActive
                ? "bg-[#f9db98] text-black font-semibold"
                : "text-gray-600"
            }`
          }
        >
          <p className="md:block hidden mt-4 px-10">{item.name}</p>
        </NavLink>
      ))}
    </div>
  );
}
