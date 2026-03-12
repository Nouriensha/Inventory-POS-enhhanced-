import React from "react";
import { NavLink } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

function Navbar() {
  return (
    <div className="p-3 text-white rounded-end-5  vh-100" style={{ position:"fixed",width: "250px", minHeight: "100vh", backgroundColor:"#112163"}}>
      <h4 className="bi bi-house gap-2 rounded-3 ">Inventory & POS System
      </h4>
      <ul className="nav flex-column">
        <li className="nav-item mb-3">
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link text-light ${isActive? "fw-bold mt-3" : ""}`}>
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </NavLink>
        </li>

        <li className="nav-item mb-3">
          <NavLink to="/products" className={({ isActive }) => `nav-link text-light ${isActive ? "fw-bold" : ""}`}>
            <i className="bi bi-box me-2"></i>
            Products
          </NavLink>
        </li>

        <li className="nav-item mb-3">
          <NavLink to="/pos" className={({ isActive }) => `nav-link text-light ${isActive ? "fw-bold" : ""}`}>
            <i className="bi bi-cart me-2"></i>
            POS
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Navbar;
