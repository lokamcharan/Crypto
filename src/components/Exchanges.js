import React, { useEffect, useState } from "react";
import Header from "./Header";
import axios from "axios";
import { Baseurl } from "./baseUrl";
import Loader from "./Loader";
import "./Exchanges.css";
import OurModel from "./OurModel";
import FooterName from "./Footer";
import { Link } from "react-router-dom";

const Exchanges = () => {
  const [loading, setLoading] = useState(true);
  const [exchanges, setExchanges] = useState([]);

  useEffect(() => {
    const getExchangesData = async () => {
      try {
        const { data } = await axios.get(`${Baseurl}/exchanges`);
        setExchanges(data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };
    getExchangesData();
  }, []);

  return (
    <>
      <Header />
      <div className="home-container">
        <div className="content">
          {loading ? (
            <Loader />
          ) : (
            <>
              <div className="welcome-section">
                <h1 className="welcome-title">Welcome to Crypto Exchange</h1>
                <p className="welcome-subtitle">
                  Discover the world of cryptocurrency trading with real-time data, 
                  interactive charts, and comprehensive market insights. 
                  Stay updated with the latest crypto trends and prices.
                </p>
              </div>
              
              <div className="model-container">
                <OurModel />
              </div>
              
              <div className="nav-buttons">
                <Link to="/coins" className="nav-btn">
                  Explore Coins
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
      <FooterName />
    </>
  );
};

export default Exchanges;
