import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from "./components/Login";
import Home from "./pages/Home";
import Order from "./pages/Order";

function App() {
  return (
    <BrowserRouter>
      {/* ToastContainer MUST be here */}
      <ToastContainer />

      <Routes>
      <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/order" element={<Order />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;