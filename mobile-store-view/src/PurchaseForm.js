import React, { useState } from "react";
import axios from "axios";
import "./PurchaseForm.css";

function PurchaseForm() {
  const [mobileId, setMobileId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!mobileId.trim()) {
      newErrors.mobileId = "Mobile ID is required";
    } else if (isNaN(mobileId) || mobileId <= 0) {
      newErrors.mobileId = "Please enter a valid Mobile ID";
    }
    
    if (!customerName.trim()) {
      newErrors.customerName = "Customer name is required";
    } else if (customerName.trim().length < 2) {
      newErrors.customerName = "Name must be at least 2 characters";
    }
    
    if (!quantity || quantity <= 0) {
      newErrors.quantity = "Quantity must be greater than 0";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePurchase = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setMessage("");
    setMessageType("");

    try {
      const response = await axios.post("http://localhost:8080/api/mobiles/purchase", {
        mobileId: parseInt(mobileId),
        customerName: customerName.trim(),
        quantity: parseInt(quantity),
      });
      
      setMessage(response.data);
      setMessageType("success");
      
      // Reset form on success
      setMobileId("");
      setCustomerName("");
      setQuantity(1);
      setErrors({});
      
    } catch (err) {
      let errorMessage = "An error occurred while processing your purchase.";
      
      if (err.response && err.response.data) {
        if (typeof err.response.data === 'string') {
          errorMessage = err.response.data;
        } else if (err.response.data.message) {
          errorMessage = err.response.data.message;
        } else {
          errorMessage = JSON.stringify(err.response.data);
        }
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setMessage(errorMessage);
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
      if (errors.quantity) {
        setErrors(prev => ({ ...prev, quantity: "" }));
      }
    }
  };

  const getMessageClass = () => {
    switch (messageType) {
      case "success":
        return "message-success";
      case "error":
        return "message-error";
      default:
        return "message-info";
    }
  };

  return (
    <div className="purchase-form-container">
      <div className="purchase-form-header">
        <h2 className="purchase-form-title">Purchase Mobile</h2>
        <p className="purchase-form-subtitle">Complete your purchase in just a few steps</p>
      </div>
      
      <form className="purchase-form" onSubmit={(e) => e.preventDefault()}>
        <div className={`form-group mobile-id ${errors.mobileId ? 'error' : ''}`}>
          <label className="form-label">Mobile ID</label>
          <input
            type="number"
            placeholder="Enter Mobile ID"
            value={mobileId}
            onChange={(e) => {
              setMobileId(e.target.value);
              if (errors.mobileId) {
                setErrors(prev => ({ ...prev, mobileId: "" }));
              }
            }}
            className={`form-input ${errors.mobileId ? 'error' : ''}`}
            disabled={loading}
          />
          {errors.mobileId && <div className="error-message">{errors.mobileId}</div>}
        </div>

        <div className={`form-group customer-name ${errors.customerName ? 'error' : ''}`}>
          <label className="form-label">Your Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              if (errors.customerName) {
                setErrors(prev => ({ ...prev, customerName: "" }));
              }
            }}
            className={`form-input ${errors.customerName ? 'error' : ''}`}
            disabled={loading}
          />
          {errors.customerName && <div className="error-message">{errors.customerName}</div>}
        </div>

        <div className={`form-group quantity ${errors.quantity ? 'error' : ''}`}>
          <label className="form-label">Quantity</label>
          <div className="quantity-input-group">
            <button
              type="button"
              className="quantity-button"
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={loading}
            >
              -
            </button>
            <input
              type="number"
              value={quantity}
              onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
              className={`form-input quantity-input ${errors.quantity ? 'error' : ''}`}
              min="1"
              disabled={loading}
            />
            <button
              type="button"
              className="quantity-button"
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={loading}
            >
              +
            </button>
          </div>
          {errors.quantity && <div className="error-message">{errors.quantity}</div>}
        </div>

        <button
          onClick={handlePurchase}
          disabled={loading}
          className={`submit-button ${loading ? 'loading' : ''}`}
        >
          {loading ? 'Processing...' : 'Complete Purchase'}
        </button>
      </form>

      {message && (
        <div className={`message-container ${getMessageClass()}`}>
          {messageType === 'success' && '✅ '}
          {messageType === 'error' && '❌ '}
          {message}
        </div>
      )}
    </div>
  );
}

export default PurchaseForm;
