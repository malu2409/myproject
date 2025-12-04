import React from "react";
import {useNavigate} from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const navigate=useNavigate();

  const handleLogout=()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };
  return (
    <div className="sidebar">
      <h2 className="logo">Shoplytic</h2>

      <ul className="menu">
        <li>Overview</li>

        <li className="menu-title">Product</li>
        <li className="submenu">List</li>
        <li className="submenu">Grid</li>
        <li className="submenu">Details</li>
        <li className="submenu">Edit</li>
        <li className="submenu">Create</li>

        <li className="menu-title">Orders</li>
        <li className="menu-title">Invoice</li>
        <li className="menu-title">Roles</li>
        <li className="menu-title">Customer</li>

        <li className="bottom">Help Desk</li>
        <li className="bottom">Settings</li>
        {/* <li className="bottom logout" onClick={handleLogout}>Log Out</li> */}
      </ul>
      <button className="logout-btn" onClick={handleLogout}>Log Out</button>
    </div>
  );
};

export default Sidebar;
