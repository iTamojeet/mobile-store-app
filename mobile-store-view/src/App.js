import React from "react";
import MobileList from "./MobileList";
import PurchaseForm from "./PurchaseForm";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      
      <div className="app-header">
        <h1 className="app-title">Mobile Store</h1>
        <p className="app-subtitle">Discover the latest smartphones at amazing prices</p>
      </div>
      
      <div className="app-content">
        <div className="mobile-list-section">
          <MobileList />
        </div>
        <div className="purchase-form-section">
          <PurchaseForm />
        </div>
      </div>
    </div>
  );
}

export default App;
