import React from "react";
import { Route, Routes } from "react-router-dom";
import Mainlayout from "./Layout/mainlayout";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import POS from "./pages/POS";
import EditProduct from "./pages/editProduct";

function App() {
  return (

    <div className= "d-flex gap-3">
      <Navbar />

        <Routes>

          <Route element={<Mainlayout/>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/edit/:id" element={<EditProduct />} />
          <Route path="/pos" element={<POS />} />

          </Route>
        </Routes>
      </div>
  );
}

export default App;
