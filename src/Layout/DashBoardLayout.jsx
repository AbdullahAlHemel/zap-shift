import React from "react";
import { NavLink, Outlet } from "react-router";
import ProFastLogo from "../Pages/Shared/ProFastLogo/ProFastLogo";
import { FaHome, FaBox, FaHistory, FaSearchLocation, FaUserCheck, FaUserClock, FaUserCircle, FaMotorcycle, FaTasks, FaCheckCircle, FaThermometerFull } from "react-icons/fa";
import { MdAdminPanelSettings } from "react-icons/md";
import useUserRole from "../hooks/useUserRole";

const DashBoardLayout = () => {

    const { role, roleLoading } = useUserRole();
    console.log(role);
    

  const activeLink =
    "flex items-center gap-2 bg-gray-300 text-blue-600 font-semibold rounded-lg px-3 py-2";
  const normalLink =
    "flex items-center gap-2 hover:bg-gray-300 rounded-lg px-3 py-2";

  return (
    <div className="drawer lg:drawer-open">
      {/* Drawer toggle for small screens */}
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

      {/* Main content */}
      <div className="drawer-content flex flex-col min-h-screen bg-base-100">
        {/* Top navbar (only visible on mobile/tablet) */}
        <div className="navbar bg-base-300 shadow-md lg:hidden">
          <div className="flex-none">
            <label
              htmlFor="my-drawer-2"
              aria-label="open sidebar"
              className="btn btn-square btn-ghost"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label>
          </div>
          <div className="mx-2 flex-1 px-2 font-bold text-lg">Dashboard</div>
        </div>

        {/* Main routed page content */}
        <main className="flex-1 p-4">
          <Outlet />
        </main>
      </div>

      {/* Sidebar */}
      <div className="drawer-side">
        <label
          htmlFor="my-drawer-2"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <ul className="text-gray-800 menu bg-gray-200 min-h-full w-72 sm:w-64 p-4 space-y-2">
          {/* Logo */}
          <div className="mb-4">
            <ProFastLogo />
          </div>

          {/* Sidebar Links */}
          <li>
            <NavLink
              to="/dashboard"
              end   // <-- this fixes the always-active issue
              className={({ isActive }) => (isActive ? activeLink : normalLink)}
            >
              <FaHome /> Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/myParcels"
              className={({ isActive }) => (isActive ? activeLink : normalLink)}
            >
              <FaBox /> My Parcels
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/paymentHistory"
              className={({ isActive }) => (isActive ? activeLink : normalLink)}
            >
              <FaHistory /> Payment History
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/track"
              className={({ isActive }) => (isActive ? activeLink : normalLink)}
            >
              <FaSearchLocation /> Track a Package
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/profile"
              className={({ isActive }) => (isActive ? activeLink : normalLink)}
            >
              <FaUserCircle /> Update Profile
            </NavLink>
          </li>

          {/* riders Link */}
           {!roleLoading && role === 'rider' && <>
                <li>
                  <NavLink
                    to="/dashboard/pending-deliveries"
                    className={({ isActive }) => (isActive ? activeLink : normalLink)}
                  >
                    <FaTasks/> Pending Deliveries
                  </NavLink>
                </li>       
                <li>
                  <NavLink
                    to="/dashboard/completed-deliveries"
                    className={({ isActive }) => (isActive ? activeLink : normalLink)}
                  >
                    <FaCheckCircle/> Completed Deliveries
                  </NavLink>
                </li>       
                <li>
                  <NavLink
                    to="/dashboard/my-earnings"
                    className={({ isActive }) => (isActive ? activeLink : normalLink)}
                  >
                    <FaThermometerFull/> My Earnings
                  </NavLink>
                </li>       
                </>  
            }
           {/* admin link */}
           { !roleLoading && role === 'admin' &&
             <>
                <li>
                  <NavLink
                    to="/dashboard/makeadmin"
                    className={({ isActive }) => (isActive ? activeLink : normalLink)}
                  >
                    <MdAdminPanelSettings /> Make Admin
                  </NavLink>
                </li>               
                <li>
                    <NavLink to="/dashboard/assign-rider"
                    className={({ isActive }) => (isActive ? activeLink : normalLink)}
                    >
                        <FaMotorcycle className="inline-block mr-2" />
                        Assign Riders
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/dashboard/active-riders"
                    className={({ isActive }) => (isActive ? activeLink : normalLink)}
                    >
                        <FaUserCheck className="inline-block mr-2" />
                        Active Riders
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/dashboard/pending-riders"
                    className={({ isActive }) => (isActive ? activeLink : normalLink)}
                    >
                        <FaUserClock className="inline-block mr-2" />
                        Pending Riders
                    </NavLink>
                </li>
           </>
           }
        </ul>
      </div>
    </div>
  );
};

export default DashBoardLayout;
