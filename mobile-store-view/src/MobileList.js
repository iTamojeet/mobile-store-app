import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MobileList.css";

function MobileList() {
  const [mobiles, setMobiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMobiles();
  }, []);

  const fetchMobiles = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get("http://localhost:8080/api/mobiles");
      setMobiles(response.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load mobile phones. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getStockClass = (stock) => {
    if (stock > 10) return "stock-high";
    if (stock > 5) return "stock-medium";
    return "stock-low";
  };

  const handleViewDetails = (mobile) => {
    // Placeholder for view details functionality
    console.log("View details for:", mobile);
  };

  const handleBuyNow = (mobile) => {
    // Placeholder for buy now functionality
    console.log("Buy now:", mobile);
  };

  if (loading) {
    return (
      <div className="mobile-list-container">
        <div className="mobile-list-header">
          <h2 className="mobile-list-title">Available Mobiles</h2>
          <p className="mobile-list-subtitle">Loading the latest smartphones...</p>
        </div>
        <div className="mobile-list-loading">
          {[1, 2, 3].map((i) => (
            <div key={i} className="mobile-skeleton">
              <div className="skeleton-line short"></div>
              <div className="skeleton-line medium"></div>
              <div className="skeleton-line long"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mobile-list-container">
        <div className="mobile-list-error">
          <div className="error-icon">⚠️</div>
          <div className="error-title">Oops! Something went wrong</div>
          <div className="error-message">{error}</div>
          <button className="retry-button" onClick={fetchMobiles}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (mobiles.length === 0) {
    return (
      <div className="mobile-list-container">
        <div className="mobile-list-empty">
          <div className="empty-icon">📱</div>
          <div className="empty-title">No mobiles available</div>
          <div className="empty-message">Check back later for new arrivals!</div>
        </div>
      </div>
    );
  }

  return (
    <div className="mobile-list-container">
      <div className="mobile-list-header">
        <h2 className="mobile-list-title">Available Mobiles</h2>
        <p className="mobile-list-subtitle">Discover the latest smartphones at amazing prices</p>
      </div>
      <div className="mobile-list">
        {mobiles.map((mobile, index) => (
          <div 
            key={mobile.id} 
            className="mobile-item glass-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="mobile-brand">{mobile.brand}</div>
            <div className="mobile-model">{mobile.model}</div>
            <div className="mobile-details">
              <div className="mobile-price">{mobile.price}</div>
              <div className={`mobile-stock ${getStockClass(mobile.stock)}`}>
                {mobile.stock} in stock
              </div>
            </div>
            <div className="mobile-actions">
              <button 
                className="action-button view-button"
                onClick={() => handleViewDetails(mobile)}
              >
                View Details
              </button>
              <button 
                className="action-button buy-button"
                onClick={() => handleBuyNow(mobile)}
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MobileList;
