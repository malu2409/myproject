import React from "react";
import Sidebar from "../components/Sidebar";
import SearchBar from "../components/SearchBar";
import ShirtCard from "../components/ShirtCard";
import "../components/Searchbar.css";
import "../components/ShirtCard.css";
import "../components/Sidebar.css";
import "./Home.css";
// import {ToastContainer} from "react-toastify";
// import 'react-toastify/dist/ReactToastify.css';

const Home = () => {
  return (
    <div className="home-container">

      {/* Sidebar */}
      <div className="sidebar-section">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="main-section">
        <SearchBar />

        <div className="product-row">
          <ShirtCard />
          <ShirtCard />
          <ShirtCard />
          <ShirtCard />
          <ShirtCard />
          <ShirtCard />
          {/* <div>
            <ToastContainer />
            <YourRoutesHere />
            </div> */}
        </div>
      </div>
    </div>
  );
};

export default Home;
