import React from "react";
import {Outlet, useLocation} from "react-router-dom";

function Mainlayout(){
    const location=useLocation();

  const logout=()=>{
    localStorage.removeItem("token");
    window.location.href="/login";
  };

  const titles={
    "/": "Login",
    "/dashboard":"Dashboard",
    "/products":"Products",
    "/pos":"POS"
  };

  return (
   <div className="container-fluid px-0" style={{ marginLeft: "250px" }}>
    <div className="d-flex align-items-center border-bottom gap-4">
      <h2 className="mb-3 ms-3 mt-3 fw-bold">{titles[location.pathname]}</h2>
      <form className="d-flex ms-auto" role="search">
      <input className="form-control me-2 rounded-pill"
        type="search"
        placeholder="Search products..."
        aria-label="Search"/>
      <button className="btn btn-outline-dark rounded-pill" type="submit">
        <i className="bi bi-search"></i>
      </button>
    </form>

    <button className="btn btn-outline-warning rounded-pill fw-bold me-3" onClick={logout}>Logout</button>
    </div>

    <div style={{ height: "calc(100vh - 70px)", overflowY: "auto" }} className="p-3">
        <Outlet />
    </div>
 </div>
    
  );
}

export default Mainlayout;
